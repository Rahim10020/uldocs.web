// @vitest-environment jsdom
import { act } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { renderHookWithProviders } from "@/__tests__/helpers/render";
import { useAdminAuditSearch } from "@/hooks/use-admin-audit-search";

describe("useAdminAuditSearch", () => {
  it("construit les paramètres avec pagination", () => {
    const { result } = renderHookWithProviders(() => useAdminAuditSearch());

    expect(result.current.period).toBe("30d");
    expect(result.current.page).toBe(1);
    expect(result.current.params).toEqual({
      period: "30d",
      action: undefined,
      page: 1,
      pageSize: 8,
    });
  });

  it("réinitialise la page lors des changements de filtre", () => {
    const { result } = renderHookWithProviders(() => useAdminAuditSearch());

    act(() => result.current.setPage(3));
    act(() => result.current.setAction("document_retire"));

    expect(result.current.action).toBe("document_retire");
    expect(result.current.page).toBe(1);
    expect(result.current.params.action).toBe("document_retire");

    act(() => result.current.setPeriod("7d"));
    expect(result.current.period).toBe("7d");
    expect(result.current.params.period).toBe("7d");
  });
});
