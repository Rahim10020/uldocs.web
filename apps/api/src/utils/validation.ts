import { validationError } from "./http-error.js";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PASSWORD_MIN_LENGTH = 8;
const PASSWORD_MAX_LENGTH = 72;
/** bcrypt ignore tout ce qui dépasse 72 octets. */
const PASSWORD_MAX_BYTES = 72;

/** Lit le corps JSON comme un objet, ou lève une 400. */
export function readBody(body: unknown): Record<string, unknown> {
  if (typeof body !== "object" || body === null || Array.isArray(body)) {
    throw validationError("Le corps de la requête doit être un objet JSON.");
  }

  return body as Record<string, unknown>;
}

export function readEmail(value: unknown): string {
  if (typeof value !== "string") {
    throw validationError("L’adresse email est requise.");
  }

  const email = value.trim().toLowerCase();

  if (email.length > 254 || !EMAIL_PATTERN.test(email)) {
    throw validationError("Adresse email invalide.");
  }

  return email;
}

export function readNom(value: unknown): string {
  const nom =
    typeof value === "string" ? value.trim().replace(/\s+/g, " ") : "";

  if (nom.length < 2) {
    throw validationError(
      "Le nom complet doit contenir au moins 2 caractères.",
    );
  }

  if (nom.length > 100) {
    throw validationError(
      "Le nom complet ne doit pas dépasser 100 caractères.",
    );
  }

  return nom;
}

/** Nouveau mot de passe : règles du contrat (8 à 72 caractères et octets). */
export function readNewPassword(value: unknown): string {
  if (typeof value !== "string" || value.length === 0) {
    throw validationError("Le mot de passe est requis.");
  }

  if (value.length < PASSWORD_MIN_LENGTH) {
    throw validationError(
      "Le mot de passe doit contenir au moins 8 caractères.",
    );
  }

  if (
    value.length > PASSWORD_MAX_LENGTH ||
    Buffer.byteLength(value, "utf8") > PASSWORD_MAX_BYTES
  ) {
    throw validationError("Le mot de passe est trop long.");
  }

  return value;
}

/** Chaîne non vide (mot de passe actuel, jeton), sans règle de format. */
export function readRequiredString(value: unknown, message: string): string {
  if (typeof value !== "string" || value.length === 0 || value.length > 1024) {
    throw validationError(message);
  }

  return value;
}

/** Identifiant facultatif : absent ou `null` → `null`, sinon entier positif. */
export function readOptionalId(value: unknown, label: string): number | null {
  if (value === undefined || value === null) {
    return null;
  }

  if (typeof value !== "number" || !Number.isInteger(value) || value <= 0) {
    throw validationError(`${label} invalide.`);
  }

  return value;
}
