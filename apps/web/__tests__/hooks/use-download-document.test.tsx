// @vitest-environment jsdom
import { act, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { useSession } from "@/hooks/use-session";
import { ANALYTICS_EVENTS, trackAnalyticsEvent } from "@/lib/analytics";
import { downloadDocument } from "@/lib/api/documents";
import { queryKeys } from "@/lib/query-keys";
import { resetNavigation, routerPush } from "../helpers/next-navigation";
import {
  createTestQueryClient,
  renderHookWithProviders,
} from "../helpers/render";

vi.mock("next/navigation", () => import("../helpers/next-navigation"));

vi.mock("@/lib/api/documents", () => ({
  downloadDocument: vi.fn(),
}));

vi.mock("@/lib/analytics", async (importOriginal) => {
  const actual = await importOriginal<typeof import("@/lib/analytics")>();
  return { ...actual, trackAnalyticsEvent: vi.fn() };
});

vi.mock("@/hooks/use-session", () => ({
  useSession: vi.fn(),
}));

import {
  useDownloadAction,
  useDownloadDocument,
} from "@/hooks/use-download-document";

const mockedDownloadDocument = vi.mocked(downloadDocument);
const mockedTrackEvent = vi.mocked(trackAnalyticsEvent);
const mockedUseSession = vi.mocked(useSession);

function mockSession(isAuthenticated: boolean, isLoading = false) {
  mockedUseSession.mockReturnValue({
    isAuthenticated,
    isLoading,
  } as ReturnType<typeof useSession>);
}

describe("useDownloadDocument", () => {
  let clickSpy: ReturnType<typeof vi.spyOn>;

  beforeEach(() => {
    mockedDownloadDocument.mockReset();
    mockedTrackEvent.mockReset();
    clickSpy = vi
      .spyOn(HTMLAnchorElement.prototype, "click")
      .mockImplementation(() => {});
  });

  afterEach(() => {
    clickSpy.mockRestore();
  });

  it("lance le téléchargement, suit l'événement et invalide les documents", async () => {
    mockedDownloadDocument.mockResolvedValue({
      url: "https://files.example.test/algebre.pdf",
    });
    const queryClient = createTestQueryClient();
    const invalidateSpy = vi.spyOn(queryClient, "invalidateQueries");
    const { result } = renderHookWithProviders(() => useDownloadDocument(), {
      queryClient,
    });

    await act(async () => {
      await result.current.mutateAsync({ id: 12, fileName: "algebre" });
    });

    expect(mockedDownloadDocument).toHaveBeenCalledWith(12);
    expect(clickSpy).toHaveBeenCalledTimes(1);
    expect(mockedTrackEvent).toHaveBeenCalledWith(
      ANALYTICS_EVENTS.documentDownloaded,
    );
    expect(invalidateSpy).toHaveBeenCalledWith({
      queryKey: queryKeys.documents.all,
    });
  });

  it("conserve l'extension du fichier téléchargé", async () => {
    mockedDownloadDocument.mockResolvedValue({
      url: "https://files.example.test/algebre.pdf",
    });
    const createElementSpy = vi.spyOn(document, "createElement");
    const { result } = renderHookWithProviders(() => useDownloadDocument());

    await act(async () => {
      await result.current.mutateAsync({ id: 12, fileName: "algebre" });
    });

    const anchor = createElementSpy.mock.results
      .map((entry) => entry.value)
      .find((element) => element instanceof HTMLAnchorElement);

    expect(anchor?.download).toBe("algebre.pdf");
    createElementSpy.mockRestore();
  });
});

describe("useDownloadAction", () => {
  beforeEach(() => {
    resetNavigation();
    window.history.replaceState({}, "", "/documents/12");
  });

  afterEach(() => {
    resetNavigation();
  });

  it("ne fait rien pendant le chargement de la session", () => {
    mockSession(false, true);

    const { result } = renderHookWithProviders(() => useDownloadAction());
    act(() => result.current.download(12, "algebre"));

    expect(routerPush).not.toHaveBeenCalled();
    expect(mockedDownloadDocument).not.toHaveBeenCalled();
    expect(result.current.isPending).toBe(true);
  });

  it("redirige vers la connexion si l'utilisateur est anonyme", () => {
    mockSession(false);
    const onRequireAuth = vi.fn();

    const { result } = renderHookWithProviders(() =>
      useDownloadAction({ onRequireAuth }),
    );
    act(() => result.current.download(12, "algebre"));

    expect(onRequireAuth).toHaveBeenCalledTimes(1);
    expect(routerPush).toHaveBeenCalledWith(
      `/connexion?next=${encodeURIComponent("/documents/12")}`,
    );
    expect(mockedDownloadDocument).not.toHaveBeenCalled();
  });

  it("télécharge directement si l'utilisateur est authentifié", async () => {
    mockSession(true);
    mockedDownloadDocument.mockResolvedValue({
      url: "https://files.example.test/algebre.pdf",
    });
    const onSuccess = vi.fn();

    const { result } = renderHookWithProviders(() => useDownloadAction());

    await act(async () => {
      result.current.download(12, "algebre", { onSuccess });
    });

    await waitFor(() => expect(onSuccess).toHaveBeenCalledTimes(1));
    expect(routerPush).not.toHaveBeenCalled();
  });
});
