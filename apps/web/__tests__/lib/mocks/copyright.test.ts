import { beforeEach, describe, expect, it } from "vitest";
import { ApiError } from "@/lib/api/errors";
import {
  getMockCopyrightReports,
  resetMockCopyrightReports,
  submitMockCopyrightReport,
} from "@/lib/mocks/copyright";
import { mockRequest } from "@/lib/mocks/handlers";

const validReport = {
  nomComplet: "Awa Diallo",
  email: "awa@ul.tg",
  documentUrl: "https://uldocs.com/documents/42",
  titreDocument: "Cours de droit constitutionnel",
  message:
    "Ce document a été publié sans mon autorisation, je demande son retrait.",
  certification: true as const,
};

beforeEach(() => {
  resetMockCopyrightReports();
});

describe("mock droit d'auteur", () => {
  it("enregistre une demande valide", () => {
    submitMockCopyrightReport(validReport);

    expect(getMockCopyrightReports()).toMatchObject([
      {
        ...validReport,
        preuveNom: null,
        statut: "en_attente",
        traitePar: null,
        decision: null,
      },
    ]);
  });

  it("refuse une URL non HTTP(S)", () => {
    expect(() =>
      submitMockCopyrightReport({
        ...validReport,
        documentUrl: "pas une url",
      }),
    ).toThrow(ApiError);
    expect(getMockCopyrightReports()).toEqual([]);
  });

  it("refuse une preuve au mauvais format", () => {
    const proof = { name: "preuve.docx", size: 1024, type: "" } as File;

    expect(() => submitMockCopyrightReport(validReport, proof)).toThrow(
      ApiError,
    );
    expect(getMockCopyrightReports()).toEqual([]);
  });

  it("conserve le nom de la preuve acceptée", () => {
    const proof = {
      name: "preuve.pdf",
      size: 1024,
      type: "application/pdf",
    } as File;

    submitMockCopyrightReport(validReport, proof);

    expect(getMockCopyrightReports()[0]?.preuveNom).toBe("preuve.pdf");
  });

  it("route le POST multipart sans session", async () => {
    const formData = new FormData();

    formData.set("nomComplet", validReport.nomComplet);
    formData.set("email", validReport.email);
    formData.set("documentUrl", validReport.documentUrl);
    formData.set("titreDocument", validReport.titreDocument);
    formData.set("message", validReport.message);
    formData.set("certification", "true");

    await mockRequest("/support/copyright-reports", {
      method: "POST",
      body: formData,
    });

    expect(getMockCopyrightReports()).toHaveLength(1);
  });

  it("refuse une requête sans certification", async () => {
    const formData = new FormData();

    formData.set("nomComplet", validReport.nomComplet);
    formData.set("email", validReport.email);
    formData.set("documentUrl", validReport.documentUrl);
    formData.set("titreDocument", validReport.titreDocument);
    formData.set("message", validReport.message);

    await expect(
      mockRequest("/support/copyright-reports", {
        method: "POST",
        body: formData,
      }),
    ).rejects.toThrow(ApiError);
    expect(getMockCopyrightReports()).toEqual([]);
  });

  it("réinitialise les demandes", () => {
    submitMockCopyrightReport(validReport);
    resetMockCopyrightReports();

    expect(getMockCopyrightReports()).toEqual([]);
  });
});
