import { beforeEach, describe, expect, it } from "vitest";
import { ApiError } from "@/lib/api/errors";
import { mockRequest } from "@/lib/mocks/handlers";
import {
  getMockProblemReports,
  resetMockProblemReports,
  submitMockProblemReport,
} from "@/lib/mocks/support";

beforeEach(() => {
  resetMockProblemReports();
});

describe("mock support", () => {
  it("enregistre un signalement valide", () => {
    submitMockProblemReport({
      sujet: "bug",
      details: "Le bouton de téléchargement ne répond pas.",
      email: "etudiant@ul.tg",
    });

    expect(getMockProblemReports()).toEqual([
      {
        sujet: "bug",
        details: "Le bouton de téléchargement ne répond pas.",
        email: "etudiant@ul.tg",
      },
    ]);
  });

  it("refuse des détails trop courts", () => {
    expect(() =>
      submitMockProblemReport({
        sujet: "bug",
        details: "Ça bug.",
      }),
    ).toThrow(ApiError);
    expect(getMockProblemReports()).toEqual([]);
  });

  it("exige le lien du document concerné", () => {
    expect(() =>
      submitMockProblemReport({
        sujet: "document",
        details: "Le document est illisible sur mobile.",
      }),
    ).toThrow(ApiError);
    expect(getMockProblemReports()).toEqual([]);
  });

  it("refuse un email invalide", () => {
    expect(() =>
      submitMockProblemReport({
        sujet: "compte",
        details: "Je ne peux plus me connecter à mon compte.",
        email: "pas-un-email",
      }),
    ).toThrow(ApiError);
  });

  it("route le POST sans session", async () => {
    await mockRequest("/support/problem-reports", {
      method: "POST",
      body: JSON.stringify({
        sujet: "bug",
        details: "Le bouton de téléchargement ne répond pas.",
      }),
    });

    expect(getMockProblemReports()).toHaveLength(1);
  });

  it("réinitialise les signalements", () => {
    submitMockProblemReport({
      sujet: "autre",
      details: "Une remarque générale sur la plateforme.",
    });
    resetMockProblemReports();

    expect(getMockProblemReports()).toEqual([]);
  });
});
