import { describe, expect, it } from "vitest";
import {
  buildCopyrightReportFormData,
  COPYRIGHT_PROOF_MAX_BYTES,
  copyrightReportSchema,
  isHttpUrl,
  toCopyrightReportPayload,
  validateCopyrightProof,
} from "@/lib/copyright";

const validValues = {
  nomComplet: "Awa Diallo",
  email: "awa@ul.tg",
  documentUrl: "https://uldocs.com/documents/42",
  titreDocument: "Cours de droit constitutionnel",
  message:
    "Ce document a été publié sans mon autorisation, je demande son retrait.",
  certification: true,
};

function fileLike(name: string, size = 1024, type = "application/pdf"): File {
  return { name, size, type, lastModified: 1 } as File;
}

describe("formulaire de retrait pour droit d'auteur", () => {
  it("accepte une demande complète et valide", () => {
    const result = copyrightReportSchema.safeParse(validValues);

    expect(result.success).toBe(true);
  });

  it("accepte n'importe quel domaine HTTP(S)", () => {
    for (const documentUrl of [
      "https://uldocs.com/documents/42",
      "http://uldocs.com/documents/42",
      "https://bit.ly/abc123",
      "https://cdn.example.com/fichiers/cours.pdf",
    ]) {
      const result = copyrightReportSchema.safeParse({
        ...validValues,
        documentUrl,
      });

      expect(result.success).toBe(true);
    }
  });

  it("refuse une URL qui n'est pas HTTP(S)", () => {
    for (const documentUrl of [
      "ftp://uldocs.com/documents/42",
      "javascript:alert(1)",
      "uldocs.com/documents/42",
      "pas une url",
    ]) {
      const result = copyrightReportSchema.safeParse({
        ...validValues,
        documentUrl,
      });

      expect(result.success).toBe(false);
      expect(result.error?.issues[0]?.path).toEqual(["documentUrl"]);
    }
  });

  it("refuse un message trop court", () => {
    const result = copyrightReportSchema.safeParse({
      ...validValues,
      message: "Retirez-le.",
    });

    expect(result.success).toBe(false);
    expect(result.error?.issues[0]?.path).toEqual(["message"]);
  });

  it("exige la certification", () => {
    const result = copyrightReportSchema.safeParse({
      ...validValues,
      certification: false,
    });

    expect(result.success).toBe(false);
    expect(result.error?.issues[0]?.path).toEqual(["certification"]);
  });

  it("retire les espaces superflus des champs texte", () => {
    const result = copyrightReportSchema.parse({
      ...validValues,
      nomComplet: "  Awa Diallo  ",
      titreDocument: "  Cours de droit  ",
    });

    expect(result.nomComplet).toBe("Awa Diallo");
    expect(result.titreDocument).toBe("Cours de droit");
  });

  it("détecte les URL HTTP(S) valides", () => {
    expect(isHttpUrl("https://uldocs.com")).toBe(true);
    expect(isHttpUrl("http://uldocs.com")).toBe(true);
    expect(isHttpUrl("ftp://uldocs.com")).toBe(false);
    expect(isHttpUrl("pas une url")).toBe(false);
  });
});

describe("preuve de propriété", () => {
  it("accepte un PDF, un JPG et un PNG", () => {
    expect(validateCopyrightProof(fileLike("preuve.pdf"))).toBeNull();
    expect(validateCopyrightProof(fileLike("preuve.jpg"))).toBeNull();
    expect(validateCopyrightProof(fileLike("preuve.png"))).toBeNull();
  });

  it("refuse un format non accepté", () => {
    expect(validateCopyrightProof(fileLike("preuve.docx"))).toContain(
      "Formats acceptés",
    );
  });

  it("refuse un fichier vide ou trop volumineux", () => {
    expect(validateCopyrightProof(fileLike("preuve.pdf", 0))).toContain("vide");
    expect(
      validateCopyrightProof(
        fileLike("preuve.pdf", COPYRIGHT_PROOF_MAX_BYTES + 1),
      ),
    ).toContain("10 Mo");
  });
});

describe("payload de la demande de retrait", () => {
  it("construit un FormData avec les champs texte et la certification", () => {
    const values = copyrightReportSchema.parse(validValues);
    const formData = buildCopyrightReportFormData(values, null);

    expect(formData.get("nomComplet")).toBe(validValues.nomComplet);
    expect(formData.get("email")).toBe(validValues.email);
    expect(formData.get("documentUrl")).toBe(validValues.documentUrl);
    expect(formData.get("titreDocument")).toBe(validValues.titreDocument);
    expect(formData.get("message")).toBe(validValues.message);
    expect(formData.get("certification")).toBe("true");
    expect(formData.get("preuve")).toBeNull();
  });

  it("ajoute la preuve facultative au FormData", () => {
    const values = copyrightReportSchema.parse(validValues);
    const proof = new File(["contenu"], "preuve.pdf", {
      type: "application/pdf",
    });
    const formData = buildCopyrightReportFormData(values, proof);

    expect(formData.get("preuve")).toBe(proof);
  });

  it("produit le payload texte attendu par l'API", () => {
    const values = copyrightReportSchema.parse(validValues);

    expect(toCopyrightReportPayload(values)).toEqual({
      nomComplet: validValues.nomComplet,
      email: validValues.email,
      documentUrl: validValues.documentUrl,
      titreDocument: validValues.titreDocument,
      message: validValues.message,
      certification: true,
    });
  });
});
