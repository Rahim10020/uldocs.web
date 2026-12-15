import type {
  AdminTwoFactorDisablePayload,
  AdminTwoFactorSetup,
  AdminTwoFactorStatus,
  AdminTwoFactorVerifyPayload,
  AdminTwoFactorVerifyResponse,
} from "shared";
import { ApiError } from "../api/errors";

const STATUS_STORAGE_KEY = "uldocs-mock-admin-2fa-enabled";
const RECOVERY_STORAGE_KEY = "uldocs-mock-admin-2fa-recovery";
const MAX_CHALLENGE_ATTEMPTS = 5;
const DEMO_MANUAL_KEY = "JBSW Y3DP EHPK 3PXP";
const DEMO_RECOVERY_CODES = [
  "ABCD-EFGH-1234",
  "IJKL-MNOP-5678",
  "QRST-UVWX-9012",
  "CDEF-GHIJ-3456",
  "KLMN-PQRS-7890",
];

const pendingSetups = new Map<number, AdminTwoFactorSetup>();
/** Connexion en attente du second facteur (mot de passe déjà vérifié). */
let pendingLogin: { userId: number; attempts: number } | null = null;

function readEnabledAdminIds(): number[] {
  try {
    return JSON.parse(
      window.localStorage.getItem(STATUS_STORAGE_KEY) ?? "[]",
    ) as number[];
  } catch {
    return [];
  }
}

function writeEnabledAdminIds(ids: number[]): void {
  window.localStorage.setItem(STATUS_STORAGE_KEY, JSON.stringify(ids));
}

function readRecoveryCodes(): Record<string, string[]> {
  try {
    return JSON.parse(
      window.localStorage.getItem(RECOVERY_STORAGE_KEY) ?? "{}",
    ) as Record<string, string[]>;
  } catch {
    return {};
  }
}

function writeRecoveryCodes(adminId: number, codes: string[] | null): void {
  const all = readRecoveryCodes();
  if (codes) {
    all[adminId] = codes;
  } else {
    delete all[adminId];
  }
  window.localStorage.setItem(RECOVERY_STORAGE_KEY, JSON.stringify(all));
}

function isEnabled(adminId: number): boolean {
  return readEnabledAdminIds().includes(adminId);
}

export function getMockTwoFactorStatus(adminId: number): AdminTwoFactorStatus {
  const enabled = isEnabled(adminId);
  return {
    enabled,
    recoveryCodesRemaining: enabled
      ? (readRecoveryCodes()[adminId]?.length ?? DEMO_RECOVERY_CODES.length)
      : 0,
  };
}

export function createMockTwoFactorSetup(adminId: number): AdminTwoFactorSetup {
  if (getMockTwoFactorStatus(adminId).enabled) {
    throw new ApiError("La 2FA est déjà activée.", 409, "CONFLICT");
  }

  const setup: AdminTwoFactorSetup = {
    setupId: `demo-setup-${adminId}`,
    manualKey: DEMO_MANUAL_KEY,
    qrCodeImageUrl: "/mock-2fa-qr.png",
  };
  pendingSetups.set(adminId, setup);

  return setup;
}

export function cancelMockTwoFactorSetup(adminId: number): void {
  pendingSetups.delete(adminId);
}

export function verifyMockTwoFactorSetup(
  adminId: number,
  payload: AdminTwoFactorVerifyPayload,
): AdminTwoFactorVerifyResponse {
  const setup = pendingSetups.get(adminId);

  if (!setup || setup.setupId !== payload.setupId) {
    throw new ApiError(
      "Cette configuration a expiré. Recommence l’activation.",
      409,
      "CONFLICT",
    );
  }

  // Mock de démonstration seulement : toute suite de six chiffres est acceptée.
  if (!/^\d{6}$/.test(payload.code)) {
    throw new ApiError(
      "Saisis le code à six chiffres de ton application.",
      400,
      "VALIDATION_ERROR",
    );
  }

  writeEnabledAdminIds([...new Set([...readEnabledAdminIds(), adminId])]);
  writeRecoveryCodes(adminId, [...DEMO_RECOVERY_CODES]);
  pendingSetups.delete(adminId);

  return {
    enabled: true,
    recoveryCodes: [...DEMO_RECOVERY_CODES],
  };
}

/**
 * Mock de démonstration : accepte toute suite de six chiffres, ou un code de
 * secours de démo encore inutilisé (casse, espaces et tirets ignorés).
 */
function acceptSecondFactor(adminId: number, code: string): boolean {
  const trimmed = code.trim();
  if (/^\d{6}$/.test(trimmed)) return true;

  const canonical = trimmed.replace(/[\s-]/g, "").toUpperCase();
  const remaining = readRecoveryCodes()[adminId] ?? [...DEMO_RECOVERY_CODES];
  const index = remaining.findIndex(
    (item) => item.replaceAll("-", "") === canonical,
  );
  if (index === -1) return false;

  remaining.splice(index, 1);
  writeRecoveryCodes(adminId, remaining);
  return true;
}

/** `true` si le compte doit fournir un second facteur après son mot de passe. */
export function startMockTwoFactorLogin(userId: number): boolean {
  if (!isEnabled(userId)) return false;
  pendingLogin = { userId, attempts: 0 };
  return true;
}

/** Vérifie le code de la connexion en attente et renvoie le compte à connecter. */
export function completeMockTwoFactorLogin(code: string): number {
  const expired = new ApiError(
    "Ta vérification a expiré. Reconnecte-toi avec ton mot de passe.",
    401,
    "UNAUTHORIZED",
  );
  if (!pendingLogin) throw expired;

  const { userId } = pendingLogin;
  if (acceptSecondFactor(userId, code)) {
    pendingLogin = null;
    return userId;
  }

  pendingLogin.attempts += 1;
  if (pendingLogin.attempts >= MAX_CHALLENGE_ATTEMPTS) {
    pendingLogin = null;
    throw new ApiError(
      "Trop de codes invalides. Reconnecte-toi avec ton mot de passe.",
      401,
      "UNAUTHORIZED",
    );
  }
  throw new ApiError("Code invalide ou expiré.", 400, "VALIDATION_ERROR");
}

export function disableMockTwoFactor(
  adminId: number,
  payload: AdminTwoFactorDisablePayload,
  passwordMatches: boolean,
): void {
  if (!isEnabled(adminId)) {
    throw new ApiError(
      "La double authentification n’est pas activée.",
      409,
      "CONFLICT",
    );
  }
  if (!passwordMatches) {
    throw new ApiError(
      "Le mot de passe est incorrect.",
      400,
      "VALIDATION_ERROR",
    );
  }
  if (!acceptSecondFactor(adminId, payload.code)) {
    throw new ApiError("Code invalide ou expiré.", 400, "VALIDATION_ERROR");
  }

  writeEnabledAdminIds(readEnabledAdminIds().filter((id) => id !== adminId));
  writeRecoveryCodes(adminId, null);
}

export function resetMockTwoFactorLogin(): void {
  pendingLogin = null;
}

/** Retire la 2FA d'un compte (réinitialisation par un autre admin). */
export function resetMockTwoFactor(adminId: number): boolean {
  if (!isEnabled(adminId)) return false;
  writeEnabledAdminIds(readEnabledAdminIds().filter((id) => id !== adminId));
  writeRecoveryCodes(adminId, null);
  if (pendingLogin?.userId === adminId) pendingLogin = null;
  return true;
}

export function isMockTwoFactorEnabled(adminId: number): boolean {
  return isEnabled(adminId);
}
