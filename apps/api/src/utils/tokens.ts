import { createHash, createHmac, randomBytes } from "node:crypto";

/** Jeton opaque de 256 bits, sûr dans une URL et un cookie. */
export function generateToken(): string {
  return randomBytes(32).toString("base64url");
}

/** Empreinte SHA-256 (hex) stockée en base à la place du jeton. */
export function hashToken(token: string): string {
  return createHash("sha256").update(token).digest("hex");
}

/**
 * Empreinte HMAC d'une adresse IP : l'adresse brute n'est jamais stockée, et
 * l'espace IPv4 ne peut pas être énuméré sans la clé.
 */
export function hashIp(ip: string | undefined, secret: string): string | null {
  if (!ip || !secret) {
    return null;
  }

  return createHmac("sha256", secret).update(ip).digest("hex");
}
