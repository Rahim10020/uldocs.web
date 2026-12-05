import { describe, expect, it } from "vitest";
import { problemReportSchema, toProblemReportPayload } from "@/lib/support";

describe("formulaire de support", () => {
  it("accepte un signalement valide sans email", () => {
    const result = problemReportSchema.safeParse({
      sujet: "bug",
      details: "Le bouton de téléchargement ne répond pas.",
      email: "",
      documentUrl: "",
    });

    expect(result.success).toBe(true);
  });

  it("refuse un sujet manquant", () => {
    const result = problemReportSchema.safeParse({
      sujet: "",
      details: "Le bouton de téléchargement ne répond pas.",
      email: "",
      documentUrl: "",
    });

    expect(result.success).toBe(false);
    expect(result.error?.issues[0]?.path).toEqual(["sujet"]);
  });

  it("refuse des détails trop courts", () => {
    const result = problemReportSchema.safeParse({
      sujet: "bug",
      details: "Ça bug.",
      email: "",
      documentUrl: "",
    });

    expect(result.success).toBe(false);
    expect(result.error?.issues[0]?.message).toContain("au moins 20");
  });

  it("exige un lien quand le sujet concerne un document", () => {
    const result = problemReportSchema.safeParse({
      sujet: "document",
      details: "Le document est illisible sur mobile.",
      email: "",
      documentUrl: "",
    });

    expect(result.success).toBe(false);
    expect(result.error?.issues[0]?.path).toEqual(["documentUrl"]);
  });

  it("refuse un email invalide", () => {
    const result = problemReportSchema.safeParse({
      sujet: "compte",
      details: "Je ne peux plus me connecter à mon compte.",
      email: "pas-un-email",
      documentUrl: "",
    });

    expect(result.success).toBe(false);
    expect(result.error?.issues[0]?.path).toEqual(["email"]);
  });

  it("retire l'email et le lien inutiles du payload connecté", () => {
    const values = problemReportSchema.parse({
      sujet: "bug",
      details: "Le bouton de téléchargement ne répond pas.",
      email: "etudiant@ul.tg",
      documentUrl: "/documents/1",
    });

    expect(toProblemReportPayload(values, true)).toEqual({
      sujet: "bug",
      details: "Le bouton de téléchargement ne répond pas.",
      email: undefined,
      documentUrl: undefined,
    });
  });

  it("conserve le lien du document dans le payload", () => {
    const values = problemReportSchema.parse({
      sujet: "document",
      details: "Le document est illisible sur mobile.",
      email: "",
      documentUrl: "https://uldocs.tg/documents/1",
    });

    expect(toProblemReportPayload(values, false)).toEqual({
      sujet: "document",
      details: "Le document est illisible sur mobile.",
      email: undefined,
      documentUrl: "https://uldocs.tg/documents/1",
    });
  });
});
