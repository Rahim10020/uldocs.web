import { beforeEach, describe, expect, it } from "vitest";
import { searchMockAdminDocuments } from "@/lib/mocks/admin";
import { MOCK_DOCUMENTS, resetMockDocuments } from "@/lib/mocks/documents";

describe("mocks admin documents", () => {
  beforeEach(() => {
    resetMockDocuments();
  });

  it("renvoie tous les statuts sans recherche", () => {
    const page = searchMockAdminDocuments({ pageSize: 50 });

    expect(page.total).toBe(MOCK_DOCUMENTS.length);
    expect(page.data.some((document) => document.statut !== "valide")).toBe(
      true,
    );
  });

  it("filtre par faculté, type et année académique", () => {
    const sample = MOCK_DOCUMENTS.find(
      (document) => document.statut === "valide",
    );

    expect(sample).toBeDefined();

    const page = searchMockAdminDocuments({
      faculteId: sample?.faculte.id,
      type: sample?.type,
      anneeAcademique: sample?.anneeAcademique,
      pageSize: 50,
    });

    expect(page.total).toBeGreaterThan(0);
    expect(
      page.data.every(
        (document) =>
          document.faculte.id === sample?.faculte.id &&
          document.type === sample?.type &&
          document.anneeAcademique === sample?.anneeAcademique,
      ),
    ).toBe(true);
  });

  it("combine la recherche avec les filtres", () => {
    const target = MOCK_DOCUMENTS.find(
      (document) => document.ue.nom === "Algorithmique",
    );

    expect(target).toBeDefined();

    const page = searchMockAdminDocuments({
      q: "algorithmique",
      faculteId: target?.faculte.id,
      type: target?.type,
      pageSize: 50,
    });

    expect(page.total).toBeGreaterThan(0);
    expect(
      page.data.every(
        (document) =>
          document.ue.nom === "Algorithmique" &&
          document.faculte.id === target?.faculte.id &&
          document.type === target?.type,
      ),
    ).toBe(true);
  });

  it("trie du plus récent au plus ancien par défaut", () => {
    const data = searchMockAdminDocuments({ pageSize: 50 }).data;

    for (let index = 1; index < data.length; index += 1) {
      expect(
        (data[index - 1]?.dateUpload ?? "").localeCompare(
          data[index]?.dateUpload ?? "",
        ),
      ).toBeGreaterThanOrEqual(0);
    }
  });

  it("trie par téléchargements, note et date", () => {
    const downloads = searchMockAdminDocuments({
      tri: "populaire",
      pageSize: 50,
    }).data;
    const ratings = searchMockAdminDocuments({
      tri: "mieux_note",
      pageSize: 50,
    }).data;
    const recent = searchMockAdminDocuments({
      tri: "recent",
      pageSize: 50,
    }).data;

    for (let index = 1; index < downloads.length; index += 1) {
      expect(
        (downloads[index - 1]?.nbTelechargements ?? 0) >=
          (downloads[index]?.nbTelechargements ?? 0),
      ).toBe(true);
      expect(
        (ratings[index - 1]?.noteMoyenne ?? 0) >=
          (ratings[index]?.noteMoyenne ?? 0),
      ).toBe(true);
      expect(
        (recent[index - 1]?.dateUpload ?? "").localeCompare(
          recent[index]?.dateUpload ?? "",
        ),
      ).toBeGreaterThanOrEqual(0);
    }
  });

  it("pagine et expose le total filtré", () => {
    const all = searchMockAdminDocuments({ pageSize: 50 });
    const page = searchMockAdminDocuments({ page: 2, pageSize: 18 });

    expect(page.total).toBe(all.total);
    expect(page.page).toBe(2);
    expect(page.pageSize).toBe(18);
    expect(page.data).toHaveLength(Math.min(18, all.total - 18));
  });
});
