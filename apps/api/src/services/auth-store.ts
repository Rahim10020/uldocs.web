/**
 * Accès aux données de l'authentification (utilisateurs, sessions, jetons de
 * réinitialisation). Seul ce module parle à Prisma pour l'auth ; les tests de
 * routes le remplacent par `__tests__/helpers/fake-auth-store.ts`.
 */
import type { Utilisateur } from "../generated/prisma/client.js";
import { Prisma } from "../generated/prisma/client.js";
import { getPrisma } from "../lib/prisma.js";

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
  return getPrisma().$transaction(async (tx) => {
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

    return true;
  });
}
