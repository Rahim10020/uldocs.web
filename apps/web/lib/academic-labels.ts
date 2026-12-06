import {
  CATEGORIES_FACULTE,
  type CategorieFaculte,
  NIVEAUX_SCOLARITE,
  type NiveauScolarite,
} from "shared";
import type { AdminAcademicEntityKind } from "./admin-academic";

/** Libellés des catégories de structure, dérivés de `CATEGORIES_FACULTE`. */
export const CATEGORIE_FACULTE_LABELS: Record<CategorieFaculte, string> = {
  faculte: "Faculté",
  ecole: "École",
  institut: "Institut",
};

/** Options du filtre et du formulaire de structure. */
export const CATEGORIE_FACULTE_OPTIONS = CATEGORIES_FACULTE.map((value) => ({
  value,
  label: CATEGORIE_FACULTE_LABELS[value],
}));

/** Libellés au singulier des cinq niveaux de l'arborescence. */
export const NODE_KIND_LABELS: Record<AdminAcademicEntityKind, string> = {
  structure: "Structure",
  filiere: "Filière",
  niveau: "Niveau",
  semestre: "Semestre",
  ue: "UE",
};

/** Libellés au pluriel, pour les titres et les états vides. */
export const NODE_KIND_PLURAL_LABELS: Record<AdminAcademicEntityKind, string> =
  {
    structure: "Structures",
    filiere: "Filières",
    niveau: "Niveaux",
    semestre: "Semestres",
    ue: "UE",
  };

/** Libellé complet du bouton d'ajout d'un enfant. */
export const NODE_KIND_ADD_LABELS: Record<AdminAcademicEntityKind, string> = {
  structure: "Ajouter une structure",
  filiere: "Ajouter une filière",
  niveau: "Ajouter un niveau",
  semestre: "Ajouter un semestre",
  ue: "Ajouter une UE",
};

/** Titre du dialogue d'édition. */
export const NODE_KIND_EDIT_LABELS: Record<AdminAcademicEntityKind, string> = {
  structure: "Modifier la structure",
  filiere: "Modifier la filière",
  niveau: "Modifier le niveau",
  semestre: "Modifier le semestre",
  ue: "Modifier l’UE",
};

/** Options du select de niveau, dérivées de `NIVEAUX_SCOLARITE`. */
export const NIVEAU_OPTIONS = NIVEAUX_SCOLARITE.map((value) => ({
  value,
  label: value,
}));

export function getNodeKindLabel(
  kind: AdminAcademicEntityKind,
  plural = false,
): string {
  return plural ? NODE_KIND_PLURAL_LABELS[kind] : NODE_KIND_LABELS[kind];
}

const NIVEAU_LABELS: Record<NiveauScolarite, string> = {
  L1: "Licence 1, L1",
  L2: "Licence 2, L2",
  L3: "Licence 3, L3",
  M1: "Master 1, M1",
  M2: "Master 2, M2",
  Doctorat: "Doctorat",
};

/** Libellé lisible d'un niveau, ex. « Licence 1, L1 ». */
export function formatNiveau(nom: string): string {
  return NIVEAU_LABELS[nom as NiveauScolarite] ?? nom;
}

/** Libellé lisible d'un semestre, ex. « Semestre 1, S1 ». */
export function formatSemestre(nom: string): string {
  const ordre = Number(nom.slice(1));
  return Number.isFinite(ordre) ? `Semestre ${ordre}, ${nom}` : nom;
}
