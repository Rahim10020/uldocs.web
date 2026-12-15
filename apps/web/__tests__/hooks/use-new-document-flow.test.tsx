// @vitest-environment jsdom
import { act, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import {
  adminSettingsFixture,
  documentFixture,
  facultyTreeFixture,
  userFixture,
} from "@/__tests__/helpers/fixtures";
import {
  resetNavigation,
  routerPush,
} from "@/__tests__/helpers/next-navigation";
import { renderHookWithProviders } from "@/__tests__/helpers/render";
import { useAcademicTree } from "@/hooks/use-academic-tree";
import { useAdminSettings } from "@/hooks/use-admin-settings";
import { useCreateDocuments } from "@/hooks/use-create-documents";
import { useNewDocumentFlow } from "@/hooks/use-new-document-flow";
import { getFileKey, titleFromFileName } from "@/lib/document-upload";
import { readPdfPageCount } from "@/lib/pdf-page-count";
import { routes } from "@/lib/routes";

vi.mock("next/navigation", () => import("@/__tests__/helpers/next-navigation"));

vi.mock("@/hooks/use-academic-tree", () => ({ useAcademicTree: vi.fn() }));
vi.mock("@/hooks/use-admin-settings", () => ({
  useAdminSettings: vi.fn(),
}));
vi.mock("@/hooks/use-create-documents", () => ({
  useCreateDocuments: vi.fn(),
}));
vi.mock("@/lib/pdf-page-count", () => ({ readPdfPageCount: vi.fn() }));

const mockedTree = vi.mocked(useAcademicTree);
const mockedSettings = vi.mocked(useAdminSettings);
const mockedCreateDocuments = vi.mocked(useCreateDocuments);
const mockedReadPdfPageCount = vi.mocked(readPdfPageCount);
const mutateAsync = vi.fn();

const tree = facultyTreeFixture();
const user = userFixture();

function pdfFile(name = "Algèbre_1.pdf") {
  return new File(["contenu"], name, { type: "application/pdf" });
}

function renderFlow() {
  return renderHookWithProviders(() => useNewDocumentFlow({ user }));
}

describe("useNewDocumentFlow", () => {
  beforeEach(() => {
    resetNavigation();
    mutateAsync.mockReset();
    mockedTree.mockReset();
    mockedSettings.mockReset();
    mockedCreateDocuments.mockReset();
    mockedReadPdfPageCount.mockReset();

    mockedTree.mockReturnValue({
      data: [tree],
      isPending: false,
    } as unknown as ReturnType<typeof useAcademicTree>);
    mockedSettings.mockReturnValue({
      data: adminSettingsFixture(),
      isPending: false,
    } as unknown as ReturnType<typeof useAdminSettings>);
    mockedCreateDocuments.mockReturnValue({
      mutateAsync,
      isPending: false,
    } as unknown as ReturnType<typeof useCreateDocuments>);
    mockedReadPdfPageCount.mockResolvedValue(12);
  });

  it("préremplit la sélection académique depuis le profil", async () => {
    const { result } = renderFlow();

    await waitFor(() =>
      expect(result.current.form.getValues("faculteId")).toBe("1"),
    );
    expect(result.current.form.getValues("filiereId")).toBe("1");
    expect(result.current.form.getValues("niveauId")).toBe("1");
    expect(result.current.faculteOptions).toEqual([
      {
        value: "1",
        label: "Faculté des sciences et techniques (FST)",
      },
    ]);
    expect(result.current.filiereOptions).toHaveLength(1);
    expect(result.current.niveauOptions).toEqual([
      { value: "1", label: "L1" },
      { value: "2", label: "L2" },
    ]);
  });

  it("réinitialise la cascade quand la faculté change", async () => {
    const { result } = renderFlow();

    await waitFor(() =>
      expect(result.current.form.getValues("faculteId")).toBe("1"),
    );

    act(() => {
      result.current.form.setValue("semestreId", "1");
      result.current.form.setValue("ueId", "7");
      result.current.handleFaculteChange("2");
    });

    expect(result.current.form.getValues("filiereId")).toBe("");
    expect(result.current.form.getValues("niveauId")).toBe("");
    expect(result.current.form.getValues("semestreId")).toBe("");
    expect(result.current.form.getValues("ueId")).toBe("");
  });

  it("exige un fichier avant de passer aux détails", () => {
    const { result } = renderFlow();

    act(() => result.current.handleFilesContinue());

    expect(result.current.fileErrors).toEqual([
      "Sélectionne au moins un fichier.",
    ]);
    expect(result.current.step).toBe(1);
  });

  it("ajoute les fichiers valides, dérive les titres et ignore les formats refusés", async () => {
    const { result } = renderFlow();
    const file = pdfFile();
    const invalid = new File(["texte"], "notes.txt", { type: "text/plain" });

    await act(async () => {
      result.current.handleFilesAdd([file, invalid]);
    });

    await waitFor(() => expect(result.current.files).toHaveLength(1));

    const key = getFileKey(file);
    expect(result.current.files[0]?.format).toBe("pdf");
    expect(result.current.titles[key]).toBe(titleFromFileName(file.name));
    expect(result.current.fileErrors).toEqual([
      "Le format de « notes.txt » n'est pas accepté. Utilise PDF, DOCX, PPTX, JPG, PNG.",
    ]);

    await waitFor(() => expect(result.current.files[0]?.nbPages).toBe(12));
  });

  it("retire un fichier et son titre", async () => {
    const { result } = renderFlow();
    const file = pdfFile();

    await act(async () => {
      result.current.handleFilesAdd([file]);
    });
    await waitFor(() => expect(result.current.files).toHaveLength(1));

    const key = getFileKey(file);
    act(() => result.current.handleFileRemove(key));

    expect(result.current.files).toHaveLength(0);
    expect(result.current.titles[key]).toBeUndefined();
  });

  it("efface l'erreur de titre dès sa modification", async () => {
    const { result } = renderFlow();
    const file = pdfFile();

    await act(async () => {
      result.current.handleFilesAdd([file]);
    });
    await waitFor(() => expect(result.current.files).toHaveLength(1));

    const key = getFileKey(file);
    act(() => result.current.handleTitleChange(key, ""));
    await waitFor(() => expect(result.current.titles[key]).toBe(""));

    await act(async () => {
      await result.current.handleDetailsContinue();
    });

    expect(result.current.titleErrors[key]).toBe("Le titre est requis.");
    expect(result.current.step).toBe(1);

    act(() => result.current.handleTitleChange(key, "Nouveau titre"));

    expect(result.current.titleErrors[key]).toBeUndefined();
  });

  it("passe à l'étape de classification quand les métadonnées et les titres sont valides", async () => {
    const { result } = renderFlow();
    const file = pdfFile();

    await act(async () => {
      result.current.handleFilesAdd([file]);
      result.current.form.setValue("type", "cours");
    });
    await waitFor(() =>
      expect(result.current.form.getValues("faculteId")).toBe("1"),
    );

    await act(async () => {
      await result.current.handleDetailsContinue();
    });

    expect(result.current.step).toBe(3);
  });

  it("envoie les fichiers puis affiche le succès", async () => {
    const created = documentFixture({ id: 21, titre: "Algèbre 1" });
    mutateAsync.mockResolvedValue({ created: [created], failed: [] });
    const { result } = renderFlow();
    const file = pdfFile();

    await act(async () => {
      result.current.handleFilesAdd([file]);
      result.current.form.setValue("type", "cours");
      result.current.form.setValue("semestreId", "1");
      result.current.form.setValue("ueId", "7");
      result.current.form.setValue("certification", true);
    });
    await waitFor(() =>
      expect(result.current.form.getValues("faculteId")).toBe("1"),
    );

    await act(async () => {
      await result.current.handleClassificationContinue();
    });

    expect(mutateAsync).toHaveBeenCalledTimes(1);
    const payload = mutateAsync.mock.calls[0]?.[0] as {
      files: unknown[];
      metadata: { type: string; ueId: number; anneeAcademique: string };
      onProgress: (completed: number, total: number) => void;
    };
    expect(payload.files).toHaveLength(1);
    expect(payload.metadata.type).toBe("cours");
    expect(payload.metadata.ueId).toBe(7);
    expect(typeof payload.metadata.anneeAcademique).toBe("string");

    expect(result.current.step).toBe(4);
    expect(result.current.createdDocs.map((item) => item.id)).toEqual([21]);
    expect(result.current.progress).toEqual({ completed: 0, total: 1 });
  });

  it("garde le message générique quand les fichiers échouent pour des causes différentes", async () => {
    const file = pdfFile();
    const item = {
      id: getFileKey(file),
      file,
      format: "pdf" as const,
      nbPages: null,
    };
    mutateAsync.mockResolvedValue({
      created: [],
      failed: [
        { file: item, titre: "Algèbre 1", message: "Fichier trop lourd." },
        { file: item, titre: "Algèbre 2", message: "L'envoi a échoué." },
      ],
    });
    const { result } = renderFlow();

    await act(async () => {
      result.current.handleFilesAdd([file]);
      result.current.form.setValue("type", "cours");
      result.current.form.setValue("semestreId", "1");
      result.current.form.setValue("ueId", "7");
      result.current.form.setValue("certification", true);
    });
    await waitFor(() =>
      expect(result.current.form.getValues("faculteId")).toBe("1"),
    );

    await act(async () => {
      await result.current.handleClassificationContinue();
    });

    expect(result.current.submitError).toBe(
      "Aucun fichier n'a pu être envoyé. Vérifie ta connexion et réessaie.",
    );
  });

  it("signale l'échec quand aucun fichier n'a été créé", async () => {
    const file = pdfFile();
    mutateAsync.mockResolvedValue({
      created: [],
      failed: [
        {
          file: {
            id: getFileKey(file),
            file,
            format: "pdf",
            nbPages: null,
          },
          titre: "Algèbre 1",
          message: "L'envoi a échoué.",
        },
      ],
    });
    const { result } = renderFlow();

    await act(async () => {
      result.current.handleFilesAdd([file]);
      result.current.form.setValue("type", "cours");
      result.current.form.setValue("semestreId", "1");
      result.current.form.setValue("ueId", "7");
      result.current.form.setValue("certification", true);
    });
    await waitFor(() =>
      expect(result.current.form.getValues("faculteId")).toBe("1"),
    );

    await act(async () => {
      await result.current.handleClassificationContinue();
    });

    expect(result.current.step).toBe(1);
    // Cause unique : le bandeau reprend le message du fichier.
    expect(result.current.submitError).toBe("L'envoi a échoué.");
    expect(result.current.failed).toHaveLength(1);
  });

  it("expose l'erreur réseau de l'envoi", async () => {
    mutateAsync.mockRejectedValue(new Error("Réseau indisponible"));
    const { result } = renderFlow();
    const file = pdfFile();

    await act(async () => {
      result.current.handleFilesAdd([file]);
      result.current.form.setValue("type", "cours");
      result.current.form.setValue("semestreId", "1");
      result.current.form.setValue("ueId", "7");
      result.current.form.setValue("certification", true);
    });
    await waitFor(() =>
      expect(result.current.form.getValues("faculteId")).toBe("1"),
    );

    await act(async () => {
      await result.current.handleClassificationContinue();
    });

    expect(result.current.submitError).toBe(
      "L'envoi a échoué. Vérifie ta connexion et réessaie.",
    );
  });

  it("redirige vers la liste des documents à l'annulation confirmée", () => {
    const { result } = renderFlow();

    act(() => result.current.handleCancelRequest());
    expect(result.current.cancelOpen).toBe(true);

    act(() => result.current.handleCancelConfirm());

    expect(routerPush).toHaveBeenCalledWith(routes.documents);
    expect(result.current.cancelOpen).toBe(false);
  });
});
