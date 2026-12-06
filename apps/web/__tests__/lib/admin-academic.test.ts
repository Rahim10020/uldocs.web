import { describe, expect, it } from "vitest";
import { getAdminAcademicEntitySchema } from "@/lib/admin-academic";

const validStructure = {
  nom: "Institut de démonstration",
  code: "ID",
  categorie: "institut" as const,
  description: "",
  niveaux: [],
};

describe("formulaire d’entité académique", () => {
  it("exige un code pour une structure racine", () => {
    const result = getAdminAcademicEntitySchema("structure").safeParse({
      ...validStructure,
      code: "",
    });

    expect(result.success).toBe(false);
  });

  it("autorise un code vide pour une filière et normalise le nom", () => {
    const result = getAdminAcademicEntitySchema("filiere").safeParse({
      ...validStructure,
      nom: "  Informatique  ",
      code: "",
    });

    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.nom).toBe("Informatique");
    }
  });

  it("rejette les noms vides et les niveaux inconnus", () => {
    const schema = getAdminAcademicEntitySchema("filiere");

    expect(
      schema.safeParse({
        ...validStructure,
        nom: "   ",
        niveaux: ["L9"],
      }).success,
    ).toBe(false);
  });
});
