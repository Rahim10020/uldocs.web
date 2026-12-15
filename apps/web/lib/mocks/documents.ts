import type {
  DocumentDetail,
  DocumentListItem,
  DocumentReaction,
  DocumentSearchParams,
  DocumentUpdatePayload,
  FormatDocument,
  Paginated,
  StatutDocument,
  TypeDocument,
  VoteDocument,
} from "shared";
import { normalizeSearchText } from "@/lib/search-text";
import { fileSizeInKiloOctets, getDocumentFormat } from "../document-upload";
import { getUeContext, getUeContextByName } from "./academic";
import { CURRENT_USER, MOCK_USERS } from "./users";

/**
 * Documents de démonstration.
 * Les UE, filières et facultés proviennent exclusivement du seed officiel.
 */

const BASE_UPLOAD = Date.UTC(2026, 9, 18, 9, 0, 0);
const DAY_MS = 86_400_000;
const DEFAULT_PAGE_SIZE = 20;
const MAX_PAGE_SIZE = 50;
const MOCK_FILE_URL = "/downloads/art-de-la-guerre-sun-tzu.pdf";

const INITIAL_FAVORITE_IDS = [1, 5, 12] as const;

/** Favoris de l'utilisateur courant (session simulée). */
const FAVORITE_IDS = new Set<number>(INITIAL_FAVORITE_IDS);

type MockReactionState = {
  votesUtiles: number;
  votesInutiles: number;
  votes: Map<number, VoteDocument>;
};

/** Réactions en mémoire, indexées par document. */
const MOCK_REACTIONS = new Map<number, MockReactionState>();

function getReactionState(documentId: number): MockReactionState {
  const existing = MOCK_REACTIONS.get(documentId);

  if (existing) {
    return existing;
  }

  const state: MockReactionState = {
    votesUtiles: 0,
    votesInutiles: 0,
    votes: new Map(),
  };

  MOCK_REACTIONS.set(documentId, state);

  return state;
}

/** Réinitialise les réactions (tests et session de démonstration). */
export function resetMockReactions(): void {
  MOCK_REACTIONS.clear();
}

/** Met à jour le statut éditorial d'un document mock. */
export function setMockDocumentStatus(
  id: number,
  statut: StatutDocument,
): boolean {
  const document = MOCK_DOCUMENTS.find((item) => item.id === id);

  if (!document) {
    return false;
  }

  document.statut = statut;

  return true;
}

/** Réaction de l'utilisateur courant pour un document. */
export function getMockReaction(documentId: number): DocumentReaction {
  const state = getReactionState(documentId);

  return {
    votesUtiles: state.votesUtiles,
    votesInutiles: state.votesInutiles,
    voteUtilisateur: state.votes.get(CURRENT_USER.id) ?? null,
  };
}

/** PUT /documents/:id/reaction — idempotent, `null` retire le vote. */
export function setMockReaction(
  documentId: number,
  valeur: VoteDocument | null,
): DocumentReaction | undefined {
  const document = MOCK_DOCUMENTS.find((item) => item.id === documentId);

  if (!document) {
    return undefined;
  }

  const state = getReactionState(documentId);
  const previous = state.votes.get(CURRENT_USER.id) ?? null;

  if (previous === "utile") {
    state.votesUtiles = Math.max(0, state.votesUtiles - 1);
  }

  if (previous === "inutile") {
    state.votesInutiles = Math.max(0, state.votesInutiles - 1);
  }

  state.votes.delete(CURRENT_USER.id);

  if (valeur === "utile") {
    state.votesUtiles += 1;
    state.votes.set(CURRENT_USER.id, valeur);
  }

  if (valeur === "inutile") {
    state.votesInutiles += 1;
    state.votes.set(CURRENT_USER.id, valeur);
  }

  return getMockReaction(documentId);
}

const TYPE_LABEL: Record<TypeDocument, string> = {
  cours: "cours",
  annale: "annale",
  corrige: "corrigé",
  td: "travaux dirigés",
  resume: "résumé",
  autre: "document",
};

type DocumentSpec = {
  ue: string;
  type: TypeDocument;
  annee: string;
  uploader: number;
  titre?: string;
  statut?: StatutDocument;
  format?: FormatDocument;
  fichierUrl?: string;
  tailleKo?: number;
  nbPages?: number;
};

const SPECS: DocumentSpec[] = [
  // Droit
  {
    ue: "Droit Civil",
    type: "annale",
    annee: "2024-2025",
    uploader: 1,
    titre: "Annale de Droit Civil — Session 1",
  },
  { ue: "Droit Civil", type: "cours", annee: "2025-2026", uploader: 0 },
  { ue: "Droit Civil", type: "td", annee: "2025-2026", uploader: 0 },
  { ue: "Droit Civil", type: "corrige", annee: "2024-2025", uploader: 1 },
  { ue: "Droit Pénal", type: "annale", annee: "2025-2026", uploader: 2 },
  {
    ue: "Droit Pénal",
    type: "cours",
    annee: "2024-2025",
    uploader: 0,
    statut: "en_attente",
  },
  { ue: "Procédure Civile", type: "annale", annee: "2023-2024", uploader: 1 },
  { ue: "Droit des Obligations", type: "td", annee: "2025-2026", uploader: 4 },
  {
    ue: "Droit Constitutionnel",
    type: "cours",
    annee: "2024-2025",
    uploader: 2,
  },
  {
    ue: "Droit Constitutionnel",
    type: "annale",
    annee: "2025-2026",
    uploader: 4,
  },
  {
    ue: "Droit Administratif",
    type: "annale",
    annee: "2025-2026",
    uploader: 3,
  },
  {
    ue: "Droit International Public",
    type: "cours",
    annee: "2024-2025",
    uploader: 2,
  },

  // Sciences
  { ue: "Algorithmique", type: "cours", annee: "2025-2026", uploader: 2 },
  { ue: "Algorithmique", type: "td", annee: "2025-2026", uploader: 3 },
  { ue: "Algorithmique", type: "annale", annee: "2024-2025", uploader: 3 },
  { ue: "Bases de Données", type: "cours", annee: "2025-2026", uploader: 2 },
  { ue: "Bases de Données", type: "td", annee: "2025-2026", uploader: 3 },
  { ue: "Réseaux", type: "annale", annee: "2024-2025", uploader: 4 },
  { ue: "Développement Web", type: "cours", annee: "2026-2027", uploader: 2 },
  { ue: "Développement Web", type: "td", annee: "2025-2026", uploader: 3 },

  // Économie et gestion
  { ue: "Microéconomie", type: "annale", annee: "2024-2025", uploader: 1 },
  { ue: "Microéconomie", type: "cours", annee: "2025-2026", uploader: 1 },
  { ue: "Macroéconomie", type: "cours", annee: "2024-2025", uploader: 1 },
  { ue: "Statistiques", type: "td", annee: "2025-2026", uploader: 1 },
  { ue: "Statistiques", type: "annale", annee: "2024-2025", uploader: 4 },
  { ue: "Économétrie", type: "cours", annee: "2025-2026", uploader: 2 },
  {
    ue: "Comptabilité Générale",
    type: "cours",
    annee: "2025-2026",
    uploader: 1,
  },
  { ue: "Comptabilité Générale", type: "td", annee: "2025-2026", uploader: 1 },
  { ue: "Audit Financier", type: "annale", annee: "2024-2025", uploader: 5 },
  { ue: "Fiscalité", type: "cours", annee: "2025-2026", uploader: 1 },

  // Polytechnique
  { ue: "Génie Logiciel", type: "cours", annee: "2025-2026", uploader: 2 },
  { ue: "Génie Logiciel", type: "td", annee: "2025-2026", uploader: 2 },
  {
    ue: "Architecture Logicielle",
    type: "cours",
    annee: "2025-2026",
    uploader: 2,
  },
  {
    ue: "Programmation Orientée Objet",
    type: "td",
    annee: "2024-2025",
    uploader: 3,
  },
  {
    ue: "Programmation Orientée Objet",
    type: "annale",
    annee: "2025-2026",
    uploader: 3,
  },
  { ue: "Gestion de Projet", type: "cours", annee: "2026-2027", uploader: 2 },
  { ue: "Machine Learning", type: "cours", annee: "2025-2026", uploader: 2 },
  { ue: "Deep Learning", type: "annale", annee: "2025-2026", uploader: 4 },

  // IUT
  {
    ue: "Comptabilité Analytique",
    type: "td",
    annee: "2025-2026",
    uploader: 5,
  },

  // Lettres
  { ue: "Grammaire Anglaise", type: "cours", annee: "2025-2026", uploader: 4 },
  { ue: "Traduction", type: "annale", annee: "2024-2025", uploader: 4 },

  // Santé et sciences humaines
  { ue: "Biochimie", type: "td", annee: "2025-2026", uploader: 5 },
  {
    ue: "Sociologie Générale",
    type: "annale",
    annee: "2025-2026",
    uploader: 6,
  },

  // Uploads récents de l'utilisateur courant
  {
    ue: "Réseaux",
    type: "cours",
    annee: "2026-2027",
    uploader: 0,
    statut: "en_attente",
  },
  {
    ue: "Réseaux",
    type: "resume",
    annee: "2025-2026",
    uploader: 1,
    titre: "Schéma de réseau — Fiche de révision",
    format: "image",
    fichierUrl: "/images/doc.png",
    tailleKo: 320,
    nbPages: 1,
  },
];

/** PRNG déterministe : mêmes métriques à chaque exécution. */
function mulberry32(seed: number): () => number {
  let value = seed;

  return () => {
    value |= 0;
    value = (value + 0x6d2b79f5) | 0;
    let t = Math.imul(value ^ (value >>> 15), 1 | value);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function defaultTitle(spec: DocumentSpec): string {
  switch (spec.type) {
    case "annale":
      return `Annale ${spec.ue} — ${spec.annee}`;
    case "corrige":
      return `Corrigé ${spec.ue} — ${spec.annee}`;
    case "cours":
      return `Cours de ${spec.ue}`;
    case "td":
      return `TD ${spec.ue}`;
    case "resume":
      return `Résumé — ${spec.ue}`;
    default:
      return spec.ue;
  }
}

function buildDocuments(): DocumentDetail[] {
  return SPECS.map((spec, index) => {
    const context = getUeContextByName(spec.ue);

    if (!context) {
      throw new Error(`UE inconnue dans les mocks : ${spec.ue}`);
    }

    const random = mulberry32(index + 1);
    const uploader = MOCK_USERS[spec.uploader] ?? CURRENT_USER;
    const nbVues = 80 + Math.floor(random() * 4200);
    const nbTelechargements = Math.min(nbVues, 15 + Math.floor(random() * 800));
    const tailleKo = 250 + Math.floor(random() * 7500);
    const nbPages = 6 + Math.floor(random() * 110);

    const dateUpload = new Date(
      BASE_UPLOAD - index * 1.6 * DAY_MS,
    ).toISOString();

    return {
      id: index + 1,
      titre: spec.titre ?? defaultTitle(spec),
      description: `Support de ${TYPE_LABEL[spec.type]} pour l'UE « ${context.ue.nom} », année académique ${spec.annee}.`,
      type: spec.type,
      format: spec.format ?? "pdf",
      anneeAcademique: spec.annee,
      fichierUrl: spec.fichierUrl ?? MOCK_FILE_URL,
      tailleKo: spec.tailleKo ?? tailleKo,
      nbPages: spec.nbPages ?? nbPages,
      langue: "fr",
      nbVues,
      nbTelechargements,
      noteMoyenne: Math.round((3 + random() * 2) * 100) / 100,
      estFavori: FAVORITE_IDS.has(index + 1),
      dateUpload,
      dateMiseAJour: dateUpload,
      statut: spec.statut ?? "valide",
      ue: { id: context.ue.id, nom: context.ue.nom },
      niveau: context.niveau.nom,
      semestre: context.semestre.nom,
      filiere: { id: context.filiere.id, nom: context.filiere.nom },
      faculte: {
        id: context.faculte.id,
        nom: context.faculte.nom,
        categorie: context.faculte.categorie,
        code: context.faculte.code,
      },
      uploader: { id: uploader.id, nom: uploader.nom },
      enseignant: null,
      tags: [],
      reaction: {
        votesUtiles: 0,
        votesInutiles: 0,
        voteUtilisateur: null,
      },
      retrait: null,
    };
  });
}

export const MOCK_DOCUMENTS: DocumentDetail[] = buildDocuments();

/** Réinitialise les documents créés pendant les tests ou une démo. */
export function resetMockDocuments(): void {
  MOCK_DOCUMENTS.splice(0, MOCK_DOCUMENTS.length, ...buildDocuments());
  FAVORITE_IDS.clear();
  for (const id of INITIAL_FAVORITE_IDS) {
    FAVORITE_IDS.add(id);
  }
  resetMockReactions();
}

export type CreateMockDocumentInput = {
  titre: string;
  type: TypeDocument;
  ueId: number;
  anneeAcademique: string;
  nbPages?: number | null;
  fichier: File;
  uploader: { id: number; nom: string };
};

/** Crée un document `en_attente` comme le ferait `POST /documents`. */
export function createMockDocument({
  titre,
  type,
  ueId,
  anneeAcademique,
  nbPages,
  fichier,
  uploader,
}: CreateMockDocumentInput): DocumentDetail {
  const context = getUeContext(ueId);
  const format: FormatDocument | null = getDocumentFormat(fichier);

  if (!context) {
    throw new Error(`UE inconnue dans les mocks : ${ueId}`);
  }

  if (!format) {
    throw new Error(`Format de fichier non accepté : ${fichier.name}`);
  }

  const id =
    MOCK_DOCUMENTS.reduce((max, document) => Math.max(max, document.id), 0) + 1;
  const now = new Date().toISOString();
  const document: DocumentDetail = {
    id,
    titre: titre.trim(),
    description: null,
    type,
    format,
    anneeAcademique,
    fichierUrl: MOCK_FILE_URL,
    tailleKo: fileSizeInKiloOctets(fichier.size),
    nbPages: nbPages ?? (format === "image" ? 1 : null),
    langue: "fr",
    nbVues: 0,
    nbTelechargements: 0,
    noteMoyenne: 0,
    estFavori: false,
    dateUpload: now,
    dateMiseAJour: now,
    statut: "en_attente",
    ue: { id: context.ue.id, nom: context.ue.nom },
    niveau: context.niveau.nom,
    semestre: context.semestre.nom,
    filiere: { id: context.filiere.id, nom: context.filiere.nom },
    faculte: {
      id: context.faculte.id,
      nom: context.faculte.nom,
      categorie: context.faculte.categorie,
      code: context.faculte.code,
    },
    uploader,
    enseignant: null,
    tags: [],
    reaction: {
      votesUtiles: 0,
      votesInutiles: 0,
      voteUtilisateur: null,
    },
    retrait: null,
  };

  MOCK_DOCUMENTS.push(document);

  return document;
}

export function toDocumentListItem(doc: DocumentDetail): DocumentListItem {
  return {
    id: doc.id,
    titre: doc.titre,
    description: doc.description,
    type: doc.type,
    format: doc.format,
    nbPages: doc.nbPages,
    anneeAcademique: doc.anneeAcademique,
    fichierUrl: doc.fichierUrl,
    nbVues: doc.nbVues,
    nbTelechargements: doc.nbTelechargements,
    noteMoyenne: doc.noteMoyenne,
    statut: doc.statut,
    estFavori: FAVORITE_IDS.has(doc.id),
    dateUpload: doc.dateUpload,
    ue: doc.ue,
    niveau: doc.niveau,
    semestre: doc.semestre,
    filiere: doc.filiere,
    faculte: doc.faculte,
    uploader: doc.uploader,
  };
}

export function getMockDocument(id: number): DocumentDetail | undefined {
  const document = MOCK_DOCUMENTS.find((doc) => doc.id === id);

  return document
    ? {
        ...document,
        estFavori: FAVORITE_IDS.has(document.id),
        reaction: getMockReaction(document.id),
      }
    : undefined;
}

/** POST/DELETE /documents/:id/favorite — idempotent. */
export function setMockFavorite(id: number, estFavori: boolean): boolean {
  if (!MOCK_DOCUMENTS.some((doc) => doc.id === id)) {
    return false;
  }

  if (estFavori) {
    FAVORITE_IDS.add(id);
  } else {
    FAVORITE_IDS.delete(id);
  }

  return true;
}

/** PATCH /documents/:id — met à jour les métadonnées d'un document mocké. */
export function updateMockDocument(
  id: number,
  payload: DocumentUpdatePayload,
): DocumentDetail | undefined {
  const document = MOCK_DOCUMENTS.find((doc) => doc.id === id);

  if (!document) {
    return undefined;
  }

  if (payload.ueId !== undefined) {
    const context = getUeContext(payload.ueId);

    if (!context) {
      throw new Error(`UE inconnue dans les mocks : ${payload.ueId}`);
    }

    document.ue = { id: context.ue.id, nom: context.ue.nom };
    document.niveau = context.niveau.nom;
    document.semestre = context.semestre.nom;
    document.filiere = { id: context.filiere.id, nom: context.filiere.nom };
    document.faculte = {
      id: context.faculte.id,
      nom: context.faculte.nom,
      categorie: context.faculte.categorie,
      code: context.faculte.code,
    };
  }

  if (payload.titre !== undefined) {
    document.titre = payload.titre.trim();
  }

  if (payload.description !== undefined) {
    document.description = payload.description?.trim() || null;
  }

  if (payload.type !== undefined) {
    document.type = payload.type;
  }

  if (payload.anneeAcademique !== undefined) {
    document.anneeAcademique = payload.anneeAcademique;
  }

  if (payload.langue !== undefined) {
    document.langue = payload.langue;
  }

  if (payload.nbPages !== undefined) {
    document.nbPages = payload.nbPages;
  }

  document.dateMiseAJour = new Date().toISOString();

  return getMockDocument(id);
}

/** DELETE /documents/:id — supprime un document mocké et son état associé. */
export function deleteMockDocument(id: number): boolean {
  const index = MOCK_DOCUMENTS.findIndex((doc) => doc.id === id);

  if (index < 0) {
    return false;
  }

  MOCK_DOCUMENTS.splice(index, 1);
  FAVORITE_IDS.delete(id);
  MOCK_REACTIONS.delete(id);

  return true;
}

/** POST /documents/:id/download — incrémente le compteur et renvoie le fichier. */
export function recordMockDownload(id: number): string | undefined {
  const document = MOCK_DOCUMENTS.find((doc) => doc.id === id);

  if (!document) {
    return undefined;
  }

  document.nbTelechargements += 1;

  return document.fichierUrl;
}

function relevance(doc: DocumentDetail, query: string): number {
  let score = 0;

  if (normalizeSearchText(doc.titre).includes(query)) {
    score += 3;
  }

  if (normalizeSearchText(doc.ue.nom).includes(query)) {
    score += 2;
  }

  if (doc.description && normalizeSearchText(doc.description).includes(query)) {
    score += 1;
  }

  return score;
}

function compare(
  a: DocumentDetail,
  b: DocumentDetail,
  params: DocumentSearchParams,
): number {
  const tri = params.tri ?? (params.q ? "pertinence" : "recent");

  switch (tri) {
    case "populaire":
      return b.nbTelechargements - a.nbTelechargements || b.id - a.id;
    case "mieux_note":
      return b.noteMoyenne - a.noteMoyenne || b.id - a.id;
    case "pertinence": {
      const query = normalizeSearchText(params.q ?? "");
      return (
        relevance(b, query) - relevance(a, query) ||
        b.dateUpload.localeCompare(a.dateUpload) ||
        b.id - a.id
      );
    }
    default:
      return b.dateUpload.localeCompare(a.dateUpload) || b.id - a.id;
  }
}

function paginate(
  documents: DocumentDetail[],
  page: number,
  pageSize: number,
): Paginated<DocumentListItem> {
  const safePage = Math.max(1, page);
  const safeSize = Math.min(MAX_PAGE_SIZE, Math.max(1, pageSize));
  const start = (safePage - 1) * safeSize;

  return {
    data: documents.slice(start, start + safeSize).map(toDocumentListItem),
    total: documents.length,
    page: safePage,
    pageSize: safeSize,
  };
}

/** GET /documents — uniquement les documents validés. */
export function searchMockDocuments(
  params: DocumentSearchParams = {},
): Paginated<DocumentListItem> {
  const query = params.q ? normalizeSearchText(params.q) : "";

  let results = MOCK_DOCUMENTS.filter((doc) => doc.statut === "valide");

  if (query) {
    results = results.filter((doc) => relevance(doc, query) > 0);
  }

  if (params.faculteId !== undefined) {
    results = results.filter((doc) => doc.faculte.id === params.faculteId);
  }

  if (params.filiereId !== undefined) {
    results = results.filter((doc) => doc.filiere.id === params.filiereId);
  }

  if (params.niveau !== undefined) {
    results = results.filter((doc) => doc.niveau === params.niveau);
  }

  if (params.semestre !== undefined) {
    results = results.filter((doc) => doc.semestre === params.semestre);
  }

  if (params.ueId !== undefined) {
    results = results.filter((doc) => doc.ue.id === params.ueId);
  }

  if (params.type !== undefined) {
    results = results.filter((doc) => doc.type === params.type);
  }

  if (params.format !== undefined) {
    results = results.filter((doc) => doc.format === params.format);
  }

  if (params.anneeAcademique !== undefined) {
    results = results.filter(
      (doc) => doc.anneeAcademique === params.anneeAcademique,
    );
  }

  results = [...results].sort((a, b) => compare(a, b, params));

  return paginate(
    results,
    params.page ?? 1,
    params.pageSize ?? DEFAULT_PAGE_SIZE,
  );
}

/** GET /documents/mine — tous les documents de l'utilisateur, quel que soit le statut. */
export function listMockDocumentsByUploader(
  uploaderId: number,
  page = 1,
  pageSize = DEFAULT_PAGE_SIZE,
): Paginated<DocumentListItem> {
  const results = MOCK_DOCUMENTS.filter(
    (doc) => doc.uploader.id === uploaderId,
  ).sort((a, b) => b.dateUpload.localeCompare(a.dateUpload));

  return paginate(results, page, pageSize);
}

/** GET /users/:id/documents — documents validés publiés par un utilisateur. */
export function listMockPublicDocumentsByUploader(
  uploaderId: number,
  page = 1,
  pageSize = DEFAULT_PAGE_SIZE,
): Paginated<DocumentListItem> {
  const results = MOCK_DOCUMENTS.filter(
    (doc) => doc.uploader.id === uploaderId && doc.statut === "valide",
  ).sort((a, b) => b.dateUpload.localeCompare(a.dateUpload));

  return paginate(results, page, pageSize);
}

/** GET /documents/favorites — favoris validés de l'utilisateur courant. */
export function listMockFavoriteDocuments(
  page = 1,
  pageSize = DEFAULT_PAGE_SIZE,
): Paginated<DocumentListItem> {
  const results = MOCK_DOCUMENTS.filter(
    (doc) => doc.statut === "valide" && FAVORITE_IDS.has(doc.id),
  ).sort((a, b) => b.dateUpload.localeCompare(a.dateUpload));

  return paginate(results, page, pageSize);
}

/** GET /moderation/documents — file de validation, du plus ancien au plus récent. */
export function listMockPendingDocuments(
  page = 1,
  pageSize = 10,
): Paginated<DocumentListItem> {
  const results = MOCK_DOCUMENTS.filter(
    (doc) => doc.statut === "en_attente",
  ).sort((a, b) => a.dateUpload.localeCompare(b.dateUpload) || a.id - b.id);

  return paginate(results, page, pageSize);
}
