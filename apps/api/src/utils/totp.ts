/**
 * Codes à usage unique basés sur le temps (TOTP, RFC 6238 ; HOTP, RFC 4226),
 * compatibles avec Google Authenticator, Authy, etc. : HMAC-SHA1, six
 * chiffres, période de 30 secondes.
 */
import { createHmac, randomBytes, timingSafeEqual } from "node:crypto";

export const TOTP_PERIOD_SECONDS = 30;
export const TOTP_DIGITS = 6;
/** Périodes tolérées avant et après l'heure du serveur (décalage d'horloge). */
const TOTP_WINDOW = 1;
const SECRET_BYTES = 20;

const BASE32_ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567";

/** Base32 RFC 4648, sans remplissage (format attendu par les applications). */
export function base32Encode(bytes: Uint8Array): string {
  let bits = 0;
  let value = 0;
  let output = "";

  for (const byte of bytes) {
    value = (value << 8) | byte;
    bits += 8;

    while (bits >= 5) {
      output += BASE32_ALPHABET[(value >>> (bits - 5)) & 31];
      bits -= 5;
    }
  }

  if (bits > 0) {
    output += BASE32_ALPHABET[(value << (5 - bits)) & 31];
  }

  return output;
}

export function base32Decode(input: string): Buffer {
  const clean = input.replace(/[\s=-]/g, "").toUpperCase();
  const bytes: number[] = [];
  let bits = 0;
  let value = 0;

  for (const char of clean) {
    const index = BASE32_ALPHABET.indexOf(char);

    if (index === -1) {
      throw new Error("Clé base32 invalide.");
    }

    value = (value << 5) | index;
    bits += 5;

    if (bits >= 8) {
      bytes.push((value >>> (bits - 8)) & 255);
      bits -= 8;
    }
  }

  return Buffer.from(bytes);
}

/** Nouveau secret aléatoire (160 bits), encodé en base32. */
export function generateTotpSecret(): string {
  return base32Encode(randomBytes(SECRET_BYTES));
}

/** Clé lisible pour la saisie manuelle : groupes de quatre caractères. */
export function formatManualKey(secret: string): string {
  return secret.match(/.{1,4}/g)?.join(" ") ?? secret;
}

/** Numéro de période TOTP pour un instant donné. */
export function totpStep(now: Date): number {
  return Math.floor(now.getTime() / 1000 / TOTP_PERIOD_SECONDS);
}

/** Code HOTP (RFC 4226) du compteur, sur `TOTP_DIGITS` chiffres. */
export function hotp(secret: Buffer, counter: number): string {
  const message = Buffer.alloc(8);
  message.writeBigUInt64BE(BigInt(counter));
  const digest = createHmac("sha1", secret).update(message).digest();
  const offset = (digest.at(-1) ?? 0) & 0x0f;
  const binary = digest.readUInt32BE(offset) & 0x7fffffff;

  return String(binary % 10 ** TOTP_DIGITS).padStart(TOTP_DIGITS, "0");
}

/**
 * Période du code s'il est valide maintenant (± une période), sinon `null`.
 * Les périodes inférieures ou égales à `lastUsedStep` sont refusées : un code
 * déjà accepté ne peut pas resservir.
 */
export function matchTotp(
  secret: string,
  code: string,
  now: Date,
  lastUsedStep: number | null,
): number | null {
  if (!/^\d{6}$/.test(code)) {
    return null;
  }

  const key = base32Decode(secret);
  const current = totpStep(now);
  const given = Buffer.from(code);
  let matched: number | null = null;

  // Toutes les périodes sont calculées, même après une correspondance :
  // le temps de réponse ne révèle pas laquelle a réussi.
  for (let delta = -TOTP_WINDOW; delta <= TOTP_WINDOW; delta += 1) {
    const step = current + delta;
    const expected = Buffer.from(hotp(key, step));

    if (
      timingSafeEqual(expected, given) &&
      (lastUsedStep === null || step > lastUsedStep) &&
      matched === null
    ) {
      matched = step;
    }
  }

  return matched;
}

/** URI `otpauth://` encodée dans le QR code. */
export function otpauthUri(params: {
  issuer: string;
  account: string;
  secret: string;
}): string {
  const label = `${encodeURIComponent(params.issuer)}:${encodeURIComponent(params.account)}`;
  const query = new URLSearchParams({
    secret: params.secret,
    issuer: params.issuer,
    algorithm: "SHA1",
    digits: String(TOTP_DIGITS),
    period: String(TOTP_PERIOD_SECONDS),
  });

  return `otpauth://totp/${label}?${query.toString()}`;
}
