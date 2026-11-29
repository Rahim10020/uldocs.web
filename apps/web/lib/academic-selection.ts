import type { FaculteTree, Utilisateur } from "shared";

export type AcademicSelection = {
  faculteId: string;
  filiereId: string;
  niveauId: string;
};

type ProfileAcademicInfo = Pick<
  Utilisateur,
  "faculteId" | "filiereId" | "niveauId"
>;

/**
 * Retrouve la sélection académique du profil dans l'arbre officiel.
 * Les identifiants inconnus sont ignorés au lieu de casser la cascade.
 */
export function resolveAcademicSelection(
  facultes: FaculteTree[],
  user: ProfileAcademicInfo,
): AcademicSelection | null {
  const faculte =
    facultes.find((item) => item.id === user.faculteId) ??
    facultes.find((item) =>
      item.filieres.some((filiere) => filiere.id === user.filiereId),
    ) ??
    facultes.find((item) =>
      item.filieres.some((filiere) =>
        filiere.niveaux.some((niveau) => niveau.id === user.niveauId),
      ),
    );

  if (!faculte) {
    return null;
  }

  const filiere =
    faculte.filieres.find((item) => item.id === user.filiereId) ??
    faculte.filieres.find((item) =>
      item.niveaux.some((niveau) => niveau.id === user.niveauId),
    );

  if (!filiere) {
    return {
      faculteId: String(faculte.id),
      filiereId: "",
      niveauId: "",
    };
  }

  const niveau = filiere.niveaux.find((item) => item.id === user.niveauId);

  return {
    faculteId: String(faculte.id),
    filiereId: String(filiere.id),
    niveauId: niveau ? String(niveau.id) : "",
  };
}

export type DocumentAcademicSelection = {
  faculteId: string;
  filiereId: string;
  niveauId: string;
  semestreId: string;
  ueId: string;
};

/** Retrouve la cascade académique complète d'une UE dans l'arbre officiel. */
export function resolveAcademicSelectionByUe(
  facultes: FaculteTree[],
  ueId: number,
): DocumentAcademicSelection | null {
  for (const faculte of facultes) {
    for (const filiere of faculte.filieres) {
      for (const niveau of filiere.niveaux) {
        for (const semestre of niveau.semestres) {
          if (semestre.ues.some((ue) => ue.id === ueId)) {
            return {
              faculteId: String(faculte.id),
              filiereId: String(filiere.id),
              niveauId: String(niveau.id),
              semestreId: String(semestre.id),
              ueId: String(ueId),
            };
          }
        }
      }
    }
  }

  return null;
}

export type AcademicSelectOption = {
  value: string;
  label: string;
};

/** Construit les listes d'options de la cascade académique à partir de la sélection courante. */
export function getAcademicCascadeOptions(
  facultes: FaculteTree[],
  selection: {
    faculteId: string;
    filiereId: string;
    niveauId: string;
    semestreId: string;
  },
): {
  faculteOptions: AcademicSelectOption[];
  filiereOptions: AcademicSelectOption[];
  niveauOptions: AcademicSelectOption[];
  semestreOptions: AcademicSelectOption[];
  ueOptions: AcademicSelectOption[];
} {
  const selectedFaculte = facultes.find(
    (faculte) => String(faculte.id) === selection.faculteId,
  );
  const selectedFiliere = selectedFaculte?.filieres.find(
    (filiere) => String(filiere.id) === selection.filiereId,
  );
  const selectedNiveau = selectedFiliere?.niveaux.find(
    (niveau) => String(niveau.id) === selection.niveauId,
  );
  const selectedSemestre = selectedNiveau?.semestres.find(
    (semestre) => String(semestre.id) === selection.semestreId,
  );

  return {
    faculteOptions: facultes.map((faculte) => ({
      value: String(faculte.id),
      label: `${faculte.nom} (${faculte.code})`,
    })),
    filiereOptions:
      selectedFaculte?.filieres.map((filiere) => ({
        value: String(filiere.id),
        label: filiere.nom,
      })) ?? [],
    niveauOptions:
      selectedFiliere?.niveaux.map((niveau) => ({
        value: String(niveau.id),
        label: niveau.nom,
      })) ?? [],
    semestreOptions:
      selectedNiveau?.semestres.map((semestre) => ({
        value: String(semestre.id),
        label: semestre.nom,
      })) ?? [],
    ueOptions:
      selectedSemestre?.ues.map((ue) => ({
        value: String(ue.id),
        label: ue.nom,
      })) ?? [],
  };
}
