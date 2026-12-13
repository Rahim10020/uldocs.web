// @vitest-environment jsdom
import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import {
  documentListItemFixture,
  userFixture,
} from "@/__tests__/helpers/fixtures";
import { AdminSearchResults } from "@/app/(admin)/admin/recherche/components/admin-search-results";
import { useAdminDocuments, useAdminUsers } from "@/hooks/use-admin-search";

vi.mock("@/hooks/use-admin-search", () => ({
  useAdminUsers: vi.fn(),
  useAdminDocuments: vi.fn(),
}));

vi.mock("next/navigation", () => ({
  useRouter: () => ({ push: vi.fn(), replace: vi.fn(), refresh: vi.fn() }),
  usePathname: () => "/admin/recherche",
  useSearchParams: () => new URLSearchParams(),
}));

const mockedUsers = vi.mocked(useAdminUsers);
const mockedDocuments = vi.mocked(useAdminDocuments);

describe("AdminSearchResults", () => {
  beforeEach(() => {
    mockedUsers.mockReset();
    mockedDocuments.mockReset();
  });

  it("affiche l'invite lorsque la recherche est vide", () => {
    mockedUsers.mockReturnValue({
      data: undefined,
      isPending: false,
      isError: false,
    } as unknown as ReturnType<typeof useAdminUsers>);
    mockedDocuments.mockReturnValue({
      data: undefined,
      isPending: false,
      isError: false,
    } as unknown as ReturnType<typeof useAdminDocuments>);

    render(<AdminSearchResults query="" />);

    expect(
      screen.getByText(
        "Utilise la barre de recherche du header pour lancer une recherche.",
      ),
    ).toBeInTheDocument();
  });

  it("affiche les erreurs indépendantes des sections", () => {
    mockedUsers.mockReturnValue({
      data: undefined,
      isPending: false,
      isError: true,
    } as unknown as ReturnType<typeof useAdminUsers>);
    mockedDocuments.mockReturnValue({
      data: undefined,
      isPending: false,
      isError: true,
    } as unknown as ReturnType<typeof useAdminDocuments>);

    render(<AdminSearchResults query="amine" />);

    expect(
      screen.getByText("Impossible de charger les utilisateurs."),
    ).toBeInTheDocument();
    expect(
      screen.getByText("Impossible de charger les documents."),
    ).toBeInTheDocument();
  });

  it("affiche utilisateurs et documents correspondants", () => {
    mockedUsers.mockReturnValue({
      data: { data: [userFixture()], total: 1, page: 1, pageSize: 5 },
      isPending: false,
      isError: false,
    } as unknown as ReturnType<typeof useAdminUsers>);
    mockedDocuments.mockReturnValue({
      data: {
        data: [documentListItemFixture()],
        total: 1,
        page: 1,
        pageSize: 5,
      },
      isPending: false,
      isError: false,
    } as unknown as ReturnType<typeof useAdminDocuments>);

    render(<AdminSearchResults query="Aminata" />);

    expect(screen.getByText("Aminata Diop")).toBeInTheDocument();
    expect(
      screen.getByText("Algèbre linéaire — espaces vectoriels"),
    ).toBeInTheDocument();
  });
});
