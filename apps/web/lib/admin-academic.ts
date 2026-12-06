import { CATEGORIES_FACULTE, NIVEAUX_SCOLARITE } from "shared";
import { z } from "zod";

export type AdminAcademicEntityKind =
  "structure" | "filiere" | "niveau" | "semestre" | "ue";

const entityFields = {
  nom: z
    .string()
    .trim()
    .min(1, "Le nom est obligatoire.")
    .max(120, "Le nom ne peut pas dépasser 120 caractères."),
  categorie: z.enum(CATEGORIES_FACULTE),
  description: z
    .string()
    .trim()
    .max(1000, "La description ne peut pas dépasser 1000 caractères."),
  niveaux: z.array(z.enum(NIVEAUX_SCOLARITE)),
};

const optionalCodeSchema = z.object({
  ...entityFields,
  code: z
    .string()
    .trim()
    .max(32, "Le code ne peut pas dépasser 32 caractères."),
});

const requiredCodeSchema = z.object({
  ...entityFields,
  code: z
    .string()
    .trim()
    .min(1, "Le code est obligatoire.")
    .max(32, "Le code ne peut pas dépasser 32 caractères."),
});

export type AdminAcademicEntityValues = z.infer<typeof optionalCodeSchema>;

export function getAdminAcademicEntitySchema(kind: AdminAcademicEntityKind) {
  return kind === "structure" ? requiredCodeSchema : optionalCodeSchema;
}
