// @vitest-environment jsdom
import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { userFixture } from "@/__tests__/helpers/fixtures";
import { ProfileContent } from "@/app/(main)/profil/components/profile-content";
import { useProfileDocumentBulkAction } from "@/hooks/use-profile-document-bulk-action";
import {
  useAllProfileDocuments,
  useProfileDocuments,
} from "@/hooks/use-profile-documents";
import { useProfileSummary } from "@/hooks/use-profile-summary";
import { useSession } from "@/hooks/use-session";

vi.mock("@/hooks/use-session", () => ({
  useSession: vi.fn(),
}));

vi.mock("@/hooks/use-profile-summary", () => ({
  useProfileSummary: vi.fn(),
}));

vi.mock("@/hooks/use-profile-documents", () => ({
  useProfileDocuments: vi.fn(),
  useAllProfileDocuments: vi.fn(),
}));

vi.mock("@/hooks/use-profile-document-bulk-action", () => ({
  useProfileDocumentBulkAction: vi.fn(),
}));

const mockedUseSession = vi.mocked(useSession);
const mockedSummary = vi.mocked(useProfileSummary);
const mockedProfileDocuments = vi.mocked(useProfileDocuments);
const mockedAllDocuments = vi.mocked(useAllProfileDocuments);
const mockedBulkAction = vi.mocked(useProfileDocumentBulkAction);

function emptyQuery() {
  return {
    data: { data: [], total: 0, page: 1, pageSize: 20 },
    isPending: false,
    isError: false,
    refetch: vi.fn(),
  };
}

function mockSession(
  isLoading: boolean,
  isAuthenticated: boolean,
  user = userFixture(),
) {
  mockedUseSession.mockReturnValue({
    isLoading,
    isAuthenticated,
    user: isAuthenticated ? user : null,
  } as ReturnType<typeof useSession>);
}

describe("ProfileContent", () => {
  beforeEach(() => {
    mockedUseSession.mockReset();
    mockedSummary.mockReset();
    mockedProfileDocuments.mockReset();
    mockedAllDocuments.mockReset();
    mockedBulkAction.mockReset();

    mockSession(false, true);
    mockedSummary.mockReturnValue({
      isAcademicLoading: false,
      academicLabel: "L1 · Mathématiques et informatique",
      documentsCount: 0,
      points: 42,
      views: 24_000,
      rank: { position: 12, totalContributors: 340 },
      badges: [],
    });
    mockedProfileDocuments.mockReturnValue({
      documents: emptyQuery(),
      favorites: emptyQuery(),
      documentsPage: 1,
      setDocumentsPage: vi.fn(),
      favoritesPage: 1,
      setFavoritesPage: vi.fn(),
    } as unknown as ReturnType<typeof useProfileDocuments>);
    mockedAllDocuments.mockReturnValue({
      data: [],
      isPending: false,
      isError: false,
    } as unknown as ReturnType<typeof useAllProfileDocuments>);
    mockedBulkAction.mockReturnValue({
      mutate: vi.fn(),
      isPending: false,
      reset: vi.fn(),
      error: null,
    } as unknown as ReturnType<typeof useProfileDocumentBulkAction>);
  });

  it("affiche le squelette pendant le chargement de la session", () => {
    mockSession(true, false);

    const { container } = render(<ProfileContent initialTab="documents" />);

    expect(screen.queryByText("Aminata Diop")).not.toBeInTheDocument();
    expect(container.querySelectorAll(".animate-pulse").length).toBeGreaterThan(
      0,
    );
  });

  it("invite à se connecter quand l'utilisateur est anonyme", () => {
    mockSession(false, false);

    render(<ProfileContent initialTab="documents" />);

    expect(
      screen.getByText("Connecte-toi pour accéder à ton profil"),
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Se connecter" })).toHaveAttribute(
      "href",
      expect.stringContaining("/connexion?next="),
    );
  });

  it("affiche l'identité, les statistiques et l'état vide des documents", () => {
    render(<ProfileContent initialTab="documents" />);

    expect(screen.getAllByText("Aminata Diop").length).toBeGreaterThan(0);
    expect(
      screen.getByText("L1 · Mathématiques et informatique"),
    ).toBeInTheDocument();
    expect(screen.getByText("Aucun document partagé")).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "Importer un document" }),
    ).toBeInTheDocument();
  });
});
