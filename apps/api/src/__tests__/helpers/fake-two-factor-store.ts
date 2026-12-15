/**
 * Implémentation en mémoire de `services/two-factor-store.ts`, chargée pour
 * tous les tests (`setup.ts`). Elle reproduit les garanties du vrai stockage :
 * activation conditionnelle, codes et vérifications à usage unique.
 * Les comptes viennent de `fake-auth-store.ts`.
 */
import type {
  ChallengeRow,
  TwoFactorRow,
} from "../../services/two-factor-store.js";
import { getUser } from "./fake-auth-store.js";

type ChallengeRecord = {
  id: number;
  utilisateurId: number;
  tokenHash: string;
  expiresAt: Date;
  tentatives: number;
};

const state = {
  accounts: new Map<number, TwoFactorRow>(),
  challenges: new Map<number, ChallengeRecord>(),
  nextId: 1,
};

export function resetFakeTwoFactor(): void {
  state.accounts.clear();
  state.challenges.clear();
  state.nextId = 1;
}

export function getAccount(utilisateurId: number): TwoFactorRow | undefined {
  return state.accounts.get(utilisateurId);
}

export function listChallenges(): ChallengeRecord[] {
  return [...state.challenges.values()];
}

export function expireChallenges(): void {
  for (const challenge of state.challenges.values()) {
    challenge.expiresAt = new Date(0);
  }
}

export function expireSetup(utilisateurId: number): void {
  const account = state.accounts.get(utilisateurId);

  if (account) {
    account.setupExpiresAt = new Date(0);
  }
}

export async function findTwoFactor(
  utilisateurId: number,
): Promise<TwoFactorRow | null> {
  const account = state.accounts.get(utilisateurId);
  return account
    ? { ...account, recoveryCodeHashes: [...account.recoveryCodeHashes] }
    : null;
}

export async function saveSetup(data: {
  utilisateurId: number;
  secretChiffre: string;
  setupIdHash: string;
  setupExpiresAt: Date;
  now: Date;
}): Promise<boolean> {
  if (state.accounts.get(data.utilisateurId)?.enabled) {
    return false;
  }

  state.accounts.set(data.utilisateurId, {
    utilisateurId: data.utilisateurId,
    secretChiffre: data.secretChiffre,
    enabled: false,
    recoveryCodeHashes: [],
    setupIdHash: data.setupIdHash,
    setupExpiresAt: data.setupExpiresAt,
    dernierPasTotp: null,
  });

  return true;
}

export async function clearSetup(utilisateurId: number): Promise<void> {
  if (state.accounts.get(utilisateurId)?.enabled === false) {
    state.accounts.delete(utilisateurId);
  }
}

export async function activate(data: {
  utilisateurId: number;
  setupIdHash: string;
  recoveryCodeHashes: string[];
  step: number;
  now: Date;
}): Promise<boolean> {
  const account = state.accounts.get(data.utilisateurId);

  if (
    !account ||
    account.enabled ||
    account.setupIdHash !== data.setupIdHash ||
    !account.setupExpiresAt ||
    account.setupExpiresAt <= data.now
  ) {
    return false;
  }

  Object.assign(account, {
    enabled: true,
    recoveryCodeHashes: [...data.recoveryCodeHashes],
    dernierPasTotp: data.step,
    setupIdHash: null,
    setupExpiresAt: null,
  });

  return true;
}

export async function recordTotpStep(
  utilisateurId: number,
  step: number,
): Promise<boolean> {
  const account = state.accounts.get(utilisateurId);

  if (
    !account?.enabled ||
    (account.dernierPasTotp !== null && account.dernierPasTotp >= step)
  ) {
    return false;
  }

  account.dernierPasTotp = step;
  return true;
}

export async function consumeRecoveryCode(
  utilisateurId: number,
  codeHash: string,
): Promise<boolean> {
  const account = state.accounts.get(utilisateurId);
  const index = account?.recoveryCodeHashes.indexOf(codeHash) ?? -1;

  if (!account?.enabled || index === -1) {
    return false;
  }

  account.recoveryCodeHashes.splice(index, 1);
  return true;
}

export async function disable(utilisateurId: number): Promise<boolean> {
  for (const [id, challenge] of state.challenges) {
    if (challenge.utilisateurId === utilisateurId) {
      state.challenges.delete(id);
    }
  }

  if (!state.accounts.get(utilisateurId)?.enabled) {
    return false;
  }

  state.accounts.delete(utilisateurId);
  return true;
}

export async function createChallenge(data: {
  utilisateurId: number;
  tokenHash: string;
  expiresAt: Date;
  now: Date;
}): Promise<void> {
  const id = state.nextId++;
  state.challenges.set(id, {
    id,
    utilisateurId: data.utilisateurId,
    tokenHash: data.tokenHash,
    expiresAt: data.expiresAt,
    tentatives: 0,
  });
}

export async function findChallenge(
  tokenHash: string,
): Promise<ChallengeRow | null> {
  for (const challenge of state.challenges.values()) {
    const user = getUser(challenge.utilisateurId);

    if (challenge.tokenHash === tokenHash && user) {
      return {
        id: challenge.id,
        expiresAt: challenge.expiresAt,
        tentatives: challenge.tentatives,
        utilisateur: { ...user },
      };
    }
  }

  return null;
}

export async function recordFailedAttempt(
  id: number,
  maxAttempts: number,
): Promise<boolean> {
  const challenge = state.challenges.get(id);

  if (challenge && challenge.tentatives < maxAttempts - 1) {
    challenge.tentatives += 1;
    return true;
  }

  state.challenges.delete(id);
  return false;
}

export async function consumeChallenge(id: number): Promise<boolean> {
  return state.challenges.delete(id);
}
