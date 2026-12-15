/**
 * Accès aux données de la 2FA administrateur : configuration
 * (`TWO_FACTOR_ACCOUNT`) et vérifications en cours à la connexion
 * (`TWO_FACTOR_CHALLENGE`). Les tests le remplacent par
 * `__tests__/helpers/fake-two-factor-store.ts`.
 */
import { getPrisma } from "../lib/prisma.js";
import type { UserRow } from "./auth-store.js";

export type TwoFactorRow = {
  utilisateurId: number;
  secretChiffre: string;
  enabled: boolean;
  recoveryCodeHashes: string[];
  setupIdHash: string | null;
  setupExpiresAt: Date | null;
  dernierPasTotp: number | null;
};

export type ChallengeRow = {
  id: number;
  expiresAt: Date;
  tentatives: number;
  utilisateur: UserRow;
};

function hashesOf(value: unknown): string[] {
  return Array.isArray(value)
    ? value.filter((entry): entry is string => typeof entry === "string")
    : [];
}

export async function findTwoFactor(
  utilisateurId: number,
): Promise<TwoFactorRow | null> {
  const row = await getPrisma().twoFactorAccount.findUnique({
    where: { utilisateurId },
    select: {
      utilisateurId: true,
      secretChiffre: true,
      enabled: true,
      recoveryCodeHashes: true,
      setupIdHash: true,
      setupExpiresAt: true,
      dernierPasTotp: true,
    },
  });

  return row
    ? { ...row, recoveryCodeHashes: hashesOf(row.recoveryCodeHashes) }
    : null;
}

/**
 * Enregistre (ou remplace) la configuration provisoire. Renvoie `false` sans
 * rien modifier si la 2FA est déjà active.
 */
export async function saveSetup(data: {
  utilisateurId: number;
  secretChiffre: string;
  setupIdHash: string;
  setupExpiresAt: Date;
  now: Date;
}): Promise<boolean> {
  const prisma = getPrisma();
  const fields = {
    secretChiffre: data.secretChiffre,
    setupIdHash: data.setupIdHash,
    setupExpiresAt: data.setupExpiresAt,
    recoveryCodeHashes: [],
    dernierPasTotp: null,
    dateMiseAJour: data.now,
  };
  const { count } = await prisma.twoFactorAccount.updateMany({
    where: { utilisateurId: data.utilisateurId, enabled: false },
    data: fields,
  });

  if (count === 1) {
    return true;
  }

  const created = await prisma.twoFactorAccount.createMany({
    data: [{ utilisateurId: data.utilisateurId, enabled: false, ...fields }],
    skipDuplicates: true,
  });

  // 0 : une ligne existe déjà, donc la 2FA est active.
  return created.count === 1;
}

/** Supprime la configuration provisoire ; une 2FA active n'est pas touchée. */
export async function clearSetup(utilisateurId: number): Promise<void> {
  await getPrisma().twoFactorAccount.deleteMany({
    where: { utilisateurId, enabled: false },
  });
}

/**
 * Active la 2FA si la configuration provisoire est toujours celle attendue et
 * valide. Renvoie `false` sinon (expirée, remplacée, déjà activée).
 */
export async function activate(data: {
  utilisateurId: number;
  setupIdHash: string;
  recoveryCodeHashes: string[];
  step: number;
  now: Date;
}): Promise<boolean> {
  const { count } = await getPrisma().twoFactorAccount.updateMany({
    where: {
      utilisateurId: data.utilisateurId,
      enabled: false,
      setupIdHash: data.setupIdHash,
      setupExpiresAt: { gt: data.now },
    },
    data: {
      enabled: true,
      recoveryCodeHashes: data.recoveryCodeHashes,
      dernierPasTotp: data.step,
      setupIdHash: null,
      setupExpiresAt: null,
      dateActivation: data.now,
      dateMiseAJour: data.now,
    },
  });

  return count === 1;
}

/**
 * Retient la période TOTP acceptée, une seule fois : `false` si une période
 * égale ou postérieure a déjà servi (code rejoué, requêtes simultanées).
 */
export async function recordTotpStep(
  utilisateurId: number,
  step: number,
): Promise<boolean> {
  const { count } = await getPrisma().twoFactorAccount.updateMany({
    where: {
      utilisateurId,
      enabled: true,
      OR: [{ dernierPasTotp: null }, { dernierPasTotp: { lt: step } }],
    },
    data: { dernierPasTotp: step },
  });

  return count === 1;
}

/** Retire l'empreinte d'un code de secours, une seule fois. */
export async function consumeRecoveryCode(
  utilisateurId: number,
  codeHash: string,
): Promise<boolean> {
  const count = await getPrisma().$executeRaw`
    UPDATE "TWO_FACTOR_ACCOUNT"
    SET recovery_code_hashes = recovery_code_hashes - ${codeHash}::text,
        date_mise_a_jour = now()
    WHERE utilisateur_id = ${utilisateurId}
      AND enabled = true
      AND recovery_code_hashes ? ${codeHash}::text`;

  return count === 1;
}

/** Désactive la 2FA (supprime la configuration et les vérifications). */
export async function disable(utilisateurId: number): Promise<boolean> {
  const prisma = getPrisma();
  const [, removed] = await prisma.$transaction([
    prisma.twoFactorChallenge.deleteMany({ where: { utilisateurId } }),
    prisma.twoFactorAccount.deleteMany({
      where: { utilisateurId, enabled: true },
    }),
  ]);

  return removed.count === 1;
}

/* ---------- Vérifications en cours à la connexion ---------- */

/** Crée une vérification et purge les vérifications expirées du compte. */
export async function createChallenge(data: {
  utilisateurId: number;
  tokenHash: string;
  expiresAt: Date;
  now: Date;
}): Promise<void> {
  const prisma = getPrisma();

  await prisma.$transaction([
    prisma.twoFactorChallenge.deleteMany({
      where: {
        utilisateurId: data.utilisateurId,
        expiresAt: { lte: data.now },
      },
    }),
    prisma.twoFactorChallenge.create({
      data: {
        utilisateurId: data.utilisateurId,
        tokenHash: data.tokenHash,
        expiresAt: data.expiresAt,
      },
    }),
  ]);
}

export function findChallenge(tokenHash: string): Promise<ChallengeRow | null> {
  return getPrisma().twoFactorChallenge.findUnique({
    where: { tokenHash },
    select: { id: true, expiresAt: true, tentatives: true, utilisateur: true },
  });
}

/**
 * Compte un code faux. Au-delà de `maxAttempts`, la vérification est
 * supprimée. Renvoie `true` si elle reste utilisable.
 */
export async function recordFailedAttempt(
  id: number,
  maxAttempts: number,
): Promise<boolean> {
  const prisma = getPrisma();
  const { count } = await prisma.twoFactorChallenge.updateMany({
    where: { id, tentatives: { lt: maxAttempts - 1 } },
    data: { tentatives: { increment: 1 } },
  });

  if (count === 1) {
    return true;
  }

  await prisma.twoFactorChallenge.deleteMany({ where: { id } });
  return false;
}

/** Consomme la vérification, une seule fois (`false` si déjà consommée). */
export async function consumeChallenge(id: number): Promise<boolean> {
  const { count } = await getPrisma().twoFactorChallenge.deleteMany({
    where: { id },
  });

  return count === 1;
}
