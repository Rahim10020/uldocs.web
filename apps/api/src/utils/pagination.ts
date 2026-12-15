import { z } from "zod";

/** Champ de requête facultatif : une chaîne vide vaut « absent ». */
export const optionalQuery = <T extends z.ZodType>(schema: T) =>
  z.preprocess(
    (value) => (value === "" ? undefined : value),
    schema.optional(),
  );

/** Entier strictement positif lu depuis la query string. */
export const positiveIntQuery = (message: string) =>
  z
    .string()
    .regex(/^\d{1,9}$/, message)
    .transform(Number)
    .refine((value) => value > 0, message);

/** `page` (défaut 1) et `pageSize` (défaut puis plafond donnés). */
export function pageQueryFields(defaultPageSize: number, maxPageSize = 50) {
  return {
    page: optionalQuery(positiveIntQuery("Page invalide.")).transform(
      (value) => value ?? 1,
    ),
    pageSize: optionalQuery(
      positiveIntQuery("Taille de page invalide."),
    ).transform((value) => Math.min(value ?? defaultPageSize, maxPageSize)),
  };
}

/** Identifiant d'URL : entier positif, sinon `null` (la route répond 404). */
export function parseIdParam(raw: unknown): number | null {
  const value = String(raw);
  return /^\d{1,9}$/.test(value) && Number(value) > 0 ? Number(value) : null;
}
