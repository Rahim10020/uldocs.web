// @vitest-environment jsdom
import { act } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { renderHookWithProviders } from "@/__tests__/helpers/render";
import { useAdminDocumentsSearch } from "@/hooks/use-admin-documents-search";

describe("useAdminDocumentsSearch", () => {
  it("part des filtres par défaut", () => {
    const { result } = renderHookWithProviders(() => useAdminDocumentsSearch());

    expect(result.current.query).toBe("");
    expect(result.current.page).toBe(1);
    expect(result.current.tri).toBe("pertinence");
    expect(result.current.hasFilters).toBe(false);
  });

  it("met à jour les filtres et revient à la première page", () => {
    const { result } = renderHookWithProviders(() => useAdminDocumentsSearch());

    act(() => result.current.setPage(4));
    act(() => result.current.setQuery("algèbre"));

    expect(result.current.query).toBe("algèbre");
    expect(result.current.page).toBe(1);
    expect(result.current.params.q).toBe("algèbre");
    expect(result.current.hasFilters).toBe(true);

    act(() => result.current.setFaculteId("1"));
    act(() => result.current.setType("cours"));

    expect(result.current.faculteId).toBe(1);
    expect(result.current.type).toBe("cours");
  });

  it("réinitialise tous les filtres", () => {
    const { result } = renderHookWithProviders(() => useAdminDocumentsSearch());

    act(() => {
      result.current.setQuery("cours");
      result.current.setFaculteId("1");
      result.current.setAnneeAcademique("2025-2026");
      result.current.resetFilters();
    });

    expect(result.current.query).toBe("");
    expect(result.current.faculteId).toBe("");
    expect(result.current.anneeAcademique).toBe("");
    expect(result.current.hasFilters).toBe(false);
  });
});
