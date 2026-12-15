/**
 * Accès aux données de l'administration : statistiques, journal d'audit et
 * comptes. Les tests de routes remplacent ce module par des fonctions
 * simulées.
 */
import type {
  AdminStats,
  AdminStatsPeriod,
  AdminStatsPoint,
  AdminUserListItem,
  AuditAction,
  AuditEntry,
  AuditPeriod,
  AuditTargetType,
  CategorieContribution,
  Role,
  StatutUtilisateur,
} from "shared";
import { Prisma } from "../generated/prisma/client.js";
import { getPrisma, runTransaction } from "../lib/prisma.js";
import type { NotificationDraft } from "../utils/notifications.js";
import { toUtilisateur } from "../utils/utilisateur.js";

const DAY_MS = 86_400_000;

/* ---------- Statistiques ---------- */

type Bucket = "day" | "month";

/** Points du graphique : début (UTC) de chaque jour ou mois de la période. */
export function statsPointDates(period: AdminStatsPeriod, now: Date): Date[] {
  const today = Date.UTC(
    now.getUTCFullYear(),
    now.getUTCMonth(),
    now.getUTCDate(),
  );

  if (period === "12m") {
    return Array.from(
      { length: 12 },
      (_, index) =>
        new Date(
          Date.UTC(now.getUTCFullYear(), now.getUTCMonth() - (11 - index), 1),
        ),
    );
  }

  const days = period === "7d" ? 7 : 30;
  return Array.from(
    { length: days },
    (_, index) => new Date(today - (days - 1 - index) * DAY_MS),
  );
}

type MetricSource = {
  table: string;
  column: string;
  where: string;
};

/** Sources des séries : noms constants, jamais issus de la requête. */
const METRIC_SOURCES: Record<
  keyof Omit<AdminStatsPoint, "date">,
  MetricSource
> = {
  utilisateurs: {
    table: "UTILISATEUR",
    column: "date_inscription",
    where: "statut <> 'supprime'",
  },
  documents: {
    table: "DOCUMENT",
    column: "date_upload",
    where: "date_suppression IS NULL",
  },
  telechargements: {
    table: "TELECHARGEMENT",
    column: "date_telechargement",
    where: "TRUE",
  },
  signalements: {
    table: "SIGNALEMENT",
    column: "date_signalement",
    where: "TRUE",
  },
};

/**
 * Série cumulée : total avant la période, puis ajouts par jour ou par mois.
 * Le dernier point vaut le total courant de la métrique.
 */
async function cumulativeSeries(
  source: MetricSource,
  dates: Date[],
  bucket: Bucket,
): Promise<number[]> {
  const prisma = getPrisma();
  const start = dates[0] as Date;
  const table = Prisma.raw(`"${source.table}"`);
  const column = Prisma.raw(`"${source.column}"`);
  const where = Prisma.raw(source.where);
  const unit = Prisma.raw(`'${bucket}'`);

  const [baseline, rows] = await Promise.all([
    prisma.$queryRaw<{ total: number }[]>`
      SELECT COUNT(*)::int AS total FROM ${table}
      WHERE ${where} AND ${column} < ${start}`,
    prisma.$queryRaw<{ bucket: Date; total: number }[]>`
      SELECT date_trunc(${unit}, ${column}) AS bucket, COUNT(*)::int AS total
      FROM ${table}
      WHERE ${where} AND ${column} >= ${start}
      GROUP BY 1`,
  ]);

  const added = new Map(
    rows.map((row) => [new Date(row.bucket).getTime(), row.total]),
  );
  let running = baseline[0]?.total ?? 0;

  return dates.map((date) => {
    running += added.get(date.getTime()) ?? 0;
    return running;
  });
}

export async function getStats(
  period: AdminStatsPeriod,
  now: Date,
): Promise<AdminStats> {
  const prisma = getPrisma();
  const weekAgo = new Date(now.getTime() - 7 * DAY_MS);
  const dates = statsPointDates(period, now);
  const bucket: Bucket = period === "12m" ? "month" : "day";
  const activeUsers = { statut: { not: "supprime" as const } };
  const liveDocuments = { dateSuppression: null };

  const [
    usersTotal,
    usersActive,
    usersNew,
    documentsTotal,
    documentsNew,
    downloadsTotal,
    downloadsWeek,
    pendingReports,
    utilisateurs,
    documents,
    telechargements,
    signalements,
  ] = await Promise.all([
    prisma.utilisateur.count({ where: activeUsers }),
    prisma.utilisateur.count({ where: { statut: "actif" } }),
    prisma.utilisateur.count({
      where: { ...activeUsers, dateInscription: { gte: weekAgo } },
    }),
    prisma.document.count({ where: liveDocuments }),
    prisma.document.count({
      where: { ...liveDocuments, dateUpload: { gte: weekAgo } },
    }),
    prisma.telechargement.count(),
    prisma.telechargement.count({
      where: { dateTelechargement: { gte: weekAgo } },
    }),
    prisma.signalement.count({
      where: { statut: { in: ["ouvert", "en_cours"] } },
    }),
    cumulativeSeries(METRIC_SOURCES.utilisateurs, dates, bucket),
    cumulativeSeries(METRIC_SOURCES.documents, dates, bucket),
    cumulativeSeries(METRIC_SOURCES.telechargements, dates, bucket),
    cumulativeSeries(METRIC_SOURCES.signalements, dates, bucket),
  ]);

  return {
    utilisateurs: {
      total: usersTotal,
      actifs: usersActive,
      nouveauxCetteSemaine: usersNew,
    },
    documents: { total: documentsTotal, nouveauxCetteSemaine: documentsNew },
    telechargements: { total: downloadsTotal, cetteSemaine: downloadsWeek },
    signalements: { enAttente: pendingReports },
    evolution: dates.map((date, index) => ({
      date: date.toISOString(),
      utilisateurs: utilisateurs[index] ?? 0,
      documents: documents[index] ?? 0,
      telechargements: telechargements[index] ?? 0,
      signalements: signalements[index] ?? 0,
    })),
  };
}

/* ---------- Journal d'audit ---------- */

type AuditRow = {
  id: number;
  action: string;
  cibleType: string | null;
  cibleId: number | null;
  details: string | null;
  dateAction: Date;
  utilisateur: { id: number; nom: string } | null;
};

const auditSelect = {
  id: true,
  action: true,
  cibleType: true,
  cibleId: true,
  details: true,
  dateAction: true,
  utilisateur: { select: { id: true, nom: true } },
} as const;

/** Libellé lisible de chaque cible, chargé en trois requêtes au plus. */
async function toAuditEntries(rows: AuditRow[]): Promise<AuditEntry[]> {
  const prisma = getPrisma();
  const idsOf = (type: string) => [
    ...new Set(
      rows
        .filter((row) => row.cibleType === type && row.cibleId !== null)
        .map((row) => row.cibleId as number),
    ),
  ];
  const [documents, users, reports] = await Promise.all([
    prisma.document.findMany({
      where: { id: { in: idsOf("document") } },
      select: { id: true, titre: true },
    }),
    prisma.utilisateur.findMany({
      where: { id: { in: idsOf("utilisateur") } },
      select: { id: true, nom: true },
    }),
    prisma.signalement.findMany({
      where: { id: { in: idsOf("signalement") } },
      select: { id: true, document: { select: { titre: true } } },
    }),
  ]);
  const labels: Record<string, Map<number, string>> = {
    document: new Map(documents.map((row) => [row.id, row.titre])),
    utilisateur: new Map(users.map((row) => [row.id, row.nom])),
    signalement: new Map(reports.map((row) => [row.id, row.document.titre])),
  };

  return rows.map((row) => {
    const type = (row.cibleType ?? "systeme") as AuditTargetType;
    return {
      id: row.id,
      acteur: row.utilisateur,
      action: row.action as AuditAction,
      cible: {
        type,
        id: row.cibleId,
        libelle:
          row.cibleId === null
            ? null
            : (labels[type]?.get(row.cibleId) ?? null),
      },
      details: row.details,
      dateAction: row.dateAction.toISOString(),
    };
  });
}

export async function listAudit(
  filters: { period: AuditPeriod; action?: AuditAction },
  page: number,
  pageSize: number,
  now: Date,
): Promise<{ items: AuditEntry[]; total: number }> {
  const prisma = getPrisma();
  const days = filters.period === "7d" ? 7 : 30;
  const where: Prisma.JournalAuditWhereInput = {
    dateAction: { gte: new Date(now.getTime() - days * DAY_MS) },
    ...(filters.action ? { action: filters.action } : {}),
  };
  const [total, rows] = await Promise.all([
    prisma.journalAudit.count({ where }),
    prisma.journalAudit.findMany({
      where,
      orderBy: [{ dateAction: "desc" }, { id: "desc" }],
      skip: (page - 1) * pageSize,
      take: pageSize,
      select: auditSelect,
    }),
  ]);

  return { total, items: await toAuditEntries(rows) };
}

/* ---------- Comptes ---------- */

export type UserFilters = {
  q?: string;
  role?: Role;
  statut?: StatutUtilisateur;
  contribution?: CategorieContribution;
};

function userWhere(filters: UserFilters): Prisma.UtilisateurWhereInput {
  const query = filters.q?.trim();

  return {
    ...(filters.role ? { role: filters.role } : {}),
    ...(filters.statut ? { statut: filters.statut } : {}),
    ...(filters.contribution === "contributeur"
      ? { documents: { some: {} } }
      : filters.contribution === "utilisateur"
        ? { documents: { none: {} } }
        : {}),
    ...(query
      ? {
          OR: [
            { nom: { contains: query, mode: "insensitive" } },
            { email: { contains: query, mode: "insensitive" } },
          ],
        }
      : {}),
  };
}

const withDocumentCount = {
  _count: { select: { documents: true } },
} as const;

export async function listUsers(
  filters: UserFilters,
  page: number,
  pageSize: number,
): Promise<{ items: AdminUserListItem[]; total: number }> {
  const prisma = getPrisma();
  const where = userWhere(filters);
  const [total, rows] = await Promise.all([
    prisma.utilisateur.count({ where }),
    prisma.utilisateur.findMany({
      where,
      orderBy: [{ dateInscription: "desc" }, { id: "desc" }],
      skip: (page - 1) * pageSize,
      take: pageSize,
      include: withDocumentCount,
    }),
  ]);

  return {
    total,
    items: rows.map(({ _count, ...row }) => ({
      ...toUtilisateur(row),
      nbDocumentsUploades: _count.documents,
    })),
  };
}

export async function findUser(id: number): Promise<AdminUserListItem | null> {
  const row = await getPrisma().utilisateur.findUnique({
    where: { id },
    include: withDocumentCount,
  });

  if (!row) {
    return null;
  }

  const { _count, ...user } = row;
  return { ...toUtilisateur(user), nbDocumentsUploades: _count.documents };
}

/** Statistiques et historique de modération d'un compte. */
export async function getUserActivity(id: number): Promise<{
  telechargements: number;
  signalementsRecus: number;
  historique: AuditEntry[];
  documentIds: number[];
}> {
  const prisma = getPrisma();
  const [downloads, reports, history, recent] = await Promise.all([
    prisma.document.aggregate({
      where: { uploaderId: id },
      _sum: { nbTelechargements: true },
    }),
    prisma.signalement.count({ where: { document: { uploaderId: id } } }),
    prisma.journalAudit.findMany({
      where: { cibleType: "utilisateur", cibleId: id },
      orderBy: [{ dateAction: "desc" }, { id: "desc" }],
      take: 50,
      select: auditSelect,
    }),
    prisma.document.findMany({
      where: { uploaderId: id, dateSuppression: null },
      orderBy: [{ dateUpload: "desc" }, { id: "desc" }],
      take: 5,
      select: { id: true },
    }),
  ]);

  return {
    telechargements: downloads._sum.nbTelechargements ?? 0,
    signalementsRecus: reports,
    historique: await toAuditEntries(history),
    documentIds: recent.map((row) => row.id),
  };
}

export type UserChange = {
  targetId: number;
  actorId: number;
  /** Valeurs attendues : la mise à jour échoue si le compte a changé entre-temps. */
  expected: { role: Role; statut: StatutUtilisateur };
  data: { role?: Role; statut?: StatutUtilisateur };
  audit: { action: AuditAction; details: string };
  notification: NotificationDraft | null;
  closeSessions: boolean;
  now: Date;
};

/**
 * Applique un changement de rôle ou de statut en une transaction : compte,
 * sessions éventuelles, journal d'audit et notification. Renvoie `false` si
 * le compte a été modifié entre la lecture et l'écriture.
 */
export async function applyUserChange(change: UserChange): Promise<boolean> {
  return runTransaction(async (tx) => {
    const { count } = await tx.utilisateur.updateMany({
      where: { id: change.targetId, ...change.expected },
      data: change.data,
    });

    if (count !== 1) {
      return false;
    }

    if (change.closeSessions) {
      await tx.session.deleteMany({
        where: { utilisateurId: change.targetId },
      });
    }

    await tx.journalAudit.create({
      data: {
        utilisateurId: change.actorId,
        action: change.audit.action,
        cibleType: "utilisateur",
        cibleId: change.targetId,
        details: change.audit.details,
        dateAction: change.now,
      },
    });

    if (change.notification) {
      await tx.notification.create({
        data: { ...change.notification, dateCreation: change.now },
      });
    }

    return true;
  });
}

/**
 * Retire la 2FA d'un compte en une transaction : configuration, vérifications
 * de connexion en cours, journal d'audit et notification. Renvoie `false`
 * (rien n'est modifié) si la 2FA du compte n'est pas active.
 */
export async function resetTwoFactor(reset: {
  targetId: number;
  actorId: number;
  details: string;
  notification: NotificationDraft;
  now: Date;
}): Promise<boolean> {
  return runTransaction(async (tx) => {
    const { count } = await tx.twoFactorAccount.deleteMany({
      where: { utilisateurId: reset.targetId, enabled: true },
    });

    if (count !== 1) {
      return false;
    }

    await tx.twoFactorChallenge.deleteMany({
      where: { utilisateurId: reset.targetId },
    });
    await tx.journalAudit.create({
      data: {
        utilisateurId: reset.actorId,
        action: "deux_facteurs_reinitialises",
        cibleType: "utilisateur",
        cibleId: reset.targetId,
        details: reset.details,
        dateAction: reset.now,
      },
    });
    await tx.notification.create({
      data: { ...reset.notification, dateCreation: reset.now },
    });

    return true;
  });
}
