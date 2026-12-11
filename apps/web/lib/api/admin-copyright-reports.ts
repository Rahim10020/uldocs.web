import type {
  CopyrightReportDetail,
  CopyrightReportListItem,
  CopyrightReportSearchParams,
  DecideCopyrightReportPayload,
  Paginated,
} from "shared";
import { apiFetch, apiFetchPaginated } from "./client";
import { endpoints } from "./endpoints";

/** GET /admin/copyright-reports — réservé aux administrateurs. */
export function listAdminCopyrightReports(
  params: CopyrightReportSearchParams = {},
): Promise<Paginated<CopyrightReportListItem>> {
  const query = new URLSearchParams();

  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined) {
      query.set(key, String(value));
    }
  }

  const search = query.toString();

  return apiFetchPaginated<CopyrightReportListItem>(
    search
      ? `${endpoints.admin.copyrightReports}?${search}`
      : endpoints.admin.copyrightReports,
  );
}

/** GET /admin/copyright-reports/:id — réservé aux administrateurs. */
export function getAdminCopyrightReport(
  id: number,
): Promise<CopyrightReportDetail> {
  return apiFetch<CopyrightReportDetail>(
    endpoints.admin.copyrightReportById(id),
  );
}

/** PATCH /admin/copyright-reports/:id — décision réservée aux administrateurs. */
export function decideAdminCopyrightReport(
  id: number,
  payload: DecideCopyrightReportPayload,
): Promise<CopyrightReportDetail> {
  return apiFetch<CopyrightReportDetail>(
    endpoints.admin.copyrightReportById(id),
    {
      method: "PATCH",
      body: JSON.stringify(payload),
    },
  );
}
