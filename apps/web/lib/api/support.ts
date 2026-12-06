import type { ProblemReportPayload } from "shared";
import { apiFetch } from "./client";
import { endpoints } from "./endpoints";

/** POST /support/problem-reports */
export function submitProblemReport(
  payload: ProblemReportPayload,
): Promise<void> {
  return apiFetch<void>(endpoints.support.problemReports, {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

/** POST /support/copyright-reports */
export function submitCopyrightReport(formData: FormData): Promise<void> {
  return apiFetch<void>(endpoints.support.copyrightReports, {
    method: "POST",
    body: formData,
  });
}
