/**
 * Endpoints déjà servis par l'API réelle (`apps/api`).
 *
 * Avec `NEXT_PUBLIC_USE_MOCKS=true`, ces endpoints appellent l'API et tous les
 * autres restent mockés. Chaque lot backend branché ajoute ici ses endpoints.
 */
const LIVE_ENDPOINTS: ReadonlyArray<readonly [method: string, path: string]> = [
  ["POST", "/auth/register"],
  ["POST", "/auth/login"],
  ["POST", "/auth/logout"],
  ["POST", "/auth/forgot-password"],
  ["POST", "/auth/reset-password"],
  ["POST", "/auth/change-password"],
  ["GET", "/users/me"],
  ["PATCH", "/users/me"],
  ["DELETE", "/users/me"],
  ["POST", "/users/me/avatar"],
  ["GET", "/users/me/preferences"],
  ["PATCH", "/users/me/preferences"],
];

export function isLiveEndpoint(method: string, path: string): boolean {
  const pathname = path.split("?")[0];
  const upperMethod = method.toUpperCase();

  return LIVE_ENDPOINTS.some(
    ([liveMethod, livePath]) =>
      liveMethod === upperMethod && livePath === pathname,
  );
}
