import { beforeEach, describe, expect, it } from "vitest";
import {
  getMockDocument,
  listMockPendingDocuments,
  MOCK_DOCUMENTS,
  resetMockDocuments,
} from "@/lib/mocks/documents";
import { decideMockPendingDocument } from "@/lib/mocks/pending-documents";

const RAISON = "Fichier illisible, merci de le renvoyer.";

function firstPending() {
  const document = MOCK_DOCUMENTS.find((doc) => doc.statut === "en_attente");

  if (!document) {
    throw new Error("Aucun document en attente dans les mocks.");
  }

  return document;
}

const moderator = { id: 424_242, role: "moderateur" as const };

describe("file de validation mockée", () => {
  beforeEach(() => {
    resetMockDocuments();
  });

  it("liste uniquement les documents en attente, du plus ancien au plus récent", () => {
    const page = listMockPendingDocuments(1, 50);

    expect(page.total).toBeGreaterThan(0);
    expect(page.data.every((doc) => doc.statut === "en_attente")).toBe(true);

    const dates = page.data.map((doc) => doc.dateUpload);
    expect(dates).toEqual([...dates].sort());
  });

  it("publie un document puis refuse une seconde décision", () => {
    const { id } = firstPending();

    const published = decideMockPendingDocument({
      documentId: id,
      moderator,
      decision: "publier",
      raison: undefined,
    });

    expect(published.statut).toBe("valide");
    expect(() =>
      decideMockPendingDocument({
        documentId: id,
        moderator,
        decision: "refuser",
        raison: RAISON,
      }),
    ).toThrow(expect.objectContaining({ code: "ALREADY_PROCESSED" }));
  });

  it("refuse un document avec une raison et le retire de la file", () => {
    const { id } = firstPending();
    const before = listMockPendingDocuments(1, 50).total;

    decideMockPendingDocument({
      documentId: id,
      moderator,
      decision: "refuser",
      raison: `  ${RAISON}  `,
    });

    expect(getMockDocument(id)?.statut).toBe("retire");
    expect(listMockPendingDocuments(1, 50).total).toBe(before - 1);
  });

  it("valide la décision et la raison", () => {
    const { id } = firstPending();

    for (const [decision, raison] of [
      ["refuser", undefined],
      ["refuser", "court"],
      ["publier", "court"],
      ["valider", undefined],
    ]) {
      expect(() =>
        decideMockPendingDocument({
          documentId: id,
          moderator,
          decision,
          raison,
        }),
      ).toThrow(expect.objectContaining({ code: "VALIDATION_ERROR" }));
    }

    expect(getMockDocument(id)?.statut).toBe("en_attente");
  });

  it("interdit à un modérateur de décider sur son propre document", () => {
    const document = firstPending();
    const author = { id: document.uploader.id, role: "moderateur" as const };

    expect(() =>
      decideMockPendingDocument({
        documentId: document.id,
        moderator: author,
        decision: "publier",
        raison: undefined,
      }),
    ).toThrow(expect.objectContaining({ code: "FORBIDDEN" }));

    expect(
      decideMockPendingDocument({
        documentId: document.id,
        moderator: { ...author, role: "admin" },
        decision: "publier",
        raison: undefined,
      }).statut,
    ).toBe("valide");
  });

  it("répond 404 pour un document inconnu", () => {
    expect(() =>
      decideMockPendingDocument({
        documentId: 999_999,
        moderator,
        decision: "publier",
        raison: undefined,
      }),
    ).toThrow(expect.objectContaining({ code: "NOT_FOUND" }));
  });
});
