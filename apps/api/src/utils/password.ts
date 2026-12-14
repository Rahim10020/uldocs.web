import bcrypt from "bcryptjs";
import { bcryptCost } from "../config/env.js";

export function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, bcryptCost);
}

export function verifyPassword(
  password: string,
  hash: string,
): Promise<boolean> {
  return bcrypt.compare(password, hash);
}

let dummyHash: Promise<string> | null = null;

/**
 * Compare le mot de passe à un hash factice quand le compte n'existe pas, pour
 * que la durée de réponse ne révèle pas l'existence d'un email.
 */
export async function burnPasswordCheck(password: string): Promise<void> {
  dummyHash ??= bcrypt.hash("uldocs-compte-inexistant", bcryptCost);
  await bcrypt.compare(password, await dummyHash);
}
