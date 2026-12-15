/**
 * Endpoints déjà servis par l'API réelle (`apps/api`).
 *
 * Avec `NEXT_PUBLIC_USE_MOCKS=true`, ces endpoints appellent l'API et tous les
 * autres restent mockés. Chaque lot backend branché ajoute ici ses endpoints.
 * Un segment `:id` correspond à un identifiant numérique.
 */
const LIVE_ENDPOINTS: ReadonlyArray<readonly [method: string, path: string]> = [
  // Lot 1 — authentification et session
  ["POST", "/auth/register"],
  ["POST", "/auth/login"],
  ["POST", "/auth/logout"],
  ["POST", "/auth/forgot-password"],
  ["POST", "/auth/reset-password"],
  ["POST", "/auth/change-password"],
  ["GET", "/users/me"],
  ["PATCH", "/users/me"],
  // Lot 2 — profil et préférences
  ["DELETE", "/users/me"],
  ["POST", "/users/me/avatar"],
  ["GET", "/users/me/preferences"],
  ["PATCH", "/users/me/preferences"],
  // Lot 3 — documents, profil public, arbre académique, configuration
  ["GET", "/academic/tree"],
  ["GET", "/settings"],
  ["GET", "/documents"],
  ["POST", "/documents"],
  ["GET", "/documents/mine"],
  ["GET", "/documents/favorites"],
  ["GET", "/documents/:id"],
  ["PATCH", "/documents/:id"],
  ["DELETE", "/documents/:id"],
  ["POST", "/documents/:id/download"],
  ["POST", "/documents/:id/favorite"],
  ["DELETE", "/documents/:id/favorite"],
  ["PUT", "/documents/:id/reaction"],
  ["POST", "/documents/:id/report"],
  ["GET", "/users/me/documents"],
  ["GET", "/users/:id"],
  ["GET", "/users/:id/documents"],
  // Lot 4 — signalements et modération
  ["GET", "/reports"],
  ["GET", "/reports/:id"],
  ["PATCH", "/reports/:id"],
  ["POST", "/moderation/actions"],
  // File de validation des documents en attente
  ["GET", "/moderation/documents"],
  ["POST", "/moderation/documents/:id/decision"],
];

function matches(pattern: string, pathname: string): boolean {
  const expected = pattern.split("/");
  const actual = pathname.split("/");

  return (
    expected.length === actual.length &&
    expected.every((segment, index) =>
      segment === ":id"
        ? /^\d+$/.test(actual[index] ?? "")
        : segment === actual[index],
    )
  );
}

export function isLiveEndpoint(method: string, path: string): boolean {
  const pathname = path.split("?")[0] ?? "";
  const upperMethod = method.toUpperCase();

  return LIVE_ENDPOINTS.some(
    ([liveMethod, livePath]) =>
      liveMethod === upperMethod && matches(livePath, pathname),
  );
}
