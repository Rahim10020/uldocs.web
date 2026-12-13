// @vitest-environment jsdom
import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { facultyTreeFixture } from "@/__tests__/helpers/fixtures";
import { AdminTreeContent } from "@/app/(admin)/admin/arborescence/components/admin-tree-content";
import { useAdminAcademicTree } from "@/hooks/use-admin-academic-tree";

vi.mock("next/navigation", () => ({
  useSearchParams: () => new URLSearchParams(),
  useRouter: () => ({ push: vi.fn(), replace: vi.fn(), refresh: vi.fn() }),
  usePathname: () => "/admin/arborescence",
}));
vi.mock("@/hooks/use-admin-academic-tree", () => ({
  useAdminAcademicTree: vi.fn(),
}));
vi.mock("@/hooks/use-admin-academic-mutations", () => {
  const hook = vi.fn(() => ({
    mutateAsync: vi.fn(),
    isPending: false,
    error: null,
    reset: vi.fn(),
    mutate: vi.fn(),
  }));
  return {
    useCreateAdminFaculte: hook,
    useCreateAdminFiliere: hook,
    useCreateAdminNiveau: hook,
    useCreateAdminSemestre: hook,
    useCreateAdminUe: hook,
    useUpdateAdminFaculte: hook,
    useUpdateAdminFiliere: hook,
    useUpdateAdminNiveau: hook,
    useUpdateAdminSemestre: hook,
    useUpdateAdminUe: hook,
    useDeleteAdminFaculte: hook,
    useDeleteAdminFiliere: hook,
    useDeleteAdminNiveau: hook,
    useDeleteAdminSemestre: hook,
    useDeleteAdminUe: hook,
    useBulkDeleteAdminFacultes: hook,
  };
});

const mockedTree = vi.mocked(useAdminAcademicTree);
const refetch = vi.fn();

describe("AdminTreeContent", () => {
  beforeEach(() => {
    refetch.mockReset();
    mockedTree.mockReset();
  });

  it("affiche l'erreur avec réessai", () => {
    mockedTree.mockReturnValue({
      data: undefined,
      isPending: false,
      isError: true,
      refetch,
    } as unknown as ReturnType<typeof useAdminAcademicTree>);
    render(<AdminTreeContent />);
    expect(
      screen.getByText("Impossible de charger l’arborescence pour le moment."),
    ).toBeInTheDocument();
  });

  it("affiche le chargement", () => {
    mockedTree.mockReturnValue({
      data: undefined,
      isPending: true,
      isError: false,
      refetch,
    } as unknown as ReturnType<typeof useAdminAcademicTree>);
    render(<AdminTreeContent />);
    expect(
      screen.getByRole("status", { name: "Chargement de l’arborescence" }),
    ).toBeInTheDocument();
  });

  it("affiche l'arborescence académique", () => {
    mockedTree.mockReturnValue({
      data: [facultyTreeFixture()],
      isPending: false,
      isError: false,
      refetch,
    } as unknown as ReturnType<typeof useAdminAcademicTree>);
    render(<AdminTreeContent />);
    expect(
      screen.getAllByText("Faculté des sciences et techniques").length,
    ).toBeGreaterThan(0);
  });
});
