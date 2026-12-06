import type { AdminSearchParams, TriDocuments, TypeDocument } from "shared";

/** Trois lignes de six cartes sur desktop. */
export const ADMIN_DOCUMENTS_PAGE_SIZE = 18;

export type AdminDocumentsFiltersState = {
  query: string;
  faculteId: number | "";
  type: TypeDocument | "";
  anneeAcademique: string;
  tri: TriDocuments;
  page: number;
};

/** Paramètres envoyés à GET /admin/documents. */
export function buildAdminDocumentsParams(
  state: AdminDocumentsFiltersState,
): AdminSearchParams {
  return {
    q: state.query.trim() || undefined,
    faculteId: state.faculteId || undefined,
    type: state.type || undefined,
    anneeAcademique: state.anneeAcademique || undefined,
    tri: state.tri,
    page: state.page,
    pageSize: ADMIN_DOCUMENTS_PAGE_SIZE,
  };
}

/** Nombre de filtres actifs (hors tri), affiché sur le bouton mobile. */
export function countActiveAdminDocumentFilters(
  state: AdminDocumentsFiltersState,
): number {
  return [state.faculteId, state.type, state.anneeAcademique].filter(Boolean)
    .length;
}

/** Indique si le bouton « Réinitialiser » doit être actif. */
export function hasActiveAdminDocumentFilters(
  state: AdminDocumentsFiltersState,
): boolean {
  return Boolean(
    state.query.trim() ||
    countActiveAdminDocumentFilters(state) ||
    state.tri !== "pertinence",
  );
}
