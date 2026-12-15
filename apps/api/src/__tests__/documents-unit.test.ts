import { describe, expect, it } from "vitest";
import { likePattern } from "../services/documents-store.js";
import {
  DEFAULT_SETTINGS,
  mergeSettings,
} from "../services/settings-service.js";
import {
  contentDisposition,
  detectDocumentFile,
  sizeInKo,
} from "../utils/document-file.js";

const zip = (entry: string) =>
  Buffer.concat([Buffer.from([0x50, 0x4b, 0x03, 0x04]), Buffer.from(entry)]);

describe("detectDocumentFile", () => {
  it.each([
    [Buffer.from("%PDF-1.4 ..."), "pdf", "pdf"],
    [Buffer.from([0xff, 0xd8, 0xff, 0xe0]), "image", "jpg"],
    [
      Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
      "image",
      "png",
    ],
    [zip("...[Content_Types].xml...word/document.xml..."), "docx", "docx"],
    [zip("...ppt/presentation.xml..."), "pptx", "pptx"],
  ])("reconnaît %#", (buffer, format, extension) => {
    expect(detectDocumentFile(buffer)).toMatchObject({ format, extension });
  });

  it.each([
    Buffer.from("<html><script>alert(1)</script>"),
    zip("xl/workbook.xml"),
    Buffer.from("GIF89a"),
    Buffer.alloc(0),
  ])("refuse un contenu non pris en charge (%#)", (buffer) => {
    expect(detectDocumentFile(buffer)).toBeNull();
  });
});

describe("sizeInKo", () => {
  it("arrondit au Ko, avec au moins 1 Ko", () => {
    expect(sizeInKo(10)).toBe(1);
    expect(sizeInKo(2048)).toBe(2);
  });
});

describe("contentDisposition", () => {
  it("retire les caractères interdits dans un nom de fichier", () => {
    expect(contentDisposition("attachment", 'TD n°1 : "a/b"', "pdf")).toBe(
      "attachment; filename=\"TD n_1 a b.pdf\"; filename*=UTF-8''TD%20n%C2%B01%20a%20b.pdf",
    );
  });
});

describe("likePattern", () => {
  it("échappe les jokers SQL pour une recherche littérale", () => {
    expect(likePattern("100%_ok\\")).toBe("%100\\%\\_ok\\\\%");
  });
});

describe("mergeSettings", () => {
  it("renvoie les valeurs par défaut sans ligne enregistrée", () => {
    expect(mergeSettings([])).toEqual(DEFAULT_SETTINGS);
  });

  it("applique les valeurs valides et ignore les invalides ou inconnues", () => {
    const settings = mergeSettings([
      { cle: "maxUploadSizeMb", valeur: 50 },
      { cle: "manualDocumentValidation", valeur: false },
      { cle: "allowedFormats", valeur: ["pdf", "exe"] },
      { cle: "registrationsEnabled", valeur: "non" },
      { cle: "cleInconnue", valeur: true },
      { cle: "adminNotifications", valeur: { newReports: false } },
    ]);

    expect(settings).toEqual({
      ...DEFAULT_SETTINGS,
      maxUploadSizeMb: 50,
      manualDocumentValidation: false,
      adminNotifications: {
        ...DEFAULT_SETTINGS.adminNotifications,
        newReports: false,
      },
    });
  });

  it("refuse une taille au-delà du plafond absolu", () => {
    expect(
      mergeSettings([{ cle: "maxUploadSizeMb", valeur: 5000 }]).maxUploadSizeMb,
    ).toBe(20);
  });

  it("ne partage pas l'objet par défaut", () => {
    mergeSettings([]).allowedFormats.push("pdf");
    expect(DEFAULT_SETTINGS.allowedFormats).toHaveLength(4);
  });
});
