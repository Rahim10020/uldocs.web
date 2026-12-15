/**
 * Règles du support (contrat : « Support » et « Demande de retrait pour
 * atteinte au droit d'auteur »).
 */
import type {
  ActionDemandeRetrait,
  CopyrightReportDetail,
  CopyrightReportListItem,
  ProblemReportPayload,
  StatutDemandeRetrait,
} from "shared";
import { apiPublicUrl, session, webOrigin } from "../config/env.js";
import { detectDocumentFile, sizeInKo } from "../utils/document-file.js";
import { HttpError, validationError } from "../utils/http-error.js";
import { signPath } from "../utils/signed-url.js";
import { generateToken } from "../utils/tokens.js";
import { deleteObjectQuietly, putObject } from "./storage.js";
import * as store from "./support-store.js";

/** Durée de validité de l'URL d'une preuve. */
const PROOF_URL_TTL_MS = 15 * 60 * 1000;
/** Préfixe du chemin public (servi par `routes/files.ts`). */
export const PROOF_PATH_PREFIX = "/files/preuves/";

export async function submitProblemReport(
  input: ProblemReportPayload,
  utilisateurId: number | null,
): Promise<void> {
  await store.createProblemReport({
    sujet: input.sujet,
    details: input.details,
    email: input.email ?? null,
    documentUrl:
      input.sujet === "document" ? (input.documentUrl ?? null) : null,
    utilisateurId,
  });
}

export type ProofUpload = { buffer: Buffer; originalName: string };

/** Nom d'origine affichable : sans chemin, 255 caractères au plus. */
function cleanFileName(name: string): string {
  const base = name.split(/[\\/]/).pop()?.trim() ?? "";
  return (base || "preuve").slice(0, 255);
}

export async function submitCopyrightReport(
  input: Omit<store.NewCopyrightReport, `preuve${string}`>,
  proof: ProofUpload | null,
): Promise<void> {
  let key: string | null = null;
  let detectedProof: { nom: string; tailleKo: number } | null = null;

  if (proof) {
    const detected = detectDocumentFile(proof.buffer);

    if (!detected || !["pdf", "jpg", "png"].includes(detected.extension)) {
      throw validationError("La preuve doit être un fichier PDF, JPG ou PNG.");
    }

    key = `preuves/${generateToken()}.${detected.extension}`;
    await putObject(key, proof.buffer, detected.contentType);
    detectedProof = {
      nom: cleanFileName(proof.originalName),
      tailleKo: sizeInKo(proof.buffer.length),
    };
  }

  try {
    await store.createCopyrightReport({
      ...input,
      preuveObjectKey: key,
      preuveNom: detectedProof?.nom ?? null,
      preuveTailleKo: detectedProof?.tailleKo ?? null,
    });
  } catch (error) {
    if (key) {
      await deleteObjectQuietly(key);
    }
    throw error;
  }
}

/* ---------- Administration ---------- */

/** URL temporaire signée de la preuve, servie par l'API. */
export function proofUrl(key: string | null, now = new Date()): string | null {
  if (!key?.startsWith("preuves/")) {
    return null;
  }

  const path = `${PROOF_PATH_PREFIX}${key.slice("preuves/".length)}`;
  const { expires, signature } = signPath(
    path,
    new Date(now.getTime() + PROOF_URL_TTL_MS),
    session.secret,
  );
  const query = new URLSearchParams({ expires, signature });

  return `${apiPublicUrl}${path}?${query.toString()}`;
}

function toListItem(row: store.CopyrightReportRow): CopyrightReportListItem {
  return {
    id: row.id,
    nomComplet: row.nomComplet,
    email: row.email,
    documentUrl: row.documentUrl,
    titreDocument: row.titreDocument,
    preuveNom: row.preuveNom,
    statut: row.statut,
    dateSoumission: row.dateSoumission.toISOString(),
  };
}

function toDetail(row: store.CopyrightReportRow): CopyrightReportDetail {
  return {
    ...toListItem(row),
    message: row.message,
    certification: true,
    preuveUrl: proofUrl(row.preuveObjectKey),
    traitePar: row.traitePar,
    dateTraitement: row.dateTraitement?.toISOString() ?? null,
    decision: row.decision,
    raisonDecision: row.raisonDecision,
  };
}

const notFound = () =>
  new HttpError(404, "NOT_FOUND", "Demande de retrait introuvable.");

export async function listCopyrightReports(
  statut: StatutDemandeRetrait | undefined,
  page: number,
  pageSize: number,
): Promise<{ items: CopyrightReportListItem[]; total: number }> {
  const { items, total } = await store.listCopyrightReports(
    statut,
    page,
    pageSize,
  );
  return { items: items.map(toListItem), total };
}

export async function getCopyrightReport(
  id: number,
): Promise<CopyrightReportDetail> {
  const row = await store.findCopyrightReport(id);

  if (!row) {
    throw notFound();
  }

  return toDetail(row);
}

/**
 * Identifiant du document UL Docs visé par l'URL (hôte du frontend, chemin
 * `/documents/:id`), ou `null` pour une URL externe.
 */
export function internalDocumentId(documentUrl: string): number | null {
  try {
    const url = new URL(documentUrl);
    const match = /^\/documents\/(\d{1,9})\/?$/.exec(url.pathname);

    if (url.host !== new URL(webOrigin).host || !match) {
      return null;
    }

    return Number(match[1]);
  } catch {
    return null;
  }
}

export async function decideCopyrightReport(
  id: number,
  adminId: number,
  input: { decision: ActionDemandeRetrait; raison: string },
): Promise<CopyrightReportDetail> {
  const row = await store.findCopyrightReport(id);

  if (!row) {
    throw notFound();
  }

  const alreadyProcessed = new HttpError(
    409,
    "ALREADY_PROCESSED",
    "Cette demande a déjà été traitée.",
  );

  if (row.statut !== "en_attente") {
    throw alreadyProcessed;
  }

  let documentId: number | null = null;

  if (input.decision === "retirer") {
    documentId = internalDocumentId(row.documentUrl);

    if (documentId !== null && !(await store.documentExists(documentId))) {
      throw new HttpError(
        404,
        "NOT_FOUND",
        "Le document visé par cette demande n'existe pas sur UL Docs. Tu peux refuser la demande.",
      );
    }
  }

  const decided = await store.decideCopyrightReport({
    reportId: id,
    adminId,
    decision: input.decision,
    raison: input.raison,
    documentId,
    now: new Date(),
  });

  if (!decided) {
    throw alreadyProcessed;
  }

  return getCopyrightReport(id);
}
