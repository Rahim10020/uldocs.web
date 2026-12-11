import type { UpdateUserPreferencesPayload, UserPreferences } from "shared";
import { apiFetch } from "./client";
import { endpoints } from "./endpoints";

/** GET /users/me/preferences */
export function getMyPreferences(): Promise<UserPreferences> {
  return apiFetch<UserPreferences>(endpoints.users.preferences);
}

/** PATCH /users/me/preferences */
export function updateMyPreferences(
  payload: UpdateUserPreferencesPayload,
): Promise<UserPreferences> {
  return apiFetch<UserPreferences>(endpoints.users.preferences, {
    method: "PATCH",
    body: JSON.stringify(payload),
  });
}
