import type { AdminSettings, AdminSettingsUpdatePayload } from "shared";
import { apiFetch } from "./client";
import { endpoints } from "./endpoints";

export function getAdminSettings(): Promise<AdminSettings> {
  return apiFetch<AdminSettings>(endpoints.settings);
}

export function updateAdminSettings(
  payload: AdminSettingsUpdatePayload,
): Promise<AdminSettings> {
  return apiFetch<AdminSettings>(endpoints.admin.settings, {
    method: "PATCH",
    body: JSON.stringify(payload),
  });
}
