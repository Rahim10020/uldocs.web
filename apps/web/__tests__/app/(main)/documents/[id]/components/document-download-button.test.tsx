// @vitest-environment jsdom
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { DocumentDownloadButton } from "@/app/(main)/documents/[id]/components/document-download-button";
import { useDownloadAction } from "@/hooks/use-download-document";

vi.mock("@/hooks/use-download-document", () => ({
  useDownloadAction: vi.fn(),
}));

const mockedUseDownloadAction = vi.mocked(useDownloadAction);
const download = vi.fn();

function mockAction(isPending = false) {
  mockedUseDownloadAction.mockReturnValue({
    download,
    isPending,
  } as ReturnType<typeof useDownloadAction>);
}

describe("DocumentDownloadButton", () => {
  beforeEach(() => {
    download.mockReset();
    mockedUseDownloadAction.mockReset();
    mockAction();
  });

  it("nettoie le nom du fichier et transmet le callback de succès", async () => {
    const user = userEvent.setup();
    const onDownloaded = vi.fn();
    render(
      <DocumentDownloadButton
        documentId={12}
        fileName="Algèbre / S1"
        onDownloaded={onDownloaded}
      />,
    );

    await user.click(screen.getByRole("button", { name: "Télécharger" }));

    expect(download).toHaveBeenCalledWith(12, "Algèbre - S1", {
      onSuccess: onDownloaded,
    });
  });

  it("affiche l'état de chargement", () => {
    mockAction(true);

    render(<DocumentDownloadButton documentId={12} fileName="Algèbre" />);

    expect(
      screen.getByRole("button", { name: "Téléchargement…" }),
    ).toBeDisabled();
  });

  it("utilise le même comportement en variante ligne", async () => {
    const user = userEvent.setup();
    render(
      <DocumentDownloadButton documentId={7} fileName="Cours" variant="row" />,
    );

    await user.click(screen.getByRole("button", { name: "Télécharger" }));

    expect(download).toHaveBeenCalledWith(7, "Cours", { onSuccess: undefined });
  });

  it("retombe sur un nom générique quand le titre est vide après nettoyage", async () => {
    const user = userEvent.setup();
    render(<DocumentDownloadButton documentId={3} fileName="///" />);

    await user.click(screen.getByRole("button", { name: "Télécharger" }));

    expect(download).toHaveBeenCalledWith(3, "document", {
      onSuccess: undefined,
    });
  });
});
