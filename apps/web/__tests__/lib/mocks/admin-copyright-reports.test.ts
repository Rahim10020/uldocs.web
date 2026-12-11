import { beforeEach, describe, expect, it } from "vitest";
import {
  getMockCopyrightReports,
  resetMockCopyrightReports,
  submitMockCopyrightReport,
} from "@/lib/mocks/copyright";
import { getMockDocument, resetMockDocuments } from "@/lib/mocks/documents";
import { mockRequest } from "@/lib/mocks/handlers";
import {
  loginMock,
  MOCK_PASSWORD,
  MOCK_USERS,
  resetMockAuth,
} from "@/lib/mocks/users";

const validReport = {
  nomComplet: "Awa Diallo",
  email: "awa@ul.tg",
  documentUrl: "https://uldocs.com/documents/1",
  titreDocument: "Cours de droit constitutionnel",
  message:
    "Ce document a été publié sans mon autorisation, je demande son retrait.",
  certification: true as const,
};

function loginAs(userId: number) {
  const user = MOCK_USERS.find((item) => item.id === userId);

  if (!user) {
    throw new Error("Utilisateur de test introuvable");
  }

  loginMock({ email: user.email, motDePasse: MOCK_PASSWORD });
}

describe("file admin des demandes de retrait", () => {
  beforeEach(() => {
    resetMockDocuments();
    resetMockCopyrightReports();
    resetMockAuth(null);
  });

  it("permet à un admin de consulter et traiter une demande", async () => {
    submitMockCopyrightReport(validReport);
    loginAs(8);

    const result = (await mockRequest("/admin/copyright-reports")) as {
      data: { id: number; statut: string }[];
      total: number;
    };
    expect(result.total).toBe(1);
    expect(result.data[0]?.statut).toBe("en_attente");
    await expect(
      mockRequest("/admin/copyright-reports/1"),
    ).resolves.toMatchObject({
      message: validReport.message,
      certification: true,
      preuveUrl: null,
    });

    const treated = await mockRequest("/admin/copyright-reports/1", {
      method: "PATCH",
      body: JSON.stringify({
        decision: "retirer",
        raison: "La demande est justifiée après vérification.",
      }),
    });

    expect(treated).toMatchObject({
      id: 1,
      statut: "retiree",
      decision: "retirer",
      traitePar: { id: 8 },
    });
    expect(getMockDocument(1)?.statut).toBe("retire");
  });

  it("refuse l'accès aux modérateurs, y compris au traitement", async () => {
    submitMockCopyrightReport(validReport);
    loginAs(7);

    await expect(mockRequest("/admin/copyright-reports")).rejects.toMatchObject(
      { status: 403, code: "FORBIDDEN" },
    );
    await expect(
      mockRequest("/admin/copyright-reports/1", { method: "GET" }),
    ).rejects.toMatchObject({ status: 403, code: "FORBIDDEN" });
    await expect(
      mockRequest("/admin/copyright-reports/1", {
        method: "PATCH",
        body: JSON.stringify({
          decision: "retirer",
          raison: "Demande vérifiée par le modérateur.",
        }),
      }),
    ).rejects.toMatchObject({ status: 403, code: "FORBIDDEN" });
  });

  it("refuse l'accès sans session", async () => {
    await expect(mockRequest("/admin/copyright-reports")).rejects.toMatchObject(
      { status: 401, code: "UNAUTHORIZED" },
    );
  });

  it("rejette les demandes déjà traitées et les décisions invalides", async () => {
    submitMockCopyrightReport(validReport);
    loginAs(8);

    const payload = {
      decision: "refuser",
      raison: "Aucune preuve suffisante ne confirme cette demande.",
    };
    await mockRequest("/admin/copyright-reports/1", {
      method: "PATCH",
      body: JSON.stringify(payload),
    });

    await expect(
      mockRequest("/admin/copyright-reports/1", {
        method: "PATCH",
        body: JSON.stringify(payload),
      }),
    ).rejects.toMatchObject({ status: 409, code: "ALREADY_PROCESSED" });
    await expect(
      mockRequest("/admin/copyright-reports/1", {
        method: "PATCH",
        body: JSON.stringify({ decision: "oui", raison: "Décision invalide." }),
      }),
    ).rejects.toMatchObject({ status: 400, code: "VALIDATION_ERROR" });

    expect(getMockCopyrightReports()[0]?.statut).toBe("refusee");
    expect(getMockDocument(1)?.statut).not.toBe("retire");
  });

  it("ne laisse pas les signalements de droit d'auteur dans la file classique", async () => {
    loginAs(7);

    const reports = (await mockRequest("/reports")) as {
      data: { motif: string }[];
      total: number;
    };

    expect(
      reports.data.every((report) => report.motif !== "droit_auteur"),
    ).toBe(true);
  });

  it("refuse le motif droit d'auteur dans la route de signalement classique", async () => {
    loginAs(1);

    await expect(
      mockRequest("/documents/1/report", {
        method: "POST",
        body: JSON.stringify({
          motif: "droit_auteur",
          commentaire: "Ce contenu a été publié sans mon autorisation.",
        }),
      }),
    ).rejects.toMatchObject({ status: 400, code: "VALIDATION_ERROR" });
  });
});
