/**
 * Codes de secours de la 2FA : cinq codes `XXXX-XXXX-XXXX` (60 bits
 * aléatoires chacun), montrés une seule fois ; seules leurs empreintes
 * SHA-256 sont stockées.
 */
import { createHash, randomInt } from "node:crypto";

export const RECOVERY_CODE_COUNT = 5;
/** Sans 0/O ni 1/I/L : se recopie sans ambiguïté. */
const ALPHABET = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
const GROUPS = 3;
const GROUP_LENGTH = 4;

function randomGroup(): string {
  let group = "";

  for (let index = 0; index < GROUP_LENGTH; index += 1) {
    group += ALPHABET[randomInt(ALPHABET.length)];
  }

  return group;
}

export function generateRecoveryCodes(): string[] {
  const codes = new Set<string>();

  while (codes.size < RECOVERY_CODE_COUNT) {
    codes.add(Array.from({ length: GROUPS }, randomGroup).join("-"));
  }

  return [...codes];
}

/**
 * Forme canonique d'une saisie (casse, espaces et tirets ignorés), ou `null`
 * si elle ne peut pas être un code de secours.
 */
export function normalizeRecoveryCode(input: string): string | null {
  const clean = input.replace(/[\s-]/g, "").toUpperCase();
  const pattern = new RegExp(`^[${ALPHABET}]{${GROUPS * GROUP_LENGTH}}$`);

  return pattern.test(clean) ? clean : null;
}

/** Empreinte stockée d'un code (forme canonique). */
export function hashRecoveryCode(code: string): string {
  const canonical = normalizeRecoveryCode(code) ?? code;
  return createHash("sha256").update(canonical).digest("hex");
}
