import type {
  AdminSettings,
  DocumentDetail,
  DocumentListItem,
  FaculteTree,
  Utilisateur,
} from "shared";

export function userFixture(overrides: Partial<Utilisateur> = {}): Utilisateur {
  return {
    id: 1,
    nom: "Aminata Diop",
    email: "aminata.diop@etu.ul.edu",
    avatarUrl: null,
    role: "etudiant",
    statut: "actif",
    faculteId: 1,
    filiereId: 1,
    niveauId: 1,
    emailVerifie: true,
    points: 42,
    dateInscription: "2025-09-01T10:00:00.000Z",
    derniereConnexion: "2026-01-15T08:30:00.000Z",
    ...overrides,
  };
}

export function documentFixture(
  overrides: Partial<DocumentDetail> = {},
): DocumentDetail {
  return {
    id: 12,
    titre: "Algèbre linéaire — espaces vectoriels",
    description: "Cours complet du semestre 1.",
    type: "cours",
    format: "pdf",
    nbPages: 42,
    anneeAcademique: "2025-2026",
    fichierUrl: "https://files.example.test/algebre.pdf",
    nbVues: 128,
    nbTelechargements: 34,
    noteMoyenne: 4.5,
    statut: "valide",
    estFavori: false,
    dateUpload: "2025-10-02T09:00:00.000Z",
    ue: { id: 7, nom: "Algèbre 1" },
    niveau: "L1",
    semestre: "S1",
    filiere: { id: 1, nom: "Mathématiques et informatique" },
    faculte: {
      id: 1,
      nom: "Faculté des sciences et techniques",
      categorie: "faculte",
      code: "FST",
    },
    uploader: { id: 1, nom: "Aminata Diop" },
    tailleKo: 1024,
    langue: "fr",
    dateMiseAJour: "2025-10-03T09:00:00.000Z",
    enseignant: { id: 4, nom: "Pr. Ndiaye" },
    tags: [{ id: 2, nom: "algèbre" }],
    reaction: {
      votesUtiles: 12,
      votesInutiles: 1,
      voteUtilisateur: null,
    },
    retrait: null,
    ...overrides,
  };
}

export function documentListItemFixture(
  overrides: Partial<DocumentListItem> = {},
): DocumentListItem {
  const {
    tailleKo: _tailleKo,
    langue: _langue,
    ...listFields
  } = documentFixture();
  void _tailleKo;
  void _langue;

  return { ...listFields, ...overrides };
}

export function facultyTreeFixture(
  overrides: Partial<FaculteTree> = {},
): FaculteTree {
  return {
    id: 1,
    nom: "Faculté des sciences et techniques",
    code: "FST",
    categorie: "faculte",
    description: null,
    createdAt: "2024-01-01T00:00:00.000Z",
    filieres: [
      {
        id: 1,
        nom: "Mathématiques et informatique",
        code: "MI",
        faculteId: 1,
        createdAt: "2024-01-01T00:00:00.000Z",
        niveaux: [
          {
            id: 1,
            nom: "L1",
            ordre: 1,
            filiereId: 1,
            semestres: [
              {
                id: 1,
                nom: "S1",
                ordre: 1,
                niveauId: 1,
                ues: [
                  {
                    id: 7,
                    nom: "Algèbre 1",
                    code: "ALG1",
                    aliases: null,
                    semestreId: 1,
                    createdAt: "2024-01-01T00:00:00.000Z",
                  },
                ],
              },
              {
                id: 2,
                nom: "S2",
                ordre: 2,
                niveauId: 1,
                ues: [],
              },
            ],
          },
          {
            id: 2,
            nom: "L2",
            ordre: 2,
            filiereId: 1,
            semestres: [{ id: 3, nom: "S3", ordre: 3, niveauId: 2, ues: [] }],
          },
        ],
      },
    ],
    ...overrides,
  };
}

export function adminSettingsFixture(
  overrides: Partial<AdminSettings> = {},
): AdminSettings {
  return {
    contactName: "Support UL",
    contactEmail: "support@ul.edu",
    maxUploadSizeMb: 20,
    allowedFormats: ["pdf", "docx", "pptx", "image"],
    registrationsEnabled: true,
    maintenanceMode: false,
    manualDocumentValidation: true,
    adminNotifications: {
      newReports: true,
      newDocuments: true,
      userRegistrations: false,
    },
    ...overrides,
  };
}
