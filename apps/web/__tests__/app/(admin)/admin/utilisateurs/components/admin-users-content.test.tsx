// @vitest-environment jsdom
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { facultyTreeFixture, userFixture } from "@/__tests__/helpers/fixtures";
import { AdminUsersContent } from "@/app/(admin)/admin/utilisateurs/components/admin-users-content";
import { useAcademicTree } from "@/hooks/use-academic-tree";
import { useAdminUsers } from "@/hooks/use-admin-search";
import { useAdminUserUpdate } from "@/hooks/use-admin-user-update";
import { useAdminUsersSearch } from "@/hooks/use-admin-users-search";
import { useSession } from "@/hooks/use-session";

vi.mock("@/hooks/use-session", () => ({
  useSession: vi.fn(),
}));

vi.mock("@/hooks/use-admin-users-search", () => ({
  useAdminUsersSearch: vi.fn(),
}));

vi.mock("@/hooks/use-admin-search", () => ({
  useAdminUsers: vi.fn(),
}));

vi.mock("@/hooks/use-academic-tree", () => ({
  useAcademicTree: vi.fn(),
}));

vi.mock("@/hooks/use-admin-user-update", () => ({
  useAdminUserUpdate: vi.fn(),
}));

const mockedUseSession = vi.mocked(useSession);
const mockedSearch = vi.mocked(useAdminUsersSearch);
const mockedUsers = vi.mocked(useAdminUsers);
const mockedTree = vi.mocked(useAcademicTree);
const mockedUpdate = vi.mocked(useAdminUserUpdate);
const refetch = vi.fn();

function mockSearch(hasFilters = false) {
  mockedSearch.mockReturnValue({
    query: "",
    role: "",
    contribution: "",
    statut: "",
    page: 1,
    params: { page: 1, pageSize: 20 },
    hasFilters,
    activeFilterCount: 0,
    setQuery: vi.fn(),
    setRole: vi.fn(),
    setContribution: vi.fn(),
    setStatut: vi.fn(),
    setPage: vi.fn(),
    resetFilters: vi.fn(),
  } as unknown as ReturnType<typeof useAdminUsersSearch>);
}

function mockUsers(overrides: Record<string, unknown> = {}) {
  mockedUsers.mockReturnValue({
    data: { data: [], total: 0, page: 1, pageSize: 20 },
    isPending: false,
    isError: false,
    isFetching: false,
    refetch,
    ...overrides,
  } as unknown as ReturnType<typeof useAdminUsers>);
}

describe("AdminUsersContent", () => {
  beforeEach(() => {
    refetch.mockReset();
    mockedUseSession.mockReset();
    mockedSearch.mockReset();
    mockedUsers.mockReset();
    mockedTree.mockReset();
    mockedUpdate.mockReset();

    mockedUseSession.mockReturnValue({
      user: userFixture({ role: "admin" }),
    } as ReturnType<typeof useSession>);
    mockSearch();
    mockUsers();
    mockedTree.mockReturnValue({
      data: [facultyTreeFixture()],
      isPending: false,
    } as ReturnType<typeof useAcademicTree>);
    mockedUpdate.mockReturnValue({
      mutateAsync: vi.fn(),
      reset: vi.fn(),
      error: null,
      isPending: false,
    } as unknown as ReturnType<typeof useAdminUserUpdate>);
  });

  it("affiche le chargement puis le nombre d'utilisateurs", () => {
    mockUsers({ isPending: true, data: undefined });

    const { rerender } = render(<AdminUsersContent />);

    expect(
      screen.getByText("Chargement des utilisateurs…"),
    ).toBeInTheDocument();

    mockUsers();
    rerender(<AdminUsersContent />);

    expect(screen.getByText("0 utilisateurs")).toBeInTheDocument();
    expect(screen.getByText("Aucun utilisateur trouvé")).toBeInTheDocument();
  });

  it("affiche les utilisateurs et leur faculté", () => {
    mockUsers({
      data: {
        data: [
          {
            ...userFixture(),
            nbDocumentsUploades: 3,
          },
        ],
        total: 1,
        page: 1,
        pageSize: 20,
      },
    });

    render(<AdminUsersContent />);

    expect(screen.getAllByText("Aminata Diop").length).toBeGreaterThan(0);
    expect(
      screen.getAllByText("aminata.diop@etu.ul.edu").length,
    ).toBeGreaterThan(0);
    expect(
      screen.getAllByText("Faculté des sciences et techniques").length,
    ).toBeGreaterThan(0);
    expect(screen.getByText("1 utilisateur")).toBeInTheDocument();
  });

  it("affiche l'erreur et permet de réessayer", async () => {
    const user = userEvent.setup();
    mockUsers({ isError: true, data: undefined, isPending: false });

    render(<AdminUsersContent />);

    expect(
      screen.getByText(
        "Impossible de charger les utilisateurs pour le moment.",
      ),
    ).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Réessayer" }));

    expect(refetch).toHaveBeenCalledTimes(1);
  });

  it("expose les filtres actifs", () => {
    mockSearch(true);

    render(<AdminUsersContent />);

    expect(
      screen.getAllByRole("button", { name: /Réinitialiser/ }).length,
    ).toBeGreaterThan(0);
  });
});
