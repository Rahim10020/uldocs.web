/**
 * Accès aux données des comptes (utilisateurs, sessions, jetons de
 * réinitialisation, préférences, suppression). Seul ce module parle à Prisma
 * pour l'auth et le profil ; les tests de routes le remplacent par
 * `__tests__/helpers/fake-auth-store.ts`.
 */
import type { Utilisateur } from "../generated/prisma/client.js";
import { Prisma } from "../generated/prisma/client.js";
import { getPrisma, runTransaction } from "../lib/prisma.js";

export type UserRow = Utilisateur;

export type NewUser = {
  nom: string;
  email: string;
  motDePasseHash: string;
  faculteId: number | null;
  filiereId: number | null;
  niveauId: number | null;
};

/** Champs du profil modifiables par l'utilisateur (`PATCH /users/me`). */
export type ProfilePatch = Partial<
  Pick<UserRow, "nom" | "faculteId" | "filiereId" | "niveauId">
>;

export type NewSession = {
  utilisateurId: number;
  identifiantHash: string;
  expiresAt: Date;
  ipHash: string | null;
  userAgent: string | null;
};

export type SessionWithUser = {
  id: number;
  expiresAt: Date;
  lastSeenAt: Date | null;
  utilisateur: UserRow;
};

export type ResetTokenRow = {
  id: number;
  utilisateurId: number;
  expiresAt: Date;
  usedAt: Date | null;
};

export class EmailAlreadyUsedError extends Error {
  constructor() {
    super("Email déjà utilisé");
    this.name = "EmailAlreadyUsedError";
  }
}

export function findUserByEmail(email: string): Promise<UserRow | null> {
  return getPrisma().utilisateur.findUnique({ where: { email } });
}

export async function createUser(data: NewUser): Promise<UserRow> {
  try {
    return await getPrisma().utilisateur.create({ data });
  } catch (error) {
    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === "P2002"
    ) {
      throw new EmailAlreadyUsedError();
    }

    throw error;
  }
}

export function recordLogin(id: number, at: Date): Promise<UserRow> {
  return getPrisma().utilisateur.update({
    where: { id },
    data: { derniereConnexion: at },
  });
}

export function updateUserProfile(
  id: number,
  patch: ProfilePatch,
): Promise<UserRow> {
  return getPrisma().utilisateur.update({ where: { id }, data: patch });
}

/** Vérifie que la filière appartient à la faculté et le niveau à la filière. */
export async function academicChainExists(chain: {
  faculteId: number | null;
  filiereId: number | null;
  niveauId: number | null;
}): Promise<boolean> {
  const prisma = getPrisma();

  if (chain.niveauId !== null) {
    const niveau = await prisma.niveau.findUnique({
      where: { id: chain.niveauId },
      select: { filiereId: true, filiere: { select: { faculteId: true } } },
    });

    return (
      niveau !== null &&
      niveau.filiereId === chain.filiereId &&
      niveau.filiere.faculteId === chain.faculteId
    );
  }

  if (chain.filiereId !== null) {
    const filiere = await prisma.filiere.findUnique({
      where: { id: chain.filiereId },
      select: { faculteId: true },
    });

    return filiere !== null && filiere.faculteId === chain.faculteId;
  }

  if (chain.faculteId !== null) {
    const faculte = await prisma.faculte.findUnique({
      where: { id: chain.faculteId },
      select: { id: true },
    });

    return faculte !== null;
  }

  return true;
}

export async function createSession(data: NewSession): Promise<number> {
  const session = await getPrisma().session.create({
    data,
    select: { id: true },
  });
  return session.id;
}

export function findSessionByHash(
  identifiantHash: string,
): Promise<SessionWithUser | null> {
  return getPrisma().session.findUnique({
    where: { identifiantHash },
    select: {
      id: true,
      expiresAt: true,
      lastSeenAt: true,
      utilisateur: true,
    },
  });
}

export async function touchSession(id: number, at: Date): Promise<void> {
  await getPrisma().session.updateMany({
    where: { id },
    data: { lastSeenAt: at },
  });
}

export async function deleteSession(id: number): Promise<void> {
  await getPrisma().session.deleteMany({ where: { id } });
}

export async function deleteSessionByHash(
  identifiantHash: string,
): Promise<void> {
  await getPrisma().session.deleteMany({ where: { identifiantHash } });
}

/** Remplace le mot de passe et supprime toutes les sessions du compte. */
export async function replacePassword(
  utilisateurId: number,
  motDePasseHash: string,
): Promise<void> {
  const prisma = getPrisma();

  await prisma.$transaction([
    prisma.utilisateur.update({
      where: { id: utilisateurId },
      data: { motDePasseHash },
    }),
    prisma.session.deleteMany({ where: { utilisateurId } }),
    prisma.twoFactorChallenge.deleteMany({ where: { utilisateurId } }),
  ]);
}

/** Annule les jetons encore valides du compte puis en crée un nouveau. */
export async function createResetToken(data: {
  utilisateurId: number;
  tokenHash: string;
  expiresAt: Date;
  now: Date;
}): Promise<void> {
  const prisma = getPrisma();

  await prisma.$transaction([
    prisma.passwordResetToken.updateMany({
      where: { utilisateurId: data.utilisateurId, usedAt: null },
      data: { usedAt: data.now },
    }),
    prisma.passwordResetToken.create({
      data: {
        utilisateurId: data.utilisateurId,
        tokenHash: data.tokenHash,
        expiresAt: data.expiresAt,
      },
    }),
  ]);
}

export function findResetToken(
  tokenHash: string,
): Promise<ResetTokenRow | null> {
  return getPrisma().passwordResetToken.findUnique({
    where: { tokenHash },
    select: { id: true, utilisateurId: true, expiresAt: true, usedAt: true },
  });
}

/**
 * Consomme le jeton une seule fois (même en cas de requêtes simultanées), puis
 * remplace le mot de passe et supprime toutes les sessions, en une transaction.
 */
export async function consumeResetToken(data: {
  tokenId: number;
  utilisateurId: number;
  motDePasseHash: string;
  now: Date;
}): Promise<boolean> {
  return runTransaction(async (tx) => {
    const { count } = await tx.passwordResetToken.updateMany({
      where: { id: data.tokenId, usedAt: null, expiresAt: { gt: data.now } },
      data: { usedAt: data.now },
    });

    if (count !== 1) {
      return false;
    }

    await tx.utilisateur.update({
      where: { id: data.utilisateurId },
      data: { motDePasseHash: data.motDePasseHash },
    });
    await tx.session.deleteMany({
      where: { utilisateurId: data.utilisateurId },
    });
    await tx.twoFactorChallenge.deleteMany({
      where: { utilisateurId: data.utilisateurId },
    });

    return true;
  });
}

/* ---------- Profil et préférences (lot 2) ---------- */

export type PreferenceRow = {
  langue: "fr";
  notificationsNouvellesDocuments: boolean;
  notificationsReponses: boolean;
};

export type PreferencePatch = Partial<PreferenceRow>;

const preferenceSelect = {
  langue: true,
  notificationsNouvellesDocuments: true,
  notificationsReponses: true,
} as const;

export function findPreferences(
  utilisateurId: number,
): Promise<PreferenceRow | null> {
  return getPrisma().preferenceUtilisateur.findUnique({
    where: { utilisateurId },
    select: preferenceSelect,
  });
}

/** Crée la ligne au premier enregistrement, sinon fusionne les champs fournis. */
export function upsertPreferences(
  utilisateurId: number,
  patch: PreferencePatch,
  now: Date,
): Promise<PreferenceRow> {
  return getPrisma().preferenceUtilisateur.upsert({
    where: { utilisateurId },
    create: { utilisateurId, ...patch, dateMiseAJour: now },
    update: { ...patch, dateMiseAJour: now },
    select: preferenceSelect,
  });
}

/** Remplace la clé de stockage de l'avatar (ou l'efface avec `null`). */
export function setAvatarKey(
  id: number,
  avatarUrl: string | null,
): Promise<UserRow> {
  return getPrisma().utilisateur.update({
    where: { id },
    data: { avatarUrl },
  });
}

export type AccountDeletion = {
  utilisateurId: number;
  /** Vérifie qu'un autre administrateur actif existe avant de supprimer. */
  isAdmin: boolean;
  email: string;
  nom: string;
  motDePasseHash: string;
  now: Date;
};

/**
 * Suppression logique et anonymisation du compte, en une transaction.
 * Renvoie `false` (rien n'est modifié) si c'est le dernier administrateur actif.
 */
export async function deleteAccount(data: AccountDeletion): Promise<boolean> {
  return runTransaction(async (tx) => {
    if (data.isAdmin) {
      // Verrouille les administrateurs actifs : deux suppressions simultanées
      // ne peuvent pas laisser la plateforme sans administrateur.
      const admins = await tx.$queryRaw<{ id: number }[]>`
        SELECT id FROM "UTILISATEUR"
        WHERE role = 'admin' AND statut = 'actif'
        FOR UPDATE`;

      if (!admins.some((admin) => admin.id !== data.utilisateurId)) {
        return false;
      }
    }

    const documents = await tx.document.findMany({
      where: { uploaderId: data.utilisateurId, dateSuppression: null },
      select: { id: true },
    });

    if (documents.length > 0) {
      await tx.document.updateMany({
        where: { id: { in: documents.map((doc) => doc.id) } },
        data: { dateSuppression: data.now, supprimeParId: data.utilisateurId },
      });
      await tx.journalAudit.createMany({
        data: documents.map((doc) => ({
          utilisateurId: data.utilisateurId,
          action: "document_supprime",
          cibleType: "document",
          cibleId: doc.id,
          details: "Suppression du compte de l'auteur",
          dateAction: data.now,
        })),
      });
    }

    await tx.utilisateur.update({
      where: { id: data.utilisateurId },
      data: {
        statut: "supprime",
        nom: data.nom,
        email: data.email,
        motDePasseHash: data.motDePasseHash,
        avatarUrl: null,
        faculteId: null,
        filiereId: null,
        niveauId: null,
        emailVerifie: false,
      },
    });
    await tx.session.deleteMany({
      where: { utilisateurId: data.utilisateurId },
    });
    await tx.passwordResetToken.deleteMany({
      where: { utilisateurId: data.utilisateurId },
    });
    await tx.twoFactorChallenge.deleteMany({
      where: { utilisateurId: data.utilisateurId },
    });
    await tx.twoFactorAccount.deleteMany({
      where: { utilisateurId: data.utilisateurId },
    });

    return true;
  });
}
