import { describe, expect, it } from "vitest";
import {
  ADMIN_DOCUMENTS_PAGE_SIZE,
  type AdminDocumentsFiltersState,
  buildAdminDocumentsParams,
  countActiveAdminDocumentFilters,
  hasActiveAdminDocumentFilters,
} from "@/lib/admin-documents";

const BASE_FILTERS: AdminDocumentsFiltersState = {
  query: "",
  faculteId: "",
  type: "",
  anneeAcademique: "",
  tri: "pertinence",
  page: 1,
};

describe("admin documents", () => {
  it("utilise une taille de page alignée sur la grille desktop", () => {
    expect(ADMIN_DOCUMENTS_PAGE_SIZE).toBe(18);
    expect(ADMIN_DOCUMENTS_PAGE_SIZE % 6).toBe(0);
  });

  it("construit les paramètres en ignorant les filtres vides", () => {
    expect(
      buildAdminDocumentsParams({
        ...BASE_FILTERS,
        query: "  droit ",
        page: 2,
      }),
    ).toEqual({
      q: "droit",
      tri: "pertinence",
      page: 2,
      pageSize: ADMIN_DOCUMENTS_PAGE_SIZE,
    });
  });

  it("transmet tous les filtres actifs", () => {
    expect(
      buildAdminDocumentsParams({
        ...BASE_FILTERS,
        faculteId: 3,
        type: "annale",
        anneeAcademique: "2024-2025",
        tri: "recent",
      }),
    ).toEqual({
      faculteId: 3,
      type: "annale",
      anneeAcademique: "2024-2025",
      tri: "recent",
      page: 1,
      pageSize: ADMIN_DOCUMENTS_PAGE_SIZE,
    });
  });

  it("compte les filtres actifs sans le tri", () => {
    const filters: AdminDocumentsFiltersState = {
      ...BASE_FILTERS,
      faculteId: 3,
      type: "annale",
      anneeAcademique: "2024-2025",
      tri: "recent",
    };

    expect(countActiveAdminDocumentFilters(filters)).toBe(3);
    expect(hasActiveAdminDocumentFilters(filters)).toBe(true);
  });

  it("considère la recherche et le tri comme des filtres actifs", () => {
    expect(
      hasActiveAdminDocumentFilters({ ...BASE_FILTERS, query: "droit" }),
    ).toBe(true);
    expect(
      hasActiveAdminDocumentFilters({ ...BASE_FILTERS, tri: "recent" }),
    ).toBe(true);
    expect(hasActiveAdminDocumentFilters(BASE_FILTERS)).toBe(false);
  });
});
