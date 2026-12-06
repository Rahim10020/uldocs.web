import { beforeEach, describe, expect, it } from "vitest";
import { ApiError } from "@/lib/api/errors";
import { resetMockAcademic } from "@/lib/mocks/academic";
import {
  bulkDeleteMockAdminFacultes,
  createMockAdminFaculte,
  createMockAdminFiliere,
  createMockAdminNiveau,
  deleteMockAdminFaculte,
  deleteMockAdminFiliere,
  deleteMockAdminNiveau,
  deleteMockAdminUe,
  getMockAdminAcademicTree,
  updateMockAdminFaculte,
  updateMockAdminFiliere,
} from "@/lib/mocks/admin-academic";
import { MOCK_DOCUMENTS, resetMockDocuments } from "@/lib/mocks/documents";
import { mockRequest } from "@/lib/mocks/handlers";
import { resetMockAuth, resetMockUserStatuses } from "@/lib/mocks/users";

function expectApiError(action: () => unknown, status: number) {
  try {
    action();
    throw new Error("Expected ApiError to be thrown");
  } catch (error) {
    expect(error).toBeInstanceOf(ApiError);
    expect((error as ApiError).status).toBe(status);
  }
}

describe("admin academic mocks", () => {
  beforeEach(() => {
    resetMockAcademic();
    resetMockDocuments();
    resetMockUserStatuses();
    resetMockAuth(8);
  });

  it("returns every node with descendant document and user counts", () => {
    const tree = getMockAdminAcademicTree();
    const fdd = tree.find((item) => item.code === "FDD");

    expect(tree).toHaveLength(15);
    expect(fdd?.nbDocuments).toBeGreaterThan(0);
    expect(fdd?.nbUtilisateurs).toBeGreaterThan(0);
    expect(
      fdd?.filieres[0]?.niveaux[0]?.semestres[0]?.ues[0]?.nbDocuments,
    ).toBeGreaterThanOrEqual(0);
  });

  it("creates a root structure and nested academic nodes", () => {
    const structure = createMockAdminFaculte({
      nom: "Structure de test",
      code: "TEST",
      categorie: "institut",
    });
    const filiere = createMockAdminFiliere(structure.id, {
      nom: "Filière de test",
      niveaux: ["L1", "M1"],
    });

    expect(filiere.niveaux.map((niveau) => niveau.nom)).toEqual(["L1", "M1"]);
    expect(filiere.niveaux.map((niveau) => niveau.semestres)).toHaveLength(2);
    expect(
      filiere.niveaux[0]?.semestres.map((semestre) => semestre.nom),
    ).toEqual(["S1", "S2"]);
    const niveauAjoute = createMockAdminNiveau(filiere.id, {
      nom: "L2",
      creerSemestres: false,
    });
    expect(niveauAjoute.semestres).toHaveLength(0);
    expect(getMockAdminAcademicTree().at(-1)?.filieres).toHaveLength(1);
  });

  it("rejects duplicate structure codes and unknown parents", () => {
    expectApiError(
      () =>
        createMockAdminFaculte({
          nom: "Doublon",
          code: "FDD",
          categorie: "faculte",
        }),
      400,
    );
    expectApiError(
      () => createMockAdminFiliere(99999, { nom: "Sans parent" }),
      404,
    );
  });

  it("blocks deletion when children, users, or documents remain", () => {
    const tree = getMockAdminAcademicTree();
    const fdd = tree.find((item) => item.code === "FDD");
    const occupiedFiliere = fdd?.filieres[0];
    const occupiedNiveau = occupiedFiliere?.niveaux[0];
    const occupiedUe = occupiedNiveau?.semestres
      .flatMap((semestre) => semestre.ues)
      .find((ue) => ue.nbDocuments > 0);

    expect(fdd).toBeDefined();
    expect(occupiedFiliere).toBeDefined();
    expect(occupiedNiveau).toBeDefined();
    expect(occupiedUe).toBeDefined();

    if (!fdd || !occupiedFiliere || !occupiedNiveau || !occupiedUe) {
      return;
    }

    expectApiError(() => deleteMockAdminFaculte(fdd.id), 409);
    expectApiError(() => deleteMockAdminFiliere(occupiedFiliere.id), 409);
    expectApiError(() => deleteMockAdminNiveau(occupiedNiveau.id), 409);
    expectApiError(() => deleteMockAdminUe(occupiedUe.id), 409);
  });

  it("allows bottom-up deletion of an empty subtree", () => {
    const structure = createMockAdminFaculte({
      nom: "Structure vide",
      code: "VIDE",
      categorie: "ecole",
    });
    const filiere = createMockAdminFiliere(structure.id, {
      nom: "Filière vide",
    });

    deleteMockAdminFiliere(filiere.id);
    deleteMockAdminFaculte(structure.id);

    expect(
      getMockAdminAcademicTree().some((item) => item.id === structure.id),
    ).toBe(false);
  });

  it("rejects bulk deletion atomically when one structure is blocked", () => {
    const emptyStructure = createMockAdminFaculte({
      nom: "Structure vide",
      code: "VIDE",
      categorie: "ecole",
    });
    const blockedStructure = getMockAdminAcademicTree().find(
      (item) => item.code === "FDD",
    );
    if (!blockedStructure) throw new Error("Structure fixture introuvable.");

    expectApiError(
      () =>
        bulkDeleteMockAdminFacultes({
          ids: [emptyStructure.id, blockedStructure.id],
        }),
      409,
    );
    expect(
      getMockAdminAcademicTree().some((item) => item.id === emptyStructure.id),
    ).toBe(true);
    expect(
      getMockAdminAcademicTree().some(
        (item) => item.id === blockedStructure.id,
      ),
    ).toBe(true);
  });

  it("bulk deletes all selected empty structures after full prevalidation", () => {
    const first = createMockAdminFaculte({
      nom: "Première structure vide",
      code: "VIDE1",
      categorie: "ecole",
    });
    const second = createMockAdminFaculte({
      nom: "Deuxième structure vide",
      code: "VIDE2",
      categorie: "institut",
    });

    const result = bulkDeleteMockAdminFacultes({
      ids: [first.id, second.id],
    });

    expect(result.deletedIds).toEqual([first.id, second.id]);
    expect(
      getMockAdminAcademicTree().some(
        (item) => item.id === first.id || item.id === second.id,
      ),
    ).toBe(false);
  });

  it("serves the protected admin tree endpoint", async () => {
    const response = await mockRequest("/admin/academic/tree");

    expect(response).toHaveLength(15);

    const emptyStructure = createMockAdminFaculte({
      nom: "Structure à supprimer via API",
      code: "API-VIDE",
      categorie: "ecole",
    });
    await expect(
      mockRequest("/admin/academic/facultes/bulk-delete", {
        method: "POST",
        body: JSON.stringify({ ids: [emptyStructure.id] }),
      }),
    ).resolves.toEqual({ deletedIds: [emptyStructure.id] });

    resetMockAuth(null);
    await expect(mockRequest("/admin/academic/tree")).rejects.toMatchObject({
      status: 401,
    });
    await expect(
      mockRequest("/admin/academic/facultes/bulk-delete", {
        method: "POST",
        body: JSON.stringify({ ids: [emptyStructure.id] }),
      }),
    ).rejects.toMatchObject({ status: 401 });
  });

  it("synchronizes academic labels embedded in mock documents", () => {
    const document = MOCK_DOCUMENTS[0];
    const structure = getMockAdminAcademicTree().find(
      (item) => item.id === document?.faculte.id,
    );
    const filiere = structure?.filieres.find(
      (item) => item.id === document?.filiere.id,
    );
    if (!document || !structure || !filiere) {
      throw new Error("Fixture académique introuvable");
    }

    updateMockAdminFaculte(structure.id, { nom: "Nom actualisé" });
    updateMockAdminFiliere(filiere.id, { nom: "Filière actualisée" });

    expect(document.faculte.nom).toBe("Nom actualisé");
    expect(document.filiere.nom).toBe("Filière actualisée");
  });
});
