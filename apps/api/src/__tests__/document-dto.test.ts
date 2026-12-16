import { describe, expect, it } from "vitest";
import {
  type DocumentDetailRow,
  toDocumentDetail,
} from "../utils/document-dto.js";

const REACTION = { votesUtiles: 0, votesInutiles: 0, voteUtilisateur: null };

function row(overrides: Partial<DocumentDetailRow> = {}): DocumentDetailRow {
  return {
    id: 7,
    titre: "Annale de Droit Civil",
    description: null,
    type: "annale",
    format: "pdf",
    nbPages: 12,
    anneeAcademique: "2024-2025",
    fichierUrl: "documents/fichier.pdf",
    nbVues: 0,
    nbTelechargements: 0,
    noteMoyenne: 0,
    statut: "valide",
    dateUpload: new Date("2026-12-01T10:00:00.000Z"),
    ue: {
      id: 5,
      nom: "Droit Civil",
      semestre: {
        nom: "S1",
        niveau: {
          nom: "L1",
          filiere: {
            id: 2,
            nom: "Droit Privé",
            faculte: {
              id: 1,
              nom: "Faculté de Droit",
              categorie: "faculte",
              code: "FDD",
            },
          },
        },
      },
    },
    uploader: { id: 999, nom: "Ama Mensah" },
    tailleKo: 240,
    langue: "fr",
    dateMiseAJour: new Date("2026-12-02T10:00:00.000Z"),
    enseignant: null,
    tags: [],
    ...overrides,
  };
}

describe("toDocumentDetail — retrait", () => {
  it("vaut null pour un document qui n'est pas retiré", () => {
    const detail = toDocumentDetail(row(), false, REACTION, {
      raison: "Ancienne raison",
      dateAction: new Date("2026-12-05T10:00:00.000Z"),
    });

    expect(detail.retrait).toBeNull();
  });

  it("donne la raison et la date de la dernière action de retrait", () => {
    const detail = toDocumentDetail(
      row({ statut: "retire" }),
      false,
      REACTION,
      {
        raison: "Contenu protégé par le droit d'auteur.",
        dateAction: new Date("2026-12-10T09:00:00.000Z"),
      },
    );

    expect(detail.retrait).toEqual({
      raison: "Contenu protégé par le droit d'auteur.",
      date: "2026-12-10T09:00:00.000Z",
    });
  });

  it("retombe sur la date de mise à jour sans trace de modération", () => {
    const detail = toDocumentDetail(row({ statut: "retire" }), false, REACTION);

    expect(detail.retrait).toEqual({
      raison: null,
      date: "2026-12-02T10:00:00.000Z",
    });
  });
});
