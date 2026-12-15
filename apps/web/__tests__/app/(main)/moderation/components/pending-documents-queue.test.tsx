// @vitest-environment jsdom
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import {
  documentListItemFixture,
  userFixture,
} from "@/__tests__/helpers/fixtures";
import { PendingDocumentsQueue } from "@/app/(main)/moderation/components/pending-documents-queue";
import { usePendingDocumentDecision } from "@/hooks/use-pending-document-decision";
import { usePendingDocuments } from "@/hooks/use-pending-documents";
import { useSession } from "@/hooks/use-session";
import { ApiError } from "@/lib/api/errors";

vi.mock("@/hooks/use-session", () => ({ useSession: vi.fn() }));
vi.mock("@/hooks/use-pending-documents", () => ({
  usePendingDocuments: vi.fn(),
}));
vi.mock("@/hooks/use-pending-document-decision", () => ({
  usePendingDocumentDecision: vi.fn(),
}));

const mockedSession = vi.mocked(useSession);
const mockedDocuments = vi.mocked(usePendingDocuments);
const mockedDecision = vi.mocked(usePendingDocumentDecision);
const mutate = vi.fn();
const onPageChange = vi.fn();

const pending = documentListItemFixture({
  id: 41,
  titre: "Partiel d'algèbre",
  statut: "en_attente",
  uploader: { id: 77, nom: "Yao Mensah" },
});

function mockList(documents = [pending], overrides = {}) {
  mockedDocuments.mockReturnValue({
    data: { data: documents, total: documents.length, page: 1, pageSize: 6 },
    isPending: false,
    isError: false,
    isSuccess: true,
    isPlaceholderData: false,
    refetch: vi.fn(),
    ...overrides,
  } as unknown as ReturnType<typeof usePendingDocuments>);
}

function mockDecision(overrides = {}) {
  mockedDecision.mockReturnValue({
    mutate,
    reset: vi.fn(),
    isPending: false,
    isError: false,
    error: null,
    variables: undefined,
    ...overrides,
  } as unknown as ReturnType<typeof usePendingDocumentDecision>);
}

function mockUser(role: "moderateur" | "admin" = "moderateur", id = 1) {
  mockedSession.mockReturnValue({
    user: userFixture({ id, role }),
  } as ReturnType<typeof useSession>);
}

describe("PendingDocumentsQueue", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockUser();
    mockList();
    mockDecision();
  });

  it("affiche le compteur et la carte du document", () => {
    render(<PendingDocumentsQueue page={1} onPageChange={onPageChange} />);

    expect(
      screen.getByText("1 document en attente de validation"),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "Partiel d'algèbre" }),
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Consulter" })).toHaveAttribute(
      "href",
      "/documents/41",
    );
    expect(screen.getByRole("link", { name: "Yao Mensah" })).toHaveAttribute(
      "href",
      "/profil/77",
    );
  });

  it("publie le document en un clic", async () => {
    const user = userEvent.setup();
    render(<PendingDocumentsQueue page={1} onPageChange={onPageChange} />);

    await user.click(screen.getByRole("button", { name: "Publier" }));

    expect(mutate).toHaveBeenCalledWith(
      { documentId: 41, payload: { decision: "publier" } },
      expect.any(Object),
    );
  });

  it("exige une raison avant de refuser", async () => {
    const user = userEvent.setup();
    render(<PendingDocumentsQueue page={1} onPageChange={onPageChange} />);

    await user.click(screen.getByRole("button", { name: "Refuser" }));
    const dialog = await screen.findByRole("dialog");

    await user.type(within(dialog).getByLabelText("Raison du refus"), "court");
    await user.click(
      within(dialog).getByRole("button", { name: "Refuser le document" }),
    );

    expect(within(dialog).getByRole("alert")).toHaveTextContent(
      "La raison doit contenir au moins 10 caractères.",
    );
    expect(mutate).not.toHaveBeenCalled();

    await user.type(
      within(dialog).getByLabelText("Raison du refus"),
      " : fichier illisible",
    );
    await user.click(
      within(dialog).getByRole("button", { name: "Refuser le document" }),
    );

    expect(mutate).toHaveBeenCalledWith(
      {
        documentId: 41,
        payload: { decision: "refuser", raison: "court : fichier illisible" },
      },
      expect.any(Object),
    );
  });

  it("traduit l'erreur de l'API sans afficher son texte brut", () => {
    mockDecision({
      isError: true,
      error: new ApiError("détail interne", 409, "ALREADY_PROCESSED"),
    });

    render(<PendingDocumentsQueue page={1} onPageChange={onPageChange} />);

    expect(screen.getByRole("alert")).toHaveTextContent(
      "Ce document a déjà été traité par un autre membre de l'équipe.",
    );
    expect(screen.queryByText("détail interne")).not.toBeInTheDocument();
  });

  it("masque les décisions d'un modérateur sur son propre document", () => {
    mockUser("moderateur", 77);

    render(<PendingDocumentsQueue page={1} onPageChange={onPageChange} />);

    expect(
      screen.queryByRole("button", { name: "Publier" }),
    ).not.toBeInTheDocument();
    expect(
      screen.getByText(
        "Un autre membre de l'équipe doit valider ton document.",
      ),
    ).toBeInTheDocument();
  });

  it("laisse un administrateur décider sur son propre document", () => {
    mockUser("admin", 77);

    render(<PendingDocumentsQueue page={1} onPageChange={onPageChange} />);

    expect(screen.getByRole("button", { name: "Publier" })).toBeEnabled();
  });

  it("affiche l'état vide", () => {
    mockList([]);

    render(<PendingDocumentsQueue page={1} onPageChange={onPageChange} />);

    expect(screen.getByText("Aucun document en attente")).toBeInTheDocument();
  });

  it("revient à la dernière page existante quand la page courante est vidée", () => {
    mockList([], {
      data: { data: [], total: 6, page: 2, pageSize: 6 },
    });

    render(<PendingDocumentsQueue page={2} onPageChange={onPageChange} />);

    expect(onPageChange).toHaveBeenCalledWith(1);
  });
});
