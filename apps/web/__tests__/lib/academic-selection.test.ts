import { describe, expect, it } from "vitest";
import {
  getAcademicCascadeOptions,
  resolveAcademicSelection,
  resolveAcademicSelectionByUe,
} from "@/lib/academic-selection";
import { mockAcademic } from "@/lib/mocks/academic";
import { MOCK_USERS } from "@/lib/mocks/users";

describe("sélection académique du profil", () => {
  it("retrouve la faculté, la filière et le niveau de l'utilisateur", () => {
    const user = MOCK_USERS[0];
    const selection = resolveAcademicSelection(mockAcademic.facultes, user);

    expect(selection).toEqual({
      faculteId: String(user.faculteId),
      filiereId: String(user.filiereId),
      niveauId: String(user.niveauId),
    });
  });

  it("retrouve la faculté même si seul le niveau est connu", () => {
    const user = MOCK_USERS[0];
    const selection = resolveAcademicSelection(mockAcademic.facultes, {
      faculteId: null,
      filiereId: null,
      niveauId: user.niveauId,
    });

    expect(selection?.faculteId).toBe(String(user.faculteId));
    expect(selection?.filiereId).toBe(String(user.filiereId));
    expect(selection?.niveauId).toBe(String(user.niveauId));
  });

  it("ignore les identifiants inconnus", () => {
    expect(
      resolveAcademicSelection(mockAcademic.facultes, {
        faculteId: 9999,
        filiereId: 9999,
        niveauId: 9999,
      }),
    ).toBeNull();
  });

  it("retrouve la cascade complète depuis un identifiant d'UE", () => {
    const faculte = mockAcademic.facultes[0];
    const filiere = faculte?.filieres[0];
    const niveau = filiere?.niveaux[0];
    const semestre = niveau?.semestres[0];
    const ue = semestre?.ues[0];

    expect(ue).toBeDefined();
    if (!faculte || !filiere || !niveau || !semestre || !ue) {
      return;
    }

    expect(resolveAcademicSelectionByUe(mockAcademic.facultes, ue.id)).toEqual({
      faculteId: String(faculte.id),
      filiereId: String(filiere.id),
      niveauId: String(niveau.id),
      semestreId: String(semestre.id),
      ueId: String(ue.id),
    });

    const options = getAcademicCascadeOptions(mockAcademic.facultes, {
      faculteId: String(faculte.id),
      filiereId: String(filiere.id),
      niveauId: String(niveau.id),
      semestreId: String(semestre.id),
    });

    expect(
      options.ueOptions.some((option) => option.value === String(ue.id)),
    ).toBe(true);
    expect(
      resolveAcademicSelectionByUe(mockAcademic.facultes, 999999),
    ).toBeNull();
  });
});
