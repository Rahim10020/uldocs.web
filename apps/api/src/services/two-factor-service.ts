/**
 * Règles de la 2FA administrateur (contrat : « Authentification à deux
 * facteurs »). L'activation et la désactivation sont réservées aux
 * administrateurs (contrôlé par la route) ; la vérification à la connexion
 * s'applique à tout compte dont la 2FA est active.
 */
import QRCode from "qrcode";
import type {
  AdminTwoFactorSetup,
  AdminTwoFactorStatus,
  AdminTwoFactorVerifyResponse,
} from "shared";
import { twoFactorEncryptionKey } from "../config/env.js";
import { conflict, validationError } from "../utils/http-error.js";
import { verifyPassword } from "../utils/password.js";
import {
  generateRecoveryCodes,
  hashRecoveryCode,
  normalizeRecoveryCode,
} from "../utils/recovery-codes.js";
import {
  decryptSecret,
  encryptSecret,
  parseSecretKey,
} from "../utils/secret-box.js";
import { generateToken, hashToken } from "../utils/tokens.js";
import {
  formatManualKey,
  generateTotpSecret,
  matchTotp,
  otpauthUri,
} from "../utils/totp.js";
import type { UserRow } from "./auth-store.js";
import * as store from "./two-factor-store.js";

const SETUP_TTL_MS = 10 * 60 * 1000;
const ISSUER = "UL Docs";
const INVALID_CODE = "Code invalide ou expiré.";
const SETUP_EXPIRED = "Cette configuration a expiré. Recommence l’activation.";

function encryptionKey(): Buffer {
  const key = parseSecretKey(twoFactorEncryptionKey);

  if (!key) {
    // Erreur de configuration du serveur : 500, détail seulement dans les logs.
    throw new Error(
      "TWO_FACTOR_ENCRYPTION_KEY manquante ou invalide (32 octets en base64).",
    );
  }

  return key;
}

export async function getStatus(
  utilisateurId: number,
): Promise<AdminTwoFactorStatus> {
  const row = await store.findTwoFactor(utilisateurId);

  return row?.enabled
    ? { enabled: true, recoveryCodesRemaining: row.recoveryCodeHashes.length }
    : { enabled: false, recoveryCodesRemaining: 0 };
}

/** La 2FA du compte est-elle active (vérification exigée à la connexion) ? */
export async function isEnabled(utilisateurId: number): Promise<boolean> {
  return (await store.findTwoFactor(utilisateurId))?.enabled === true;
}

export async function startSetup(
  user: UserRow,
  now = new Date(),
): Promise<AdminTwoFactorSetup> {
  const key = encryptionKey();
  const secret = generateTotpSecret();
  const setupId = generateToken();
  const saved = await store.saveSetup({
    utilisateurId: user.id,
    secretChiffre: encryptSecret(secret, key),
    setupIdHash: hashToken(setupId),
    setupExpiresAt: new Date(now.getTime() + SETUP_TTL_MS),
    now,
  });

  if (!saved) {
    throw conflict("La double authentification est déjà activée.");
  }

  const uri = otpauthUri({ issuer: ISSUER, account: user.email, secret });

  return {
    setupId,
    manualKey: formatManualKey(secret),
    qrCodeImageUrl: await QRCode.toDataURL(uri, {
      errorCorrectionLevel: "M",
      margin: 1,
      width: 240,
    }),
  };
}

export async function cancelSetup(utilisateurId: number): Promise<void> {
  await store.clearSetup(utilisateurId);
}

export async function verifySetup(
  user: UserRow,
  input: { setupId: string; code: string },
  now = new Date(),
): Promise<AdminTwoFactorVerifyResponse> {
  const row = await store.findTwoFactor(user.id);

  if (row?.enabled) {
    throw conflict("La double authentification est déjà activée.");
  }

  const setupIdHash = hashToken(input.setupId);

  if (
    !row ||
    row.setupIdHash !== setupIdHash ||
    !row.setupExpiresAt ||
    row.setupExpiresAt <= now
  ) {
    throw conflict(SETUP_EXPIRED);
  }

  const secret = decryptSecret(row.secretChiffre, encryptionKey());
  const step = matchTotp(secret, input.code, now, null);

  if (step === null) {
    throw validationError(INVALID_CODE);
  }

  const recoveryCodes = generateRecoveryCodes();
  const activated = await store.activate({
    utilisateurId: user.id,
    setupIdHash,
    recoveryCodeHashes: recoveryCodes.map(hashRecoveryCode),
    step,
    now,
  });

  if (!activated) {
    throw conflict(SETUP_EXPIRED);
  }

  return { enabled: true, recoveryCodes };
}

/**
 * Vérifie un second facteur (TOTP ou code de secours) et le consomme :
 * `true` si le code est bon et n'avait pas encore servi.
 */
export async function checkSecondFactor(
  utilisateurId: number,
  code: string,
  now = new Date(),
): Promise<boolean> {
  const row = await store.findTwoFactor(utilisateurId);

  if (!row?.enabled) {
    return false;
  }

  const trimmed = code.trim();

  if (/^\d{6}$/.test(trimmed)) {
    const secret = decryptSecret(row.secretChiffre, encryptionKey());
    const step = matchTotp(secret, trimmed, now, row.dernierPasTotp);

    return step !== null && (await store.recordTotpStep(utilisateurId, step));
  }

  const recovery = normalizeRecoveryCode(trimmed);

  return (
    recovery !== null &&
    (await store.consumeRecoveryCode(utilisateurId, hashRecoveryCode(recovery)))
  );
}

export async function disable(
  user: UserRow,
  input: { motDePasse: string; code: string },
  now = new Date(),
): Promise<void> {
  if (!(await isEnabled(user.id))) {
    throw conflict("La double authentification n’est pas activée.");
  }

  if (!(await verifyPassword(input.motDePasse, user.motDePasseHash))) {
    throw validationError("Le mot de passe est incorrect.");
  }

  if (!(await checkSecondFactor(user.id, input.code, now))) {
    throw validationError(INVALID_CODE);
  }

  if (!(await store.disable(user.id))) {
    throw conflict("La double authentification n’est pas activée.");
  }
}
