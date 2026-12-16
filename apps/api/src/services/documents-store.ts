/**
 * Accès aux données des documents. Seul ce module parle à Prisma pour les
 * documents ; les tests de routes le remplacent par des fonctions simulées.
 *
 * Règle transverse : un document supprimé (`date_suppression` renseignée)
 * n'est jamais renvoyé ici, sauf mention contraire.
 */
import type {
  ActionModeration,
  AuditAction,
  DecisionDocument,
  DocumentDetail,
  DocumentListItem,
  DocumentReaction,
  FormatDocument,
  MotifSignalement,
  PublicUserProfile,
  Signalement,
  StatutDocument,
  TriDocuments,
  TypeDocument,
  VoteDocument,
} from "shared";
import { Prisma } from "../generated/prisma/client.js";
import { getPrisma, runTransaction } from "../lib/prisma.js";
import {
  type DocumentDetailRow,
  type DocumentListRow,
  type DocumentRemoval,
  toDocumentDetail,
  toDocumentListItem,
} from "../utils/document-dto.js";
import { documentNotification } from "../utils/notifications.js";

const listInclude = {
  ue: {
    select: {
      id: true,
      nom: true,
      semestre: {
        select: {
          nom: true,
          niveau: {
            select: {
              nom: true,
              filiere: {
                select: {
                  id: true,
                  nom: true,
                  faculte: {
                    select: {
                      id: true,
                      nom: true,
                      categorie: true,
                      code: true,
                    },
                  },
                },
              },
            },
          },
        },
      },
    },
  },
  uploader: { select: { id: true, nom: true } },
} satisfies Prisma.DocumentInclude;

const detailInclude = {
  ...listInclude,
  enseignant: { select: { id: true, nom: true } },
  tags: { select: { tag: { select: { id: true, nom: true } } } },
} satisfies Prisma.DocumentInclude;

export type Page = { page: number; pageSize: number };
export type PageResult = { items: DocumentListItem[]; total: number };

/** Métadonnées utiles aux contrôles d'accès (document non supprimé). */
export type DocumentMeta = {
  id: number;
  uploaderId: number;
  statut: StatutDocument;
  fichierUrl: string;
};

export function findDocumentMeta(id: number): Promise<DocumentMeta | null> {
  return getPrisma().document.findFirst({
    where: { id, dateSuppression: null },
    select: { id: true, uploaderId: true, statut: true, fichierUrl: true },
  });
}

async function favoriteIds(
  viewerId: number | null,
  documentIds: number[],
): Promise<Set<number>> {
  if (viewerId === null || documentIds.length === 0) {
    return new Set();
  }

  const rows = await getPrisma().favori.findMany({
    where: { utilisateurId: viewerId, documentId: { in: documentIds } },
    select: { documentId: true },
  });

  return new Set(rows.map((row) => row.documentId));
}

/** Charge les cartes dans l'ordre des ids donnés. */
export async function hydrateDocuments(
  ids: number[],
  viewerId: number | null,
): Promise<DocumentListItem[]> {
  return hydrateList(ids, viewerId);
}

async function hydrateList(
  ids: number[],
  viewerId: number | null,
): Promise<DocumentListItem[]> {
  if (ids.length === 0) {
    return [];
  }

  const [rows, favorites] = await Promise.all([
    getPrisma().document.findMany({
      where: { id: { in: ids } },
      include: listInclude,
    }),
    favoriteIds(viewerId, ids),
  ]);
  const byId = new Map(rows.map((row) => [row.id, row]));

  return ids.flatMap((id) => {
    const row = byId.get(id);
    return row
      ? [toDocumentListItem(row as DocumentListRow, favorites.has(id))]
      : [];
  });
}

export async function getReaction(
  documentId: number,
  viewerId: number | null,
): Promise<DocumentReaction> {
  const prisma = getPrisma();
  const [counts, own] = await Promise.all([
    prisma.reaction.groupBy({
      by: ["valeur"],
      where: { documentId },
      _count: { _all: true },
    }),
    viewerId === null
      ? null
      : prisma.reaction.findUnique({
          where: {
            documentId_utilisateurId: { documentId, utilisateurId: viewerId },
          },
          select: { valeur: true },
        }),
  ]);
  const count = (valeur: VoteDocument) =>
    counts.find((row) => row.valeur === valeur)?._count._all ?? 0;

  return {
    votesUtiles: count("utile"),
    votesInutiles: count("inutile"),
    voteUtilisateur: own?.valeur ?? null,
  };
}

export async function findDocumentDetail(
  id: number,
  viewerId: number | null,
): Promise<DocumentDetail | null> {
  const row = await getPrisma().document.findFirst({
    where: { id, dateSuppression: null },
    include: detailInclude,
  });

  if (!row) {
    return null;
  }

  const [favorites, reaction, removal] = await Promise.all([
    favoriteIds(viewerId, [id]),
    getReaction(id, viewerId),
    row.statut === "retire" ? findLatestRemoval(id) : null,
  ]);

  return toDocumentDetail(
    row as DocumentDetailRow,
    favorites.has(id),
    reaction,
    removal,
  );
}

/** Actions de modération qui retirent un document. */
const REMOVING_ACTIONS: ActionModeration[] = ["retirer", "suspendre", "bannir"];

/** Raison et date de la dernière action de modération qui a retiré le document. */
function findLatestRemoval(
  documentId: number,
): Promise<DocumentRemoval | null> {
  return getPrisma().moderationAction.findFirst({
    where: { documentId, action: { in: REMOVING_ACTIONS } },
    orderBy: [{ dateAction: "desc" }, { id: "desc" }],
    select: { raison: true, dateAction: true },
  });
}

/* ---------- Recherche publique ---------- */

export type SearchFilters = {
  q?: string;
  faculteId?: number;
  filiereId?: number;
  niveau?: string;
  semestre?: string;
  ueId?: number;
  type?: TypeDocument;
  format?: FormatDocument;
  anneeAcademique?: string;
  tri: TriDocuments;
};

/** Échappe `%`, `_` et `\` pour une recherche littérale avec `ILIKE`. */
export function likePattern(query: string): string {
  return `%${query.replace(/[\\%_]/g, (char) => `\\${char}`)}%`;
}

/**
 * Pertinence : titre (3) + UE ou alias (2) + description (1). Un document
 * sans aucune correspondance est exclu de la recherche. La comparaison ignore
 * la casse et les accents (`unaccent`, extension PostgreSQL) : « economie »
 * trouve « Économie », « oeuvre » trouve « œuvre ».
 */
function scoreSql(pattern: string, matchUploader: boolean): Prisma.Sql {
  const matches = (column: Prisma.Sql) =>
    Prisma.sql`unaccent(${column}) ILIKE unaccent(${pattern})`;
  const uploader = matchUploader
    ? Prisma.sql`+ (CASE WHEN ${matches(Prisma.sql`ut.nom`)} THEN 1 ELSE 0 END)`
    : Prisma.empty;

  return Prisma.sql`(
    (CASE WHEN ${matches(Prisma.sql`d.titre`)} THEN 3 ELSE 0 END)
    + (CASE WHEN ${matches(Prisma.sql`u.nom`)}
         OR ${matches(Prisma.sql`COALESCE(u.aliases, '')`)} THEN 2 ELSE 0 END)
    + (CASE WHEN ${matches(Prisma.sql`COALESCE(d.description, '')`)}
         THEN 1 ELSE 0 END)
    ${uploader}
  )`;
}

/**
 * Portée de la recherche : `public` ne renvoie que les documents validés ;
 * `admin` renvoie tous les statuts et cherche aussi dans le nom de l'auteur.
 */
export type SearchScope = "public" | "admin";

export async function searchDocuments(
  filters: SearchFilters,
  { page, pageSize }: Page,
  viewerId: number | null,
  scope: SearchScope = "public",
): Promise<PageResult> {
  const admin = scope === "admin";
  const conditions: Prisma.Sql[] = [Prisma.sql`d.date_suppression IS NULL`];

  if (!admin) {
    conditions.push(Prisma.sql`d.statut = 'valide'`);
  }

  const query = filters.q?.trim();
  const score = query ? scoreSql(likePattern(query), admin) : Prisma.sql`0`;

  if (query) {
    conditions.push(Prisma.sql`${score} > 0`);
  }

  if (filters.faculteId !== undefined) {
    conditions.push(Prisma.sql`f.faculte_id = ${filters.faculteId}`);
  }

  if (filters.filiereId !== undefined) {
    conditions.push(Prisma.sql`f.id = ${filters.filiereId}`);
  }

  if (filters.niveau !== undefined) {
    conditions.push(Prisma.sql`n.nom = ${filters.niveau}`);
  }

  if (filters.semestre !== undefined) {
    conditions.push(Prisma.sql`s.nom = ${filters.semestre}`);
  }

  if (filters.ueId !== undefined) {
    conditions.push(Prisma.sql`d.ue_id = ${filters.ueId}`);
  }

  if (filters.type !== undefined) {
    conditions.push(Prisma.sql`d.type::text = ${filters.type}`);
  }

  if (filters.format !== undefined) {
    conditions.push(Prisma.sql`d.format::text = ${filters.format}`);
  }

  if (filters.anneeAcademique !== undefined) {
    conditions.push(
      Prisma.sql`d.annee_academique = ${filters.anneeAcademique}`,
    );
  }

  const from = Prisma.sql`
    FROM "DOCUMENT" d
    JOIN "UE" u ON u.id = d.ue_id
    JOIN "SEMESTRE" s ON s.id = u.semestre_id
    JOIN "NIVEAU" n ON n.id = s.niveau_id
    JOIN "FILIERE" f ON f.id = n.filiere_id
    ${admin ? Prisma.sql`JOIN "UTILISATEUR" ut ON ut.id = d.uploader_id` : Prisma.empty}
    WHERE ${Prisma.join(conditions, " AND ")}`;

  const orderBy = {
    recent: Prisma.sql`d.date_upload DESC, d.id DESC`,
    populaire: Prisma.sql`d.nb_telechargements DESC, d.id DESC`,
    mieux_note: Prisma.sql`d.note_moyenne DESC, d.id DESC`,
    pertinence: query
      ? Prisma.sql`${score} DESC, d.date_upload DESC, d.id DESC`
      : Prisma.sql`d.date_upload DESC, d.id DESC`,
  }[filters.tri];

  const prisma = getPrisma();
  const [countRows, idRows] = await Promise.all([
    prisma.$queryRaw<
      { total: number }[]
    >`SELECT COUNT(*)::int AS total ${from}`,
    prisma.$queryRaw<{ id: number }[]>`
      SELECT d.id ${from}
      ORDER BY ${orderBy}
      LIMIT ${pageSize} OFFSET ${(page - 1) * pageSize}`,
  ]);

  return {
    items: await hydrateList(
      idRows.map((row) => row.id),
      viewerId,
    ),
    total: countRows[0]?.total ?? 0,
  };
}

/* ---------- Listes personnelles ---------- */

async function pagedList(
  where: Prisma.DocumentWhereInput,
  { page, pageSize }: Page,
  viewerId: number | null,
  order: Prisma.SortOrder = "desc",
): Promise<PageResult> {
  const prisma = getPrisma();
  const [total, rows] = await Promise.all([
    prisma.document.count({ where }),
    prisma.document.findMany({
      where,
      orderBy: [{ dateUpload: order }, { id: order }],
      skip: (page - 1) * pageSize,
      take: pageSize,
      select: { id: true },
    }),
  ]);

  return {
    items: await hydrateList(
      rows.map((row) => row.id),
      viewerId,
    ),
    total,
  };
}

/** Documents d'un auteur ; `onlyValide` pour la vue publique. */
export function listUploaderDocuments(
  uploaderId: number,
  onlyValide: boolean,
  page: Page,
  viewerId: number | null,
): Promise<PageResult> {
  return pagedList(
    {
      uploaderId,
      dateSuppression: null,
      ...(onlyValide ? { statut: "valide" } : {}),
    },
    page,
    viewerId,
  );
}

export function listFavoriteDocuments(
  userId: number,
  page: Page,
): Promise<PageResult> {
  return pagedList(
    {
      statut: "valide",
      dateSuppression: null,
      favoris: { some: { utilisateurId: userId } },
    },
    page,
    userId,
  );
}

/** File de validation : documents en attente, du plus ancien au plus récent. */
export function listPendingDocuments(
  page: Page,
  viewerId: number,
): Promise<PageResult> {
  return pagedList(
    { statut: "en_attente", dateSuppression: null },
    page,
    viewerId,
    "asc",
  );
}

/* ---------- Écritures ---------- */

export async function ueExists(id: number): Promise<boolean> {
  return (await getPrisma().uE.count({ where: { id } })) > 0;
}

export async function enseignantExists(id: number): Promise<boolean> {
  return (await getPrisma().enseignant.count({ where: { id } })) > 0;
}

export type NewDocument = {
  titre: string;
  description: string | null;
  type: TypeDocument;
  ueId: number;
  enseignantId: number | null;
  anneeAcademique: string;
  fichierUrl: string;
  format: FormatDocument;
  tailleKo: number;
  nbPages: number | null;
  langue: string;
  uploaderId: number;
  statut: StatutDocument;
};

/** Crée le document et son entrée d'audit `document_cree`. */
export async function createDocument(data: NewDocument): Promise<number> {
  const prisma = getPrisma();
  const document = await prisma.document.create({
    data,
    select: { id: true },
  });
  await prisma.journalAudit.create({
    data: {
      utilisateurId: data.uploaderId,
      action: "document_cree",
      cibleType: "document",
      cibleId: document.id,
    },
  });
  return document.id;
}

export type DocumentPatch = Partial<
  Pick<
    NewDocument,
    | "titre"
    | "description"
    | "type"
    | "ueId"
    | "enseignantId"
    | "anneeAcademique"
    | "langue"
    | "nbPages"
  >
>;

export async function updateDocument(
  id: number,
  patch: DocumentPatch,
  actorId: number,
  now: Date,
): Promise<void> {
  const prisma = getPrisma();
  await prisma.$transaction([
    prisma.document.update({
      where: { id },
      data: { ...patch, dateMiseAJour: now },
    }),
    prisma.journalAudit.create({
      data: {
        utilisateurId: actorId,
        action: "document_modifie",
        cibleType: "document",
        cibleId: id,
        dateAction: now,
      },
    }),
  ]);
}

/** Suppression logique ; `false` si le document était déjà supprimé. */
export async function softDeleteDocument(
  id: number,
  actorId: number,
  now: Date,
): Promise<boolean> {
  return runTransaction(async (tx) => {
    const document = await tx.document.findUnique({
      where: { id },
      select: { id: true, titre: true, uploaderId: true },
    });
    const { count } = await tx.document.updateMany({
      where: { id, dateSuppression: null },
      data: { dateSuppression: now, supprimeParId: actorId },
    });

    if (count !== 1 || !document) {
      return false;
    }

    // Suppression par un administrateur : l'auteur est prévenu.
    if (document.uploaderId !== actorId) {
      await tx.notification.create({
        data: {
          ...documentNotification("document_supprime", document, null),
          dateCreation: now,
        },
      });
    }

    await tx.journalAudit.create({
      data: {
        utilisateurId: actorId,
        action: "document_supprime",
        cibleType: "document",
        cibleId: id,
        dateAction: now,
      },
    });

    return true;
  });
}

export async function incrementViews(id: number): Promise<void> {
  await getPrisma().document.updateMany({
    where: { id },
    data: { nbVues: { increment: 1 } },
  });
}

export async function recordDownload(
  documentId: number,
  utilisateurId: number,
  ipHash: string | null,
): Promise<void> {
  const prisma = getPrisma();
  await prisma.$transaction([
    prisma.telechargement.create({
      data: { documentId, utilisateurId, ip: ipHash },
    }),
    prisma.document.update({
      where: { id: documentId },
      data: { nbTelechargements: { increment: 1 } },
    }),
  ]);
}

/** Idempotent dans les deux sens. */
export async function setFavorite(
  utilisateurId: number,
  documentId: number,
  favorite: boolean,
): Promise<void> {
  const prisma = getPrisma();

  if (favorite) {
    await prisma.favori.upsert({
      where: { utilisateurId_documentId: { utilisateurId, documentId } },
      create: { utilisateurId, documentId },
      update: {},
    });
  } else {
    await prisma.favori.deleteMany({ where: { utilisateurId, documentId } });
  }
}

/** Une réaction par utilisateur et document ; `null` retire le vote. */
export async function setReaction(
  utilisateurId: number,
  documentId: number,
  valeur: VoteDocument | null,
): Promise<DocumentReaction> {
  const prisma = getPrisma();

  if (valeur === null) {
    await prisma.reaction.deleteMany({ where: { utilisateurId, documentId } });
  } else {
    await prisma.reaction.upsert({
      where: { documentId_utilisateurId: { documentId, utilisateurId } },
      create: { documentId, utilisateurId, valeur },
      update: { valeur, dateReaction: new Date() },
    });
  }

  return getReaction(documentId, utilisateurId);
}

/** Signalement encore à traiter (ouvert ou en cours) du même utilisateur. */
export async function hasPendingReport(
  signaleurId: number,
  documentId: number,
): Promise<boolean> {
  const count = await getPrisma().signalement.count({
    where: {
      signaleurId,
      documentId,
      statut: { in: ["ouvert", "en_cours"] },
    },
  });
  return count > 0;
}

export async function createReport(data: {
  documentId: number;
  signaleurId: number;
  motif: Exclude<MotifSignalement, "droit_auteur">;
  commentaire: string | null;
}): Promise<Signalement> {
  const report = await getPrisma().signalement.create({ data });

  return {
    id: report.id,
    documentId: report.documentId,
    signaleurId: report.signaleurId,
    motif: report.motif,
    commentaire: report.commentaire,
    statut: report.statut,
    traitePar: report.traiteParId,
    dateSignalement: report.dateSignalement.toISOString(),
    dateTraitement: report.dateTraitement?.toISOString() ?? null,
  };
}

/* ---------- Fichiers ---------- */

export type FileAccess = {
  titre: string;
  format: FormatDocument;
  statut: StatutDocument;
};

export function findFileAccess(key: string): Promise<FileAccess | null> {
  return getPrisma().document.findFirst({
    where: { fichierUrl: key, dateSuppression: null },
    select: { titre: true, format: true, statut: true },
  });
}

/* ---------- Profil public ---------- */

/** Compte existant et non supprimé (les comptes supprimés sont anonymisés). */
export async function publicUserExists(id: number): Promise<boolean> {
  const count = await getPrisma().utilisateur.count({
    where: { id, statut: { not: "supprime" } },
  });
  return count > 0;
}

export async function getPublicProfile(id: number): Promise<
  | (Omit<PublicUserProfile, "avatarUrl"> & {
      avatarKey: string | null;
    })
  | null
> {
  const prisma = getPrisma();
  const user = await prisma.utilisateur.findFirst({
    where: { id, statut: { not: "supprime" } },
    select: {
      id: true,
      nom: true,
      avatarUrl: true,
      faculteId: true,
      filiereId: true,
      niveauId: true,
      points: true,
    },
  });

  if (!user) {
    return null;
  }

  const contributors = { statut: { not: "supprime" } } as const;
  const [stats, ahead, totalContributors] = await Promise.all([
    prisma.document.aggregate({
      where: { uploaderId: id, statut: "valide", dateSuppression: null },
      _count: { _all: true },
      _sum: { nbVues: true, nbTelechargements: true },
    }),
    prisma.utilisateur.count({
      where: {
        ...contributors,
        OR: [
          { points: { gt: user.points } },
          { points: user.points, id: { lt: user.id } },
        ],
      },
    }),
    prisma.utilisateur.count({ where: contributors }),
  ]);

  return {
    id: user.id,
    nom: user.nom,
    avatarKey: user.avatarUrl,
    faculteId: user.faculteId,
    filiereId: user.filiereId,
    niveauId: user.niveauId,
    points: user.points,
    stats: {
      documents: stats._count._all,
      views: stats._sum.nbVues ?? 0,
      downloads: stats._sum.nbTelechargements ?? 0,
    },
    rank: { position: ahead + 1, totalContributors },
  };
}

export type PendingDecision = {
  documentId: number;
  moderatorId: number;
  decision: DecisionDocument;
  raison: string | null;
  now: Date;
};

/**
 * Publie ou refuse un document en attente en une transaction : statut,
 * trace `MODERATION_ACTION` et journal d'audit. Renvoie `false` si le
 * document n'est plus en attente (décision concurrente, suppression).
 */
export async function decidePendingDocument(
  decision: PendingDecision,
): Promise<boolean> {
  const { documentId, moderatorId, raison, now } = decision;
  const publish = decision.decision === "publier";
  const auditAction: AuditAction = publish
    ? "document_valide"
    : "document_retire";

  return runTransaction(async (tx) => {
    // Mise à jour conditionnelle : deux décisions simultanées sur le même
    // document ne peuvent pas aboutir toutes les deux.
    const document = await tx.document.findUnique({
      where: { id: documentId },
      select: { id: true, titre: true, uploaderId: true },
    });
    const { count } = await tx.document.updateMany({
      where: { id: documentId, statut: "en_attente", dateSuppression: null },
      data: {
        statut: publish ? "valide" : "retire",
        dateMiseAJour: now,
      },
    });

    if (count !== 1 || !document) {
      return false;
    }

    await tx.moderationAction.create({
      data: {
        moderateurId: moderatorId,
        documentId,
        action: publish ? "valider" : "retirer",
        raison,
        dateAction: now,
      },
    });
    if (document.uploaderId !== moderatorId) {
      await tx.notification.create({
        data: {
          ...documentNotification(
            publish ? "document_publie" : "document_refuse",
            document,
            raison,
          ),
          dateCreation: now,
        },
      });
    }

    await tx.journalAudit.create({
      data: {
        utilisateurId: moderatorId,
        action: auditAction,
        cibleType: "document",
        cibleId: documentId,
        details: raison,
        dateAction: now,
      },
    });

    return true;
  });
}
