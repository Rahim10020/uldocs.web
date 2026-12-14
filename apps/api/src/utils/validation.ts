import { z } from "zod";
import { validationError } from "./http-error.js";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
/** bcrypt ignore tout ce qui dépasse 72 octets. */
const PASSWORD_MAX_BYTES = 72;

/** Email : espaces retirés, minuscules, format valide, 254 caractères max. */
export const emailField = z
  .string({ error: "L’adresse email est requise." })
  .trim()
  .toLowerCase()
  .min(1, "L’adresse email est requise.")
  .max(254, "Adresse email invalide.")
  .regex(EMAIL_PATTERN, "Adresse email invalide.");

/** Nom complet : espaces superflus supprimés, 2 à 100 caractères. */
export const nomField = z
  .string({ error: "Le nom complet est requis." })
  .transform((value) => value.trim().replace(/\s+/g, " "))
  .pipe(
    z
      .string()
      .min(2, "Le nom complet doit contenir au moins 2 caractères.")
      .max(100, "Le nom complet ne doit pas dépasser 100 caractères."),
  );

/** Nouveau mot de passe : 8 à 72 caractères et 72 octets UTF-8 maximum. */
export const newPasswordField = z
  .string({ error: "Le mot de passe est requis." })
  .min(1, "Le mot de passe est requis.")
  .min(8, "Le mot de passe doit contenir au moins 8 caractères.")
  .max(72, "Le mot de passe est trop long.")
  .refine(
    (value) => Buffer.byteLength(value, "utf8") <= PASSWORD_MAX_BYTES,
    "Le mot de passe est trop long.",
  );

/** Chaîne non vide (mot de passe actuel, jeton), sans règle de format. */
export function requiredString(message: string) {
  return z.string({ error: message }).min(1, message).max(1024, message);
}

/** Identifiant facultatif : absent ou `null` → `null`, sinon entier positif. */
export function optionalId(label: string) {
  const message = `${label} invalide.`;

  return z
    .number({ error: message })
    .int(message)
    .positive(message)
    .nullish()
    .transform((value) => value ?? null);
}

/**
 * Identifiant modifiable : absent → `undefined` (inchangé), `null` → effacé,
 * sinon entier positif.
 */
export function patchableId(label: string) {
  const message = `${label} invalide.`;

  return z
    .number({ error: message })
    .int(message)
    .positive(message)
    .nullable()
    .optional();
}

/**
 * Valide le corps JSON avec `schema`. Le premier problème devient une
 * `400 VALIDATION_ERROR` avec son message.
 */
export function parseBody<T extends z.ZodType>(
  schema: T,
  body: unknown,
): z.output<T> {
  if (typeof body !== "object" || body === null || Array.isArray(body)) {
    throw validationError("Le corps de la requête doit être un objet JSON.");
  }

  const result = schema.safeParse(body);

  if (!result.success) {
    throw validationError(
      result.error.issues[0]?.message ?? "Requête invalide.",
    );
  }

  return result.data;
}
