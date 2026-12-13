// @vitest-environment jsdom
import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { documentListItemFixture } from "@/__tests__/helpers/fixtures";
import { renderWithProviders } from "@/__tests__/helpers/render";
import { AdminDocumentsContent } from "@/app/(admin)/admin/documents/components/admin-documents-content";
import { useAdminDocumentBulkDelete } from "@/hooks/use-admin-document-bulk-delete";
import { useAdminDocumentsSearch } from "@/hooks/use-admin-documents-search";
import { useAdminDocuments } from "@/hooks/use-admin-search";

vi.mock("@/hooks/use-admin-documents-search", () => ({
  useAdminDocumentsSearch: vi.fn(),
}));
vi.mock("@/hooks/use-admin-search", () => ({ useAdminDocuments: vi.fn() }));
vi.mock("@/hooks/use-admin-document-bulk-delete", () => ({
  useAdminDocumentBulkDelete: vi.fn(),
}));
vi.mock("@/hooks/use-academic-tree", () => ({
  useAcademicTree: vi.fn(() => ({
    data: [],
    isPending: false,
    isError: false,
  })),
}));

const mockedSearch = vi.mocked(useAdminDocumentsSearch);
const mockedDocuments = vi.mocked(useAdminDocuments);
const mockedBulkDelete = vi.mocked(useAdminDocumentBulkDelete);
const refetch = vi.fn();

function mockSearch(hasFilters = false) {
  mockedSearch.mockReturnValue({
    query: "",
    faculteId: "",
    type: "",
    anneeAcademique: "",
    tri: "pertinence",
    page: 1,
    params: { page: 1, pageSize: 20 },
    hasFilters,
    activeFilterCount: 0,
    setQuery: vi.fn(),
    setFaculteId: vi.fn(),
    setType: vi.fn(),
    setAnneeAcademique: vi.fn(),
    setTri: vi.fn(),
    setPage: vi.fn(),
    resetFilters: vi.fn(),
  } as unknown as ReturnType<typeof useAdminDocumentsSearch>);
}

describe("AdminDocumentsContent", () => {
  beforeEach(() => {
    refetch.mockReset();
    mockedSearch.mockReset();
    mockedDocuments.mockReset();
    mockedBulkDelete.mockReset();
    mockSearch();
    mockedBulkDelete.mockReturnValue({
      mutate: vi.fn(),
      reset: vi.fn(),
      isPending: false,
      error: null,
    } as unknown as ReturnType<typeof useAdminDocumentBulkDelete>);
  });

  it("affiche l'erreur et permet de réessayer", async () => {
    mockedDocuments.mockReturnValue({
      data: undefined,
      isPending: false,
      isError: true,
      refetch,
    } as unknown as ReturnType<typeof useAdminDocuments>);

    const user = userEvent.setup();
    renderWithProviders(<AdminDocumentsContent />);

    expect(
      screen.getByText("Impossible de charger les documents pour le moment."),
    ).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Réessayer" }));
    expect(refetch).toHaveBeenCalledTimes(1);
  });

  it("affiche l'état vide", () => {
    mockedDocuments.mockReturnValue({
      data: { data: [], total: 0, page: 1, pageSize: 20 },
      isPending: false,
      isError: false,
      refetch,
    } as unknown as ReturnType<typeof useAdminDocuments>);

    renderWithProviders(<AdminDocumentsContent />);
    expect(screen.getByText("Aucun document trouvé")).toBeInTheDocument();
  });

  it("affiche les documents", () => {
    mockedDocuments.mockReturnValue({
      data: {
        data: [documentListItemFixture()],
        total: 1,
        page: 1,
        pageSize: 20,
      },
      isPending: false,
      isError: false,
      refetch,
    } as unknown as ReturnType<typeof useAdminDocuments>);

    renderWithProviders(<AdminDocumentsContent />);
    expect(
      screen.getAllByText("Algèbre linéaire — espaces vectoriels").length,
    ).toBeGreaterThan(0);
  });
});
