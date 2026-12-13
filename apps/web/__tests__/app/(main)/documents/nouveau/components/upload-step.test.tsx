// @vitest-environment jsdom
import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { adminSettingsFixture } from "@/__tests__/helpers/fixtures";
import { UploadStep } from "@/app/(main)/documents/nouveau/components/upload-step";
import type { NewDocumentFlowController } from "@/hooks/use-new-document-flow";
import { MAX_UPLOAD_FILES } from "@/lib/document-upload";
import type { UploadFileItem } from "@/types/document-upload";

function fileItem(name: string, id = name): UploadFileItem {
  return {
    id,
    file: new File(["contenu"], name, { type: "application/pdf" }),
    format: "pdf",
    nbPages: 3,
  };
}

function createFlow(overrides: Record<string, unknown> = {}) {
  const flow = {
    settings: adminSettingsFixture(),
    settingsLoading: false,
    files: [],
    fileErrors: [],
    handleFilesAdd: vi.fn(),
    handleFileRemove: vi.fn(),
    handleFilesContinue: vi.fn(),
    ...overrides,
  };

  return flow as unknown as NewDocumentFlowController & typeof flow;
}

function pdfFile(name: string) {
  return new File(["contenu"], name, { type: "application/pdf" });
}

describe("UploadStep", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("affiche les formats et la taille maximale autorisés", () => {
    render(<UploadStep flow={createFlow()} />);

    expect(
      screen.getByText("Sélectionner les documents à importer"),
    ).toBeInTheDocument();
    expect(
      screen.getAllByText(
        /Formats acceptés : PDF, DOCX, PPTX, JPG, PNG • Taille max : 20 Mo/,
      ).length,
    ).toBeGreaterThan(0);
    expect(
      screen.getByLabelText("Sélectionner des documents à importer"),
    ).toHaveAttribute("accept", expect.stringContaining(".pdf"));
  });

  it("transmet les fichiers sélectionnés au parcours", async () => {
    const user = userEvent.setup();
    const flow = createFlow();
    render(<UploadStep flow={flow} />);
    const file = pdfFile("cours.pdf");

    await user.upload(
      screen.getByLabelText("Sélectionner des documents à importer"),
      file,
    );

    expect(flow.handleFilesAdd).toHaveBeenCalledWith([file]);
  });

  it("accepte le glisser-déposer", () => {
    const flow = createFlow();
    render(<UploadStep flow={flow} />);
    const file = pdfFile("cours.pdf");

    fireEvent.drop(
      screen.getByLabelText("Sélectionner des documents à importer"),
      { dataTransfer: { files: [file] } },
    );

    expect(flow.handleFilesAdd).toHaveBeenCalledWith([file]);
  });

  it("liste les fichiers retenus et permet de les retirer", async () => {
    const user = userEvent.setup();
    const flow = createFlow({
      files: [fileItem("cours.pdf", "fichier-1")],
    });
    render(<UploadStep flow={flow} />);

    expect(screen.getByText("cours.pdf")).toBeInTheDocument();
    expect(screen.getByText(/3 pages/)).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Retirer cours.pdf" }));

    expect(flow.handleFileRemove).toHaveBeenCalledWith("fichier-1");
  });

  it("désactive la sélection quand la limite est atteinte", () => {
    const files = Array.from({ length: MAX_UPLOAD_FILES }, (_, index) =>
      fileItem(`cours-${index}.pdf`),
    );
    render(<UploadStep flow={createFlow({ files })} />);

    expect(
      screen.getByLabelText("Sélectionner des documents à importer"),
    ).toBeDisabled();
  });

  it("affiche les erreurs de sélection", () => {
    render(
      <UploadStep
        flow={createFlow({
          fileErrors: [
            "Le format n'est pas accepté.",
            "Le fichier est trop lourd.",
          ],
        })}
      />,
    );

    const alert = screen.getByRole("alert");
    expect(alert).toHaveTextContent("Le format n'est pas accepté.");
    expect(alert).toHaveTextContent("Le fichier est trop lourd.");
  });

  it("affiche le bouton de continuation seulement avec des fichiers", async () => {
    const user = userEvent.setup();
    const flow = createFlow({
      files: [fileItem("cours.pdf")],
    });
    render(<UploadStep flow={flow} />);

    await user.click(screen.getByRole("button", { name: "Continuer" }));

    expect(flow.handleFilesContinue).toHaveBeenCalledTimes(1);
  });

  it("respecte la configuration admin", () => {
    render(
      <UploadStep
        flow={createFlow({
          settings: adminSettingsFixture({
            maxUploadSizeMb: 50,
            allowedFormats: ["pdf"],
          }),
        })}
      />,
    );

    expect(
      screen.getAllByText(/Formats acceptés : PDF • Taille max : 50 Mo/).length,
    ).toBeGreaterThan(0);
  });
});
