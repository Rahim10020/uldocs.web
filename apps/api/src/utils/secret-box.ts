/**
 * Chiffrement authentifié (AES-256-GCM) des secrets stockés en base, comme le
 * secret TOTP de la 2FA. Format : `v1:<iv>:<tag>:<chiffré>` en base64url.
 */
import { createCipheriv, createDecipheriv, randomBytes } from "node:crypto";

const VERSION = "v1";
const IV_BYTES = 12;
export const SECRET_KEY_BYTES = 32;

/** Décode une clé de 32 octets fournie en base64 (ou base64url). */
export function parseSecretKey(raw: string): Buffer | null {
  const key = Buffer.from(raw.trim(), "base64");
  return key.length === SECRET_KEY_BYTES ? key : null;
}

export function encryptSecret(plain: string, key: Buffer): string {
  const iv = randomBytes(IV_BYTES);
  const cipher = createCipheriv("aes-256-gcm", key, iv);
  const encrypted = Buffer.concat([
    cipher.update(plain, "utf8"),
    cipher.final(),
  ]);

  return [
    VERSION,
    iv.toString("base64url"),
    cipher.getAuthTag().toString("base64url"),
    encrypted.toString("base64url"),
  ].join(":");
}

/** Déchiffre ; lève une erreur si la clé est fausse ou le contenu altéré. */
export function decryptSecret(blob: string, key: Buffer): string {
  const [version, iv, tag, encrypted] = blob.split(":");

  if (version !== VERSION || !iv || !tag || encrypted === undefined) {
    throw new Error("Secret chiffré illisible.");
  }

  const decipher = createDecipheriv(
    "aes-256-gcm",
    key,
    Buffer.from(iv, "base64url"),
  );
  decipher.setAuthTag(Buffer.from(tag, "base64url"));

  return Buffer.concat([
    decipher.update(Buffer.from(encrypted, "base64url")),
    decipher.final(),
  ]).toString("utf8");
}
