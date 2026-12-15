import type {
  DocumentDecisionPayload,
  DocumentDetail,
  DocumentListItem,
  ModerationActionPayload,
  Paginated,
  PendingDocumentsParams,
  RejectReportPayload,
  ReportSearchParams,
  SignalementDetail,
  SignalementListItem,
} from "shared";
import { apiFetch, apiFetchPaginated } from "./client";
import { endpoints } from "./endpoints";

/** GET /reports */
export function listReports(
  params: ReportSearchParams = {},
): Promise<Paginated<SignalementListItem>> {
  const query = new URLSearchParams();

  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined && value !== null) {
      query.set(key, String(value));
    }
  }

  const search = query.toString();

  return apiFetchPaginated<SignalementListItem>(
    search ? `${endpoints.reports.list}?${search}` : endpoints.reports.list,
  );
}

/** GET /reports/:id */
export function getReport(id: number): Promise<SignalementDetail> {
  return apiFetch<SignalementDetail>(endpoints.reports.byId(id));
}

/** PATCH /reports/:id — rejette un signalement. */
export function rejectReport(
  id: number,
  payload: RejectReportPayload,
): Promise<SignalementDetail> {
  return apiFetch<SignalementDetail>(endpoints.reports.byId(id), {
    method: "PATCH",
    body: JSON.stringify(payload),
  });
}

/** POST /moderation/actions — applique une décision à un signalement. */
export function applyModerationAction(
  payload: ModerationActionPayload,
): Promise<SignalementDetail> {
  return apiFetch<SignalementDetail>(endpoints.moderation.actions, {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

/** GET /moderation/documents — file des documents en attente de validation. */
export function listPendingDocuments({
  page = 1,
  pageSize = 10,
}: PendingDocumentsParams = {}): Promise<Paginated<DocumentListItem>> {
  const query = new URLSearchParams({
    page: String(page),
    pageSize: String(pageSize),
  });

  return apiFetchPaginated<DocumentListItem>(
    `${endpoints.moderation.pendingDocuments}?${query.toString()}`,
  );
}

/** POST /moderation/documents/:id/decision — publie ou refuse un document. */
export function decidePendingDocument(
  id: number,
  payload: DocumentDecisionPayload,
): Promise<DocumentDetail> {
  return apiFetch<DocumentDetail>(endpoints.moderation.documentDecision(id), {
    method: "POST",
    body: JSON.stringify(payload),
  });
}
