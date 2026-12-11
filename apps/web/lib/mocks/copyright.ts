import type {
  CopyrightReportDetail,
  CopyrightReportListItem,
  CopyrightReportPayload,
  CopyrightReportSearchParams,
  DecideCopyrightReportPayload,
} from "shared";
import { ApiError } from "../api/errors";
import { copyrightReportSchema, validateCopyrightProof } from "../copyright";
import {
  MODERATION_REASON_MAX_LENGTH,
  MODERATION_REASON_MIN_LENGTH,
} from "../reports";
import { getMockDocument, setMockDocumentStatus } from "./documents";
import { MOCK_USERS } from "./users";

export type MockCopyrightReport = CopyrightReportDetail;

let copyrightReports: MockCopyrightReport[] = [];
let nextCopyrightReportId = 1;
const proofFiles = new Map<number, File>();
const proofUrls = new Map<number, string>();

/** Remet à zéro les demandes de retrait (tests). */
export function resetMockCopyrightReports(): void {
  if (typeof URL.revokeObjectURL === "function") {
    for (const url of proofUrls.values()) {
      URL.revokeObjectURL(url);
    }
  }
  proofFiles.clear();
  proofUrls.clear();
  copyrightReports = [];
  nextCopyrightReportId = 1;
}

/** Demandes de retrait enregistrées depuis le dernier reset (tests). */
export function getMockCopyrightReports(): MockCopyrightReport[] {
  return copyrightReports.map((report) => ({ ...report }));
}

export function submitMockCopyrightReport(
  payload: CopyrightReportPayload,
  proof: File | null = null,
): void {
  const result = copyrightReportSchema.safeParse(payload);

  if (!result.success) {
    throw new ApiError(
      result.error.issues[0]?.message ?? "Demande invalide.",
      400,
      "VALIDATION_ERROR",
    );
  }

  if (proof) {
    const proofError = validateCopyrightProof(proof);

    if (proofError) {
      throw new ApiError(proofError, 400, "VALIDATION_ERROR");
    }
  }

  const id = nextCopyrightReportId++;
  if (proof) {
    proofFiles.set(id, proof);
  }

  copyrightReports = [
    ...copyrightReports,
    {
      ...result.data,
      certification: true,
      id,
      preuveNom: proof?.name ?? null,
      preuveUrl: getProofUrl(id),
      statut: "en_attente",
      dateSoumission: new Date().toISOString(),
      traitePar: null,
      dateTraitement: null,
      decision: null,
      raisonDecision: null,
    },
  ];
}

/** GET /admin/copyright-reports — demandes paginées, de la plus récente. */
export function listMockCopyrightReports(
  params: CopyrightReportSearchParams = {},
): {
  data: CopyrightReportListItem[];
  total: number;
  page: number;
  pageSize: number;
} {
  const page = Math.max(1, params.page ?? 1);
  const pageSize = Math.min(50, Math.max(1, params.pageSize ?? 10));
  const filtered = copyrightReports
    .filter((report) => !params.statut || report.statut === params.statut)
    .sort(
      (left, right) =>
        right.dateSoumission.localeCompare(left.dateSoumission) ||
        right.id - left.id,
    );
  const start = (page - 1) * pageSize;

  return {
    data: filtered.slice(start, start + pageSize).map(toListItem),
    total: filtered.length,
    page,
    pageSize,
  };
}

function toListItem(report: MockCopyrightReport): CopyrightReportListItem {
  return {
    id: report.id,
    nomComplet: report.nomComplet,
    email: report.email,
    documentUrl: report.documentUrl,
    titreDocument: report.titreDocument,
    preuveNom: report.preuveNom,
    statut: report.statut,
    dateSoumission: report.dateSoumission,
  };
}

/** GET /admin/copyright-reports/:id. */
export function getMockCopyrightReport(id: number): CopyrightReportDetail {
  const report = copyrightReports.find((item) => item.id === id);

  if (!report) {
    throw new ApiError("Demande de retrait introuvable", 404, "NOT_FOUND");
  }

  return { ...report, preuveUrl: getProofUrl(id) };
}

/** PATCH /admin/copyright-reports/:id — retrait ou refus par un admin. */
export function decideMockCopyrightReport({
  reportId,
  adminId,
  decision,
  raison,
}: DecideCopyrightReportPayload & {
  reportId: number;
  adminId: number;
}): CopyrightReportDetail {
  const report = copyrightReports.find((item) => item.id === reportId);

  if (!report) {
    throw new ApiError("Demande de retrait introuvable", 404, "NOT_FOUND");
  }

  if (report.statut !== "en_attente") {
    throw new ApiError(
      "Cette demande a déjà été traitée",
      409,
      "ALREADY_PROCESSED",
    );
  }

  const trimmedReason = raison.trim();
  if (
    trimmedReason.length < MODERATION_REASON_MIN_LENGTH ||
    trimmedReason.length > MODERATION_REASON_MAX_LENGTH
  ) {
    throw new ApiError(
      `La raison doit contenir entre ${MODERATION_REASON_MIN_LENGTH} et ${MODERATION_REASON_MAX_LENGTH} caractères`,
      400,
      "VALIDATION_ERROR",
    );
  }

  const admin = MOCK_USERS.find((user) => user.id === adminId);

  if (admin?.role !== "admin") {
    throw new ApiError("Accès réservé aux administrateurs", 403, "FORBIDDEN");
  }

  if (decision === "retirer") {
    const documentId = getInternalDocumentId(report.documentUrl);

    if (documentId !== null) {
      if (!getMockDocument(documentId)) {
        throw new ApiError("Document introuvable", 404, "NOT_FOUND");
      }
      setMockDocumentStatus(documentId, "retire");
    }
  }

  report.statut = decision === "retirer" ? "retiree" : "refusee";
  report.traitePar = { id: admin.id, nom: admin.nom };
  report.dateTraitement = new Date().toISOString();
  report.decision = decision;
  report.raisonDecision = trimmedReason;

  return getMockCopyrightReport(reportId);
}

function getProofUrl(id: number): string | null {
  const file = proofFiles.get(id);

  if (!file || typeof URL.createObjectURL !== "function") {
    return null;
  }

  const existingUrl = proofUrls.get(id);

  if (existingUrl) {
    return existingUrl;
  }

  try {
    const url = URL.createObjectURL(file);
    proofUrls.set(id, url);
    return url;
  } catch {
    return null;
  }
}

function getInternalDocumentId(documentUrl: string): number | null {
  try {
    const pathname = new URL(documentUrl).pathname;
    const match = /^\/documents\/(\d+)$/.exec(pathname);

    return match ? Number(match[1]) : null;
  } catch {
    return null;
  }
}
