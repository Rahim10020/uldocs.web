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
  // Notifications
  ["GET", "/notifications"],
  ["GET", "/notifications/unread-count"],
  ["POST", "/notifications/read-all"],
  ["POST", "/notifications/:id/read"],
  // Double authentification (comptes administrateurs)
  ["POST", "/auth/2fa/challenge"],
  ["GET", "/auth/2fa/status"],
  ["POST", "/auth/2fa/setup"],
  ["DELETE", "/auth/2fa/setup"],
  ["POST", "/auth/2fa/verify"],
  ["POST", "/auth/2fa/disable"],
  // Lot 5 — administration
  ["PATCH", "/admin/settings"],
  ["GET", "/admin/stats"],
  ["GET", "/admin/audit"],
  ["GET", "/admin/users"],
  ["GET", "/admin/users/:id"],
  ["PATCH", "/admin/users/:id"],
  ["POST", "/admin/users/:id/2fa/reset"],
  ["GET", "/admin/documents"],
  ["GET", "/admin/academic/tree"],
  ["POST", "/admin/academic/facultes"],
  ["POST", "/admin/academic/facultes/bulk-delete"],
  ["PATCH", "/admin/academic/facultes/:id"],
  ["DELETE", "/admin/academic/facultes/:id"],
  ["POST", "/admin/academic/facultes/:id/filieres"],
  ["PATCH", "/admin/academic/filieres/:id"],
  ["DELETE", "/admin/academic/filieres/:id"],
  ["POST", "/admin/academic/filieres/:id/niveaux"],
  ["PATCH", "/admin/academic/niveaux/:id"],
  ["DELETE", "/admin/academic/niveaux/:id"],
  ["POST", "/admin/academic/niveaux/:id/semestres"],
  ["PATCH", "/admin/academic/semestres/:id"],
  ["DELETE", "/admin/academic/semestres/:id"],
  ["POST", "/admin/academic/semestres/:id/ues"],
  ["PATCH", "/admin/academic/ues/:id"],
  ["DELETE", "/admin/academic/ues/:id"],
  // Lot 6 — support et demandes de retrait (droit d'auteur)
  ["POST", "/support/problem-reports"],
  ["POST", "/support/copyright-reports"],
  ["GET", "/admin/copyright-reports"],
  ["GET", "/admin/copyright-reports/:id"],
  ["PATCH", "/admin/copyright-reports/:id"],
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
