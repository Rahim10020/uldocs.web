/**
 * URLs temporaires signées (HMAC-SHA256) pour les fichiers privés servis par
 * l'API, comme les preuves des demandes de retrait : l'URL ne révèle rien et
 * cesse de fonctionner après son expiration ou si elle est modifiée.
 */
import { createHmac, timingSafeEqual } from "node:crypto";

function signature(path: string, expires: number, secret: string): string {
  return createHmac("sha256", secret)
    .update(`${path}\n${expires}`)
    .digest("base64url");
}

/** Paramètres `expires` (secondes Unix) et `signature` pour `path`. */
export function signPath(
  path: string,
  expiresAt: Date,
  secret: string,
): { expires: string; signature: string } {
  const expires = Math.floor(expiresAt.getTime() / 1000);
  return {
    expires: String(expires),
    signature: signature(path, expires, secret),
  };
}

/** Vrai si la signature correspond au chemin et n'a pas expiré. */
export function verifySignedPath(
  path: string,
  expires: unknown,
  given: unknown,
  secret: string,
  now = new Date(),
): boolean {
  if (typeof expires !== "string" || typeof given !== "string" || !secret) {
    return false;
  }

  if (!/^\d{1,12}$/.test(expires)) {
    return false;
  }

  const expiresAt = Number(expires);

  if (expiresAt * 1000 <= now.getTime()) {
    return false;
  }

  const expected = Buffer.from(signature(path, expiresAt, secret));
  const received = Buffer.from(given);

  return (
    expected.length === received.length && timingSafeEqual(expected, received)
  );
}
