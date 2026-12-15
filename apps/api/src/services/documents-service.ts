import type {
  DecisionDocument,
  DocumentDetail,
  DocumentListItem,
  DocumentReaction,
  MotifSignalement,
  Paginated,
  PublicUserProfile,
  Role,
  Signalement,
  StatutDocument,
  VoteDocument,
} from "shared";
import { documentDownloadUrl } from "../utils/document-dto.js";
import { detectDocumentFile, sizeInKo } from "../utils/document-file.js";
import {
  conflict,
  forbidden,
  HttpError,
  validationError,
} from "../utils/http-error.js";
import { generateToken } from "../utils/tokens.js";
import { avatarPublicUrl } from "../utils/utilisateur.js";
import type { DocumentPatch, Page, SearchFilters } from "./documents-store.js";
import * as store from "./documents-store.js";
import { getSettings } from "./settings-service.js";
import { deleteObjectQuietly, putObject } from "./storage.js";

export type Viewer = { id: number; role: Role } | null;

export const notFound = () =>
  new HttpError(404, "NOT_FOUND", "Document introuvable.");

const isStaff = (viewer: Viewer) =>
  viewer?.role === "moderateur" || viewer?.role === "admin";

/**
 * Un document validé est public. Les autres statuts (en attente, signalé,
 * retiré) ne sont visibles que par l'auteur, les modérateurs et les admins.
 */
export function canView(
  document: { uploaderId: number; statut: StatutDocument },
  viewer: Viewer,
): boolean {
  return (
    document.statut === "valide" ||
    viewer?.id === document.uploaderId ||
    isStaff(viewer)
  );
}

/** Modifier ou supprimer : auteur ou administrateur. */
export function canEdit(
  document: { uploaderId: number },
  viewer: Viewer,
): boolean {
  return viewer?.id === document.uploaderId || viewer?.role === "admin";
}

function paginated(
  result: store.PageResult,
  { page, pageSize }: Page,
): Paginated<DocumentListItem> {
  return { data: result.items, total: result.total, page, pageSize };
}

/** Document visible par ce lecteur, sinon `404` (jamais `403` : pas de fuite). */
async function visibleMeta(
  id: number,
  viewer: Viewer,
): Promise<store.DocumentMeta> {
  const meta = await store.findDocumentMeta(id);

  if (!meta || !canView(meta, viewer)) {
    throw notFound();
  }

  return meta;
}

/* ---------- Lecture ---------- */

export async function searchDocuments(
  filters: SearchFilters,
  page: Page,
  viewer: Viewer,
): Promise<Paginated<DocumentListItem>> {
  return paginated(
    await store.searchDocuments(filters, page, viewer?.id ?? null),
    page,
  );
}

/**
 * Détail d'un document. Chaque consultation d'un document validé par une
 * autre personne que son auteur compte une vue.
 */
export async function getDocument(
  id: number,
  viewer: Viewer,
): Promise<DocumentDetail> {
  const document = await store.findDocumentDetail(id, viewer?.id ?? null);

  if (
    !document ||
    !canView(
      { uploaderId: document.uploader.id, statut: document.statut },
      viewer,
    )
  ) {
    throw notFound();
  }

  if (document.statut === "valide" && viewer?.id !== document.uploader.id) {
    await store.incrementViews(id);
    return { ...document, nbVues: document.nbVues + 1 };
  }

  return document;
}

export async function listMyDocuments(
  userId: number,
  page: Page,
): Promise<Paginated<DocumentListItem>> {
  return paginated(
    await store.listUploaderDocuments(userId, false, page, userId),
    page,
  );
}

export async function listFavorites(
  userId: number,
  page: Page,
): Promise<Paginated<DocumentListItem>> {
  return paginated(await store.listFavoriteDocuments(userId, page), page);
}

export async function getPublicProfile(id: number): Promise<PublicUserProfile> {
  const profile = await store.getPublicProfile(id);

  if (!profile) {
    throw new HttpError(404, "NOT_FOUND", "Utilisateur introuvable.");
  }

  const { avatarKey, ...rest } = profile;
  return {
    id: rest.id,
    nom: rest.nom,
    avatarUrl: avatarPublicUrl(avatarKey),
    faculteId: rest.faculteId,
    filiereId: rest.filiereId,
    niveauId: rest.niveauId,
    points: rest.points,
    stats: rest.stats,
    rank: rest.rank,
  };
}

export async function listPublicDocuments(
  uploaderId: number,
  page: Page,
  viewer: Viewer,
): Promise<Paginated<DocumentListItem>> {
  if (!(await store.publicUserExists(uploaderId))) {
    throw new HttpError(404, "NOT_FOUND", "Utilisateur introuvable.");
  }

  return paginated(
    await store.listUploaderDocuments(
      uploaderId,
      true,
      page,
      viewer?.id ?? null,
    ),
    page,
  );
}

/* ---------- Upload ---------- */

export type UploadFields = {
  titre: string;
  description: string | null;
  type: store.NewDocument["type"];
  ueId: number;
  enseignantId: number | null;
  anneeAcademique: string;
  langue: string;
  nbPages: number | null;
};

async function assertReferences(fields: {
  ueId?: number;
  enseignantId?: number | null;
}): Promise<void> {
  if (fields.ueId !== undefined && !(await store.ueExists(fields.ueId))) {
    throw validationError("Cette UE n'existe pas.");
  }

  if (
    fields.enseignantId !== undefined &&
    fields.enseignantId !== null &&
    !(await store.enseignantExists(fields.enseignantId))
  ) {
    throw validationError("Cet enseignant n'existe pas.");
  }
}

/**
 * `POST /documents`. La taille maximale est appliquée à la réception
 * (multer) ; ici : format réel du fichier, formats autorisés, références.
 */
export async function createDocument(
  uploaderId: number,
  fields: UploadFields,
  file: Buffer,
): Promise<DocumentDetail> {
  const settings = await getSettings();

  if (file.length > settings.maxUploadSizeMb * 1024 * 1024) {
    throw new HttpError(
      413,
      "PAYLOAD_TOO_LARGE",
      `Le fichier dépasse la taille maximale de ${settings.maxUploadSizeMb} Mo.`,
    );
  }

  const detected = detectDocumentFile(file);

  if (!detected || !settings.allowedFormats.includes(detected.format)) {
    throw validationError("Format de fichier non accepté.");
  }

  await assertReferences(fields);

  const key = `documents/${generateToken()}.${detected.extension}`;
  await putObject(key, file, detected.contentType);

  let id: number;

  try {
    id = await store.createDocument({
      ...fields,
      nbPages: fields.nbPages ?? (detected.format === "image" ? 1 : null),
      fichierUrl: key,
      format: detected.format,
      tailleKo: sizeInKo(file.length),
      uploaderId,
      statut: settings.manualDocumentValidation ? "en_attente" : "valide",
    });
  } catch (error) {
    await deleteObjectQuietly(key);
    throw error;
  }

  const document = await store.findDocumentDetail(id, uploaderId);

  if (!document) {
    throw new Error(`Document ${id} introuvable après sa création.`);
  }

  return document;
}

/* ---------- Écritures ---------- */

export async function updateDocument(
  id: number,
  viewer: { id: number; role: Role },
  patch: DocumentPatch,
): Promise<DocumentDetail> {
  const meta = await store.findDocumentMeta(id);

  if (!meta) {
    throw notFound();
  }

  if (!canEdit(meta, viewer)) {
    throw forbidden("Tu ne peux modifier que tes propres documents.");
  }

  await assertReferences(patch);
  await store.updateDocument(id, patch, viewer.id, new Date());

  const document = await store.findDocumentDetail(id, viewer.id);

  if (!document) {
    throw notFound();
  }

  return document;
}

/**
 * Suppression logique (contrat, « Suppression, retrait et purge ») : le
 * fichier reste dans le stockage mais n'est plus servi.
 */
export async function deleteDocument(
  id: number,
  viewer: { id: number; role: Role },
): Promise<void> {
  const meta = await store.findDocumentMeta(id);

  if (!meta) {
    throw notFound();
  }

  if (!canEdit(meta, viewer)) {
    throw forbidden("Tu ne peux supprimer que tes propres documents.");
  }

  const deleted = await store.softDeleteDocument(id, viewer.id, new Date());

  if (!deleted) {
    throw notFound();
  }
}

export async function downloadDocument(
  id: number,
  viewer: { id: number; role: Role },
  ipHash: string | null,
): Promise<{ url: string }> {
  const meta = await visibleMeta(id, viewer);
  await store.recordDownload(id, viewer.id, ipHash);
  return { url: documentDownloadUrl(meta.fichierUrl) };
}

export async function setFavorite(
  id: number,
  viewer: { id: number; role: Role },
  favorite: boolean,
): Promise<void> {
  await visibleMeta(id, viewer);
  await store.setFavorite(viewer.id, id, favorite);
}

export async function setReaction(
  id: number,
  viewer: { id: number; role: Role },
  valeur: VoteDocument | null,
): Promise<DocumentReaction> {
  await visibleMeta(id, viewer);
  return store.setReaction(viewer.id, id, valeur);
}

export async function reportDocument(
  id: number,
  viewer: { id: number; role: Role },
  payload: {
    motif: Exclude<MotifSignalement, "droit_auteur">;
    commentaire: string | null;
  },
): Promise<Signalement> {
  const meta = await visibleMeta(id, viewer);

  if (meta.uploaderId === viewer.id) {
    throw forbidden("Tu ne peux pas signaler ton propre document.");
  }

  if (await store.hasPendingReport(viewer.id, id)) {
    throw conflict("Tu as déjà signalé ce document. Il est en cours d'examen.");
  }

  return store.createReport({
    documentId: id,
    signaleurId: viewer.id,
    ...payload,
  });
}

/* ---------- File de validation (modérateurs et administrateurs) ---------- */

export async function listPendingDocuments(
  page: Page,
  viewerId: number,
): Promise<Paginated<DocumentListItem>> {
  return paginated(await store.listPendingDocuments(page, viewerId), page);
}

const alreadyProcessed = () =>
  new HttpError(
    409,
    "ALREADY_PROCESSED",
    "Ce document n'est plus en attente de validation.",
  );

/**
 * Publie (`valide`) ou refuse (`retire`) un document en attente. Un
 * modérateur ne décide pas sur ses propres documents ; un admin le peut.
 */
export async function decidePendingDocument(
  id: number,
  moderator: { id: number; role: Role },
  decision: DecisionDocument,
  raison: string | null,
): Promise<DocumentDetail> {
  const meta = await store.findDocumentMeta(id);

  if (!meta) {
    throw notFound();
  }

  if (meta.uploaderId === moderator.id && moderator.role !== "admin") {
    throw forbidden("Un autre membre de l'équipe doit valider ton document.");
  }

  if (meta.statut !== "en_attente") {
    throw alreadyProcessed();
  }

  const applied = await store.decidePendingDocument({
    documentId: id,
    moderatorId: moderator.id,
    decision,
    raison,
    now: new Date(),
  });

  if (!applied) {
    throw alreadyProcessed();
  }

  const document = await store.findDocumentDetail(id, moderator.id);

  if (!document) {
    throw notFound();
  }

  return document;
}

/** `GET /admin/documents` : tous les statuts, recherche aussi par auteur. */
export async function searchAdminDocuments(
  filters: SearchFilters,
  page: Page,
  viewerId: number,
): Promise<Paginated<DocumentListItem>> {
  return paginated(
    await store.searchDocuments(filters, page, viewerId, "admin"),
    page,
  );
}
