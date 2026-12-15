// @vitest-environment jsdom
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { userFixture } from "@/__tests__/helpers/fixtures";
import { ModerationContent } from "@/app/(main)/moderation/components/moderation-content";
import { useOpenReportsCount } from "@/hooks/use-open-reports-count";
import { useReports } from "@/hooks/use-reports";
import { useReportsSearch } from "@/hooks/use-reports-search";
import { useSession } from "@/hooks/use-session";

vi.mock("@/hooks/use-session", () => ({
  useSession: vi.fn(),
}));

vi.mock("@/hooks/use-reports-search", () => ({
  useReportsSearch: vi.fn(),
}));

vi.mock("@/hooks/use-reports", () => ({
  useReports: vi.fn(),
}));

vi.mock("@/hooks/use-open-reports-count", () => ({
  useOpenReportsCount: vi.fn(),
}));

vi.mock("@/app/(main)/moderation/components/pending-documents-queue", () => ({
  PendingDocumentsQueue: ({ page }: { page: number }) => (
    <p>File de validation, page {page}</p>
  ),
}));

const mockedUseSession = vi.mocked(useSession);
const mockedSearch = vi.mocked(useReportsSearch);
const mockedReports = vi.mocked(useReports);
const mockedOpenCount = vi.mocked(useOpenReportsCount);
const refetch = vi.fn();
const setView = vi.fn();

function mockSession({
  isLoading = false,
  isModerator = true,
  authenticated = true,
} = {}) {
  mockedUseSession.mockReturnValue({
    isLoading,
    isModerator,
    user: authenticated ? userFixture({ role: "moderateur" }) : null,
  } as ReturnType<typeof useSession>);
}

function mockSearch(
  hasFilters = false,
  vue: "signalements" | "documents" = "signalements",
) {
  mockedSearch.mockReturnValue({
    state: { vue, statut: undefined, motif: undefined, page: 1 },
    hasFilters,
    setStatut: vi.fn(),
    setMotif: vi.fn(),
    setPage: vi.fn(),
    setView,
    resetFilters: vi.fn(),
  } as unknown as ReturnType<typeof useReportsSearch>);
}

function mockReports(overrides: Record<string, unknown> = {}) {
  mockedReports.mockReturnValue({
    data: { data: [], total: 0, page: 1, pageSize: 10 },
    isPending: false,
    isError: false,
    isFetching: false,
    refetch,
    ...overrides,
  } as unknown as ReturnType<typeof useReports>);
}

describe("ModerationContent", () => {
  beforeEach(() => {
    refetch.mockReset();
    setView.mockReset();
    mockedUseSession.mockReset();
    mockedSearch.mockReset();
    mockedReports.mockReset();
    mockedOpenCount.mockReset();

    mockSession();
    mockSearch();
    mockReports();
    mockedOpenCount.mockReturnValue({
      data: 3,
      isPending: false,
      isError: false,
    } as unknown as ReturnType<typeof useOpenReportsCount>);
  });

  it("affiche le squelette pendant le chargement de la session", () => {
    mockSession({ isLoading: true });

    render(<ModerationContent context="general" />);

    expect(
      screen.queryByRole("heading", { name: "Dashboard de modération" }),
    ).not.toBeInTheDocument();
  });

  it("refuse l'accès à un utilisateur anonyme", () => {
    mockSession({ isModerator: false, authenticated: false });

    render(<ModerationContent context="general" />);

    expect(
      screen.getByText("Connecte-toi pour accéder à la modération"),
    ).toBeInTheDocument();
  });

  it("refuse l'accès à un utilisateur connecté sans rôle de modération", () => {
    mockSession({ isModerator: false });

    render(<ModerationContent context="general" />);

    expect(
      screen.getByText("Accès réservé aux modérateurs"),
    ).toBeInTheDocument();
  });

  it("affiche le tableau de bord et le compteur de signalements", () => {
    render(<ModerationContent context="general" />);

    expect(
      screen.getByRole("heading", { name: "Dashboard de modération" }),
    ).toBeInTheDocument();
    expect(screen.getByText("3 signalements en attente")).toBeInTheDocument();
    expect(screen.getByText("Aucun signalement")).toBeInTheDocument();
  });

  it("affiche l'état d'erreur et permet de réessayer", async () => {
    const user = userEvent.setup();
    mockReports({ isError: true, isPending: false, data: undefined });

    render(<ModerationContent context="general" />);

    expect(
      screen.getByText(
        "Impossible de charger les signalements pour le moment.",
      ),
    ).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Réessayer" }));

    expect(refetch).toHaveBeenCalledTimes(1);
  });

  it("propose de réinitialiser les filtres quand la file filtrée est vide", () => {
    mockSearch(true);

    render(<ModerationContent context="general" />);

    expect(
      screen.getByText("Aucun signalement pour ces filtres"),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Réinitialiser les filtres" }),
    ).toBeInTheDocument();
  });

  it("bascule vers la file des documents en attente", async () => {
    const user = userEvent.setup();

    render(<ModerationContent context="general" />);

    expect(
      screen.getByRole("button", { name: "Signalements" }),
    ).toHaveAttribute("aria-pressed", "true");

    await user.click(
      screen.getByRole("button", { name: "Documents en attente" }),
    );

    expect(setView).toHaveBeenCalledWith("documents");
  });

  it("affiche la file de validation sans charger les signalements", () => {
    mockSearch(false, "documents");

    render(<ModerationContent context="general" />);

    expect(screen.getByText("File de validation, page 1")).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Documents en attente" }),
    ).toHaveAttribute("aria-pressed", "true");
    expect(mockedReports).not.toHaveBeenCalled();
    expect(mockedOpenCount).not.toHaveBeenCalled();
  });
});
