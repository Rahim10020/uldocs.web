// @vitest-environment jsdom
import { act } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { useCreateDocuments } from "@/hooks/use-create-documents";
import { ANALYTICS_EVENTS, trackAnalyticsEvent } from "@/lib/analytics";
import { createDocument } from "@/lib/api/documents";
import { ApiError } from "@/lib/api/errors";
import { queryKeys } from "@/lib/query-keys";
import type {
  UploadDocumentsResult,
  UploadFileItem,
} from "@/types/document-upload";
import { documentFixture } from "../helpers/fixtures";
import {
  createTestQueryClient,
  renderHookWithProviders,
} from "../helpers/render";

vi.mock("@/lib/api/documents", () => ({
  createDocument: vi.fn(),
}));

vi.mock("@/lib/analytics", async (importOriginal) => {
  const actual = await importOriginal<typeof import("@/lib/analytics")>();
  return { ...actual, trackAnalyticsEvent: vi.fn() };
});

const mockedCreateDocument = vi.mocked(createDocument);
const mockedTrackEvent = vi.mocked(trackAnalyticsEvent);

function fileItem(name: string): UploadFileItem {
  return {
    id: name,
    file: new File(["contenu"], name, { type: "application/pdf" }),
    format: "pdf",
    nbPages: 12,
  };
}

const metadata = {
  type: "cours" as const,
  ueId: 7,
  anneeAcademique: "2025-2026",
};

describe("useCreateDocuments", () => {
  beforeEach(() => {
    mockedCreateDocument.mockReset();
    mockedTrackEvent.mockReset();
  });

  it("envoie les fichiers en séquentiel avec des titres nettoyés", async () => {
    mockedCreateDocument
      .mockResolvedValueOnce(documentFixture({ id: 1 }))
      .mockResolvedValueOnce(documentFixture({ id: 2 }));
    const onProgress = vi.fn();
    const queryClient = createTestQueryClient();
    const invalidateSpy = vi.spyOn(queryClient, "invalidateQueries");
    const { result } = renderHookWithProviders(() => useCreateDocuments(), {
      queryClient,
    });

    const files = [fileItem("cours-1.pdf"), fileItem("cours-2.pdf")];
    let output: UploadDocumentsResult | null = null;

    await act(async () => {
      output = await result.current.mutateAsync({
        files,
        titles: {
          "cours-1.pdf": "  Chapitre 1  ",
          "cours-2.pdf": "Chapitre 2",
        },
        metadata,
        onProgress,
      });
    });

    const upload = output as UploadDocumentsResult | null;
    expect(upload).not.toBeNull();
    expect(upload?.created).toHaveLength(2);
    expect(upload?.failed).toHaveLength(0);
    expect(mockedCreateDocument).toHaveBeenCalledTimes(2);

    const firstFormData = mockedCreateDocument.mock.calls[0]?.[0] as FormData;
    expect(firstFormData.get("titre")).toBe("Chapitre 1");
    expect(firstFormData.get("type")).toBe("cours");
    expect(firstFormData.get("ueId")).toBe("7");
    expect(firstFormData.get("anneeAcademique")).toBe("2025-2026");
    expect(firstFormData.get("nbPages")).toBe("12");

    expect(onProgress.mock.calls).toEqual([
      [1, 2],
      [2, 2],
    ]);
    expect(invalidateSpy).toHaveBeenCalledWith({
      queryKey: queryKeys.documents.all,
    });
    expect(mockedTrackEvent).toHaveBeenCalledWith(
      ANALYTICS_EVENTS.documentUploaded,
    );
  });

  it("renvoie les succès partiels et traduit chaque erreur", async () => {
    mockedCreateDocument
      .mockRejectedValueOnce(new ApiError("Trop volumineux", 413))
      .mockRejectedValueOnce(new ApiError("Session expirée", 401))
      .mockRejectedValueOnce(new ApiError("Métadonnées invalides", 400))
      .mockRejectedValueOnce(new ApiError("Erreur serveur", 500))
      .mockResolvedValueOnce(documentFixture({ id: 9 }));
    const { result } = renderHookWithProviders(() => useCreateDocuments());

    const files = [
      fileItem("a.pdf"),
      fileItem("b.pdf"),
      fileItem("c.pdf"),
      fileItem("d.pdf"),
      fileItem("e.pdf"),
    ];
    let output: UploadDocumentsResult | null = null;

    await act(async () => {
      output = await result.current.mutateAsync({
        files,
        titles: {},
        metadata,
      });
    });

    const upload = output as UploadDocumentsResult | null;
    expect(upload?.created.map((item) => item.id)).toEqual([9]);
    expect(upload?.failed.map((failure) => failure.message)).toEqual([
      "Le fichier dépasse la taille maximale autorisée.",
      "Ta session a expiré. Reconnecte-toi.",
      "Les informations du document sont invalides.",
      "L'envoi a échoué. Réessaie.",
    ]);
    expect(mockedTrackEvent).toHaveBeenCalledWith(
      ANALYTICS_EVENTS.documentUploaded,
    );
  });

  it("ne suit pas l'événement quand aucun fichier n'a été créé", async () => {
    mockedCreateDocument.mockRejectedValue(new ApiError("Erreur serveur", 500));
    const { result } = renderHookWithProviders(() => useCreateDocuments());

    await act(async () => {
      await result.current.mutateAsync({
        files: [fileItem("a.pdf")],
        titles: {},
        metadata,
      });
    });

    expect(mockedTrackEvent).not.toHaveBeenCalled();
  });
});
