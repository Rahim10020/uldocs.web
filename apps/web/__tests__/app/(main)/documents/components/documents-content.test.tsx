// @vitest-environment jsdom
import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { documentListItemFixture } from "@/__tests__/helpers/fixtures";
import { resetNavigation } from "@/__tests__/helpers/next-navigation";
import { renderWithProviders } from "@/__tests__/helpers/render";
import { DocumentsContent } from "@/app/(main)/documents/components/documents-content";
import { useDocuments } from "@/hooks/use-documents";
import { useDocumentsSearch } from "@/hooks/use-documents-search";

vi.mock("next/navigation", () => import("@/__tests__/helpers/next-navigation"));

vi.mock("@/hooks/use-session", () => ({
  useSession: () => ({ user: null, isAuthenticated: false, isLoading: false }),
}));

vi.mock("@/hooks/use-documents", () => ({
  useDocuments: vi.fn(),
}));

vi.mock("@/hooks/use-documents-search", async (importOriginal) => {
  const actual =
    await importOriginal<typeof import("@/hooks/use-documents-search")>();
  return { ...actual, useDocumentsSearch: vi.fn() };
});

vi.mock("@/components/shared/document-section", () => ({
  DocumentSection: () => <div>Recommandations</div>,
}));

vi.mock("@/components/shared/category-section", () => ({
  CategorySection: () => <div>Catégories</div>,
}));

const mockedSearch = vi.mocked(useDocumentsSearch);
const mockedDocuments = vi.mocked(useDocuments);
const refetch = vi.fn();

function mockSearch(overrides: Record<string, unknown> = {}) {
  mockedSearch.mockReturnValue({
    state: {
      q: "",
      faculteId: undefined,
      filiereId: undefined,
      niveau: undefined,
      semestre: undefined,
      ueId: undefined,
      type: undefined,
      anneeAcademique: undefined,
      tri: undefined,
      page: 1,
      view: "grid",
    },
    effectiveTri: "recent",
    faculties: [],
    niveaux: [],
    semestres: [],
    years: [],
    activeFilterCount: 0,
    hasFilters: false,
    setFaculte: vi.fn(),
    setNiveau: vi.fn(),
    setSemestre: vi.fn(),
    setType: vi.fn(),
    setAnnee: vi.fn(),
    setSort: vi.fn(),
    setSortValue: vi.fn(),
    setQuery: vi.fn(),
    setPage: vi.fn(),
    setView: vi.fn(),
    resetFilters: vi.fn(),
    ...overrides,
  } as unknown as ReturnType<typeof useDocumentsSearch>);
}

function mockDocuments(overrides: Record<string, unknown> = {}) {
  mockedDocuments.mockReturnValue({
    data: { data: [], total: 0, page: 1, pageSize: 20 },
    isPending: false,
    isError: false,
    isFetching: false,
    refetch,
    ...overrides,
  } as unknown as ReturnType<typeof useDocuments>);
}

describe("DocumentsContent", () => {
  beforeEach(() => {
    resetNavigation();
    refetch.mockReset();
    mockedSearch.mockReset();
    mockedDocuments.mockReset();
    mockSearch();
    mockDocuments();
  });

  it("affiche l'état vide avec les suggestions", () => {
    renderWithProviders(<DocumentsContent />);

    expect(screen.getByText("Aucun document trouvé")).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Algorithmique" }),
    ).toBeInTheDocument();
    expect(screen.getByText("Recommandations")).toBeInTheDocument();
  });

  it("affiche les résultats et le compteur", () => {
    mockDocuments({
      data: {
        data: [documentListItemFixture()],
        total: 1,
        page: 1,
        pageSize: 20,
      },
    });

    renderWithProviders(<DocumentsContent />);

    expect(screen.getByText("1 résultat")).toBeInTheDocument();
    expect(
      screen.getByText("Algèbre linéaire — espaces vectoriels"),
    ).toBeInTheDocument();
  });

  it("affiche un état d'erreur avec réessai", async () => {
    const user = userEvent.setup();
    mockDocuments({ isError: true, data: undefined });

    renderWithProviders(<DocumentsContent />);

    expect(
      screen.getByText("Impossible de charger les résultats pour le moment."),
    ).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Réessayer" }));

    expect(refetch).toHaveBeenCalledTimes(1);
  });

  it("affiche le squelette pendant le chargement", () => {
    mockDocuments({ isPending: true, data: undefined });

    const { container } = renderWithProviders(<DocumentsContent />);

    expect(container.querySelectorAll(".animate-pulse").length).toBeGreaterThan(
      0,
    );
  });
});
