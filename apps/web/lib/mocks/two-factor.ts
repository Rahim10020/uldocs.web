import type {
  AdminTwoFactorSetup,
  AdminTwoFactorStatus,
  AdminTwoFactorVerifyPayload,
  AdminTwoFactorVerifyResponse,
} from "shared";
import { ApiError } from "../api/errors";

const STATUS_STORAGE_KEY = "uldocs-mock-admin-2fa-enabled";
const DEMO_MANUAL_KEY = "JBSW Y3DP EHPK 3PXP";
const DEMO_RECOVERY_CODES = [
  "ABCD-EFGH-1234",
  "IJKL-MNOP-5678",
  "QRST-UVWX-9012",
  "CDEF-GHIJ-3456",
  "KLMN-PQRS-7890",
];

const pendingSetups = new Map<number, AdminTwoFactorSetup>();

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

export function getMockTwoFactorStatus(adminId: number): AdminTwoFactorStatus {
  return { enabled: readEnabledAdminIds().includes(adminId) };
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
  pendingSetups.delete(adminId);

  return {
    enabled: true,
    recoveryCodes: [...DEMO_RECOVERY_CODES],
  };
}
