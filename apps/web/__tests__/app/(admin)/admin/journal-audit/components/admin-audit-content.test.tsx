// @vitest-environment jsdom
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { AdminAuditContent } from "@/app/(admin)/admin/journal-audit/components/admin-audit-content";
import { useAdminAudit } from "@/hooks/use-admin-audit";
import { useAdminAuditSearch } from "@/hooks/use-admin-audit-search";

vi.mock("@/hooks/use-admin-audit", () => ({ useAdminAudit: vi.fn() }));
vi.mock("@/hooks/use-admin-audit-search", () => ({
  useAdminAuditSearch: vi.fn(),
}));

const mockedUseAudit = vi.mocked(useAdminAudit);
const mockedUseSearch = vi.mocked(useAdminAuditSearch);
const refetch = vi.fn();

describe("AdminAuditContent", () => {
  beforeEach(() => {
    refetch.mockReset();
    mockedUseAudit.mockReset();
    mockedUseSearch.mockReset();
    mockedUseSearch.mockReturnValue({
      period: "30d",
      action: "",
      page: 1,
      params: { period: "30d", page: 1, pageSize: 20 },
      setPeriod: vi.fn(),
      setAction: vi.fn(),
      setPage: vi.fn(),
    } as unknown as ReturnType<typeof useAdminAuditSearch>);
  });

  it("affiche une erreur et permet de réessayer", async () => {
    mockedUseAudit.mockReturnValue({
      data: undefined,
      isPending: false,
      isError: true,
      isFetching: false,
      refetch,
    } as unknown as ReturnType<typeof useAdminAudit>);

    const user = userEvent.setup();
    render(<AdminAuditContent />);

    expect(
      screen.getByText(
        "Impossible de charger le journal d'audit pour le moment.",
      ),
    ).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Réessayer" }));
    expect(refetch).toHaveBeenCalledTimes(1);
  });

  it("affiche l'état vide", () => {
    mockedUseAudit.mockReturnValue({
      data: { data: [], total: 0, page: 1, pageSize: 20 },
      isPending: false,
      isError: false,
      isFetching: false,
      refetch,
    } as unknown as ReturnType<typeof useAdminAudit>);

    render(<AdminAuditContent />);
    expect(
      screen.getByText("Aucune action ne correspond à ces filtres."),
    ).toBeInTheDocument();
  });

  it("affiche une action d'audit", () => {
    mockedUseAudit.mockReturnValue({
      data: {
        data: [
          {
            id: 1,
            dateAction: "2026-01-10T10:00:00.000Z",
            action: "document_retire",
            acteur: { id: 2, nom: "Admin UL" },
            cible: { type: "document", id: 12, libelle: "Cours d'algebre" },
            details: null,
          },
        ],
        total: 1,
        page: 1,
        pageSize: 20,
      },
      isPending: false,
      isError: false,
      isFetching: false,
      refetch,
    } as unknown as ReturnType<typeof useAdminAudit>);

    render(<AdminAuditContent />);
    expect(screen.getAllByText("Admin UL").length).toBeGreaterThan(0);
    expect(screen.getAllByText("Cours d'algebre").length).toBeGreaterThan(0);
  });
});
