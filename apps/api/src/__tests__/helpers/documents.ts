import type { DocumentDetail } from "shared";

/** Document complet réaliste pour les tests de routes. */
export function makeDocument(
  overrides: Partial<DocumentDetail> = {},
): DocumentDetail {
  return {
    id: 7,
    titre: "Annale de Droit Civil",
    description: null,
    type: "annale",
    format: "pdf",
    nbPages: 12,
    anneeAcademique: "2024-2025",
    fichierUrl: `http://localhost:4000/files/documents/${"a".repeat(43)}.pdf`,
    nbVues: 10,
    nbTelechargements: 3,
    noteMoyenne: 0,
    statut: "valide",
    estFavori: false,
    dateUpload: "2026-12-01T10:00:00.000Z",
    ue: { id: 5, nom: "Droit Civil" },
    niveau: "L1",
    semestre: "S1",
    filiere: { id: 2, nom: "Droit Privé" },
    faculte: {
      id: 1,
      nom: "Faculté de Droit",
      categorie: "faculte",
      code: "FDD",
    },
    uploader: { id: 999, nom: "Ama Mensah" },
    tailleKo: 240,
    langue: "fr",
    dateMiseAJour: "2026-12-01T10:00:00.000Z",
    enseignant: null,
    tags: [],
    reaction: { votesUtiles: 0, votesInutiles: 0, voteUtilisateur: null },
    retrait: null,
    ...overrides,
  };
}
