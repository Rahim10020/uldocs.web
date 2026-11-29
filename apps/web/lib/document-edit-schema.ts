import {
  type DocumentUpdatePayload,
  TYPES_DOCUMENT,
  type TypeDocument,
} from "shared";
import { z } from "zod";

export const DOCUMENT_TITLE_MAX_LENGTH = 160;
export const DOCUMENT_DESCRIPTION_MAX_LENGTH = 1000;

const requiredSelect = (message: string) => z.string().min(1, message);

export const documentEditSchema = z.object({
  titre: z
    .string()
    .trim()
    .min(1, "Le titre est requis.")
    .max(
      DOCUMENT_TITLE_MAX_LENGTH,
      `Le titre ne peut pas dépasser ${DOCUMENT_TITLE_MAX_LENGTH} caractères.`,
    ),
  description: z
    .string()
    .trim()
    .max(
      DOCUMENT_DESCRIPTION_MAX_LENGTH,
      `La description ne peut pas dépasser ${DOCUMENT_DESCRIPTION_MAX_LENGTH} caractères.`,
    ),
  type: z
    .string()
    .min(1, "Choisis un type de document.")
    .refine(
      (value) => TYPES_DOCUMENT.includes(value as TypeDocument),
      "Choisis un type de document.",
    ),
  faculteId: requiredSelect("Choisis une faculté."),
  filiereId: requiredSelect("Choisis une filière."),
  niveauId: requiredSelect("Choisis un niveau."),
  semestreId: requiredSelect("Choisis un semestre."),
  ueId: requiredSelect("Choisis une matière."),
  anneeAcademique: requiredSelect("Choisis une année académique."),
});

export type DocumentEditValues = z.infer<typeof documentEditSchema>;

/** Transforme les valeurs validées du formulaire vers le DTO `PATCH /documents/:id`. */
export function toDocumentUpdatePayload(
  values: DocumentEditValues,
): DocumentUpdatePayload {
  return {
    titre: values.titre,
    description: values.description || null,
    type: values.type as TypeDocument,
    ueId: Number(values.ueId),
    anneeAcademique: values.anneeAcademique,
  };
}
