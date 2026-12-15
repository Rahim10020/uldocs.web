// @vitest-environment jsdom
import { screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { documentFixture } from "@/__tests__/helpers/fixtures";
import { resetNavigation } from "@/__tests__/helpers/next-navigation";
import { renderWithProviders } from "@/__tests__/helpers/render";
import { DocumentDetailPage } from "@/app/(main)/documents/[id]/components/document-detail-page";
import { useDeleteDocument } from "@/hooks/use-delete-document";
import { useDocument } from "@/hooks/use-document";
import { useDownloadAction } from "@/hooks/use-download-document";
import { useSession } from "@/hooks/use-session";
import { useShareDocument } from "@/hooks/use-share-document";
import { useSimilarDocuments } from "@/hooks/use-similar-documents";
import { ANALYTICS_EVENTS, trackAnalyticsEvent } from "@/lib/analytics";
import { ApiError } from "@/lib/api/client";

vi.mock("next/navigation", () => import("@/__tests__/helpers/next-navigation"));

vi.mock("@/hooks/use-document", () => ({ useDocument: vi.fn() }));
vi.mock("@/hooks/use-session", () => ({ useSession: vi.fn() }));
vi.mock("@/hooks/use-similar-documents", () => ({
  useSimilarDocuments: vi.fn(),
}));
vi.mock("@/hooks/use-share-document", () => ({
  useShareDocument: vi.fn(),
}));
vi.mock("@/hooks/use-delete-document", () => ({
  useDeleteDocument: vi.fn(),
}));
vi.mock("@/hooks/use-download-document", () => ({
  useDownloadAction: vi.fn(),
}));

vi.mock("@/components/shared/favorite-button", () => ({
  FavoriteButton: () => <button type="button">Enregistrer</button>,
}));

vi.mock("@/app/(main)/documents/[id]/components/document-preview", () => ({
  DocumentPreview: () => <div data-testid="document-preview" />,
}));

vi.mock("@/lib/analytics", async (importOriginal) => {
  const actual = await importOriginal<typeof import("@/lib/analytics")>();
  return { ...actual, trackAnalyticsEvent: vi.fn() };
});

const mockedUseDocument = vi.mocked(useDocument);
const mockedUseSession = vi.mocked(useSession);
const mockedSimilar = vi.mocked(useSimilarDocuments);
const mockedShare = vi.mocked(useShareDocument);
const mockedDelete = vi.mocked(useDeleteDocument);
const mockedDownloadAction = vi.mocked(useDownloadAction);
const mockedTrackEvent = vi.mocked(trackAnalyticsEvent);
const refetch = vi.fn();

function mockDocumentQuery(overrides: Record<string, unknown> = {}) {
  mockedUseDocument.mockReturnValue({
    data: undefined,
    isPending: false,
    isError: false,
    error: null,
    refetch,
    ...overrides,
  } as unknown as ReturnType<typeof useDocument>);
}

describe("DocumentDetailPage", () => {
  beforeEach(() => {
    resetNavigation();
    refetch.mockReset();
    mockedUseDocument.mockReset();
    mockedUseSession.mockReset();
    mockedSimilar.mockReset();
    mockedShare.mockReset();
    mockedDelete.mockReset();
    mockedDownloadAction.mockReset();
    mockedTrackEvent.mockReset();

    mockDocumentQuery();
    mockedUseSession.mockReturnValue({
      user: null,
      isAuthenticated: false,
      isLoading: false,
    } as ReturnType<typeof useSession>);
    mockedSimilar.mockReturnValue({
      documents: [],
      isPending: false,
      isError: false,
    } as unknown as ReturnType<typeof useSimilarDocuments>);
    mockedShare.mockReturnValue({
      share: vi.fn(),
      isCopied: false,
    } as unknown as ReturnType<typeof useShareDocument>);
    mockedDelete.mockReturnValue({
      reset: vi.fn(),
      mutate: vi.fn(),
      isPending: false,
      isError: false,
      error: null,
    } as unknown as ReturnType<typeof useDeleteDocument>);
    mockedDownloadAction.mockReturnValue({
      download: vi.fn(),
      isPending: false,
    } as unknown as ReturnType<typeof useDownloadAction>);
  });

  it("affiche le squelette pendant le chargement", () => {
    mockDocumentQuery({ isPending: true });

    const { container } = renderWithProviders(
      <DocumentDetailPage documentId={12} />,
    );

    expect(container.querySelectorAll(".animate-pulse").length).toBeGreaterThan(
      0,
    );
    expect(screen.queryByTestId("document-preview")).not.toBeInTheDocument();
  });

  it("affiche un message dédié quand le document est introuvable", () => {
    mockDocumentQuery({
      isError: true,
      error: new ApiError("Introuvable", 404),
    });

    renderWithProviders(<DocumentDetailPage documentId={12} />);

    expect(
      screen.getByRole("heading", { name: "Document introuvable" }),
    ).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Réessayer" })).toBeNull();
    expect(
      screen.getByRole("link", { name: "Parcourir les documents" }),
    ).toBeInTheDocument();
  });

  it("affiche l'erreur générique et permet de réessayer", async () => {
    const user = userEvent.setup();
    mockDocumentQuery({
      isError: true,
      error: new ApiError("Erreur serveur", 500),
    });

    renderWithProviders(<DocumentDetailPage documentId={12} />);

    expect(
      screen.getByRole("heading", {
        name: "Impossible de charger le document",
      }),
    ).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Réessayer" }));

    expect(refetch).toHaveBeenCalledTimes(1);
  });

  it("affiche le document et suit l'événement de consultation", async () => {
    mockDocumentQuery({
      data: documentFixture({ titre: "Algèbre linéaire — espaces vectoriels" }),
    });

    renderWithProviders(<DocumentDetailPage documentId={12} />);

    expect(
      screen.getByRole("heading", {
        name: "Algèbre linéaire — espaces vectoriels",
      }),
    ).toBeInTheDocument();
    expect(screen.getByTestId("document-preview")).toBeInTheDocument();
    expect(mockedUseDocument).toHaveBeenCalledWith(12);

    await waitFor(() =>
      expect(mockedTrackEvent).toHaveBeenCalledWith(
        ANALYTICS_EVENTS.documentViewed,
      ),
    );
    expect(mockedTrackEvent).toHaveBeenCalledTimes(1);
  });

  it("remplace l'aperçu et le téléchargement par le bandeau d'un document retiré", () => {
    mockDocumentQuery({
      data: documentFixture({
        titre: "Annale retirée",
        statut: "retire",
        retrait: {
          raison: "Contenu protégé par le droit d'auteur.",
          date: "2026-12-10T09:00:00.000Z",
        },
      }),
    });

    renderWithProviders(<DocumentDetailPage documentId={12} />);

    expect(
      screen.getByRole("heading", { name: "Document retiré" }),
    ).toBeInTheDocument();
    expect(
      screen.getByText("Contenu protégé par le droit d'auteur."),
    ).toBeInTheDocument();
    expect(screen.queryByTestId("document-preview")).not.toBeInTheDocument();
    expect(screen.queryByRole("button", { name: /Télécharger/ })).toBeNull();
    expect(
      screen.queryByRole("button", { name: "Ouvrir l'aperçu en plein écran" }),
    ).toBeNull();
  });

  it("garde l'aperçu et le téléchargement d'un document publié", () => {
    mockDocumentQuery({ data: documentFixture() });

    renderWithProviders(<DocumentDetailPage documentId={12} />);

    expect(
      screen.queryByRole("heading", { name: "Document retiré" }),
    ).toBeNull();
    expect(screen.getByTestId("document-preview")).toBeInTheDocument();
    expect(
      screen.getAllByRole("button", { name: /Télécharger/ }).length,
    ).toBeGreaterThan(0);
  });
});
