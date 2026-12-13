// @vitest-environment jsdom
import { act, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { adminSettingsFixture } from "@/__tests__/helpers/fixtures";
import {
  createTestQueryClient,
  renderHookWithProviders,
} from "@/__tests__/helpers/render";
import { useAdminDocumentBulkDelete } from "@/hooks/use-admin-document-bulk-delete";
import { useUpdateAdminSettings } from "@/hooks/use-admin-settings";
import { useAdminUserUpdate } from "@/hooks/use-admin-user-update";

vi.mock("@/lib/api/documents", () => ({ deleteDocument: vi.fn() }));
vi.mock("@/lib/api/admin", () => ({ updateAdminUser: vi.fn() }));
vi.mock("@/lib/api/admin-settings", () => ({
  getAdminSettings: vi.fn(),
  updateAdminSettings: vi.fn(),
}));

import { updateAdminUser } from "@/lib/api/admin";
import { updateAdminSettings } from "@/lib/api/admin-settings";
import { deleteDocument } from "@/lib/api/documents";

const mockedUpdateUser = vi.mocked(updateAdminUser);
const mockedUpdateSettings = vi.mocked(updateAdminSettings);
const mockedDeleteDocument = vi.mocked(deleteDocument);

describe("hooks admin mutations", () => {
  beforeEach(() => vi.clearAllMocks());

  it("met à jour un utilisateur puis invalide les caches", async () => {
    mockedUpdateUser.mockResolvedValue(userFixture());
    const queryClient = createTestQueryClient();
    const invalidateSpy = vi.spyOn(queryClient, "invalidateQueries");
    const { result } = renderHookWithProviders(() => useAdminUserUpdate(), {
      queryClient,
    });

    await act(async () => {
      await result.current.mutateAsync({
        id: 1,
        payload: { role: "moderateur", raison: "Promotion pour test" },
      });
    });

    expect(mockedUpdateUser).toHaveBeenCalledWith(1, {
      role: "moderateur",
      raison: "Promotion pour test",
    });
    await waitFor(() => expect(invalidateSpy).toHaveBeenCalled());
  });

  it("supprime les documents par lots de cinq", async () => {
    mockedDeleteDocument.mockResolvedValue(undefined);
    const queryClient = createTestQueryClient();
    const invalidateSpy = vi.spyOn(queryClient, "invalidateQueries");
    const { result } = renderHookWithProviders(
      () => useAdminDocumentBulkDelete(),
      { queryClient },
    );

    await act(async () => {
      await result.current.mutateAsync([1, 2, 3, 4, 5, 6]);
    });

    expect(mockedDeleteDocument).toHaveBeenCalledTimes(6);
    await waitFor(() => expect(invalidateSpy).toHaveBeenCalled());
  });

  it("met en cache les paramètres mis à jour", async () => {
    const settings = adminSettingsFixture({ maintenanceMode: true });
    mockedUpdateSettings.mockResolvedValue(settings);
    const queryClient = createTestQueryClient();
    const { result } = renderHookWithProviders(() => useUpdateAdminSettings(), {
      queryClient,
    });

    await act(async () => {
      await result.current.mutateAsync(settings);
    });

    expect(mockedUpdateSettings).toHaveBeenCalledWith(settings);
    expect(queryClient.getQueryData(["admin", "settings"])).toEqual(settings);
  });
});

function userFixture() {
  return {
    id: 1,
    nom: "Aminata Diop",
    email: "aminata.diop@etu.ul.edu",
    avatarUrl: null,
    role: "moderateur" as const,
    statut: "actif" as const,
    faculteId: 1,
    filiereId: 1,
    niveauId: 1,
    emailVerifie: true,
    points: 42,
    nbDocumentsUploades: 3,
    dateInscription: "2025-09-01T10:00:00.000Z",
    derniereConnexion: null,
  };
}
