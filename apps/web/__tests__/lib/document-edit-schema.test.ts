import { describe, expect, it } from "vitest";
import {
  documentEditSchema,
  toDocumentUpdatePayload,
} from "@/lib/document-edit-schema";

describe("schéma d'édition de document", () => {
  const validInput = {
    titre: "  Cours de Droit Civil  ",
    description: "  Notes complètes du semestre.  ",
    type: "cours",
    faculteId: "1",
    filiereId: "2",
    niveauId: "3",
    semestreId: "4",
    ueId: "5",
    anneeAcademique: "2025-2026",
  };

  it("valide et transforme les données vers DocumentUpdatePayload", () => {
    const parsed = documentEditSchema.safeParse(validInput);

    expect(parsed.success).toBe(true);
    if (!parsed.success) {
      return;
    }

    expect(toDocumentUpdatePayload(parsed.data)).toEqual({
      titre: "Cours de Droit Civil",
      description: "Notes complètes du semestre.",
      type: "cours",
      ueId: 5,
      anneeAcademique: "2025-2026",
    });
  });

  it("convertit une description vide en null", () => {
    const parsed = documentEditSchema.parse({
      ...validInput,
      description: "   ",
    });

    expect(toDocumentUpdatePayload(parsed).description).toBeNull();
  });

  it("refuse un titre vide ou trop long", () => {
    expect(
      documentEditSchema.safeParse({ ...validInput, titre: "   " }).success,
    ).toBe(false);
    expect(
      documentEditSchema.safeParse({
        ...validInput,
        titre: "a".repeat(161),
      }).success,
    ).toBe(false);
  });

  it("refuse une description de plus de 1000 caractères", () => {
    expect(
      documentEditSchema.safeParse({
        ...validInput,
        description: "a".repeat(1001),
      }).success,
    ).toBe(false);
  });

  it("refuse un type inconnu ou une UE manquante", () => {
    expect(
      documentEditSchema.safeParse({ ...validInput, type: "memoire" }).success,
    ).toBe(false);
    expect(
      documentEditSchema.safeParse({ ...validInput, ueId: "" }).success,
    ).toBe(false);
  });
});
