// @vitest-environment jsdom
import { waitFor } from "@testing-library/react";
import type { PublicUserProfile, Utilisateur } from "shared";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { getPublicUserProfile } from "@/lib/api/users";
import { renderHookWithProviders } from "../helpers/render";

vi.mock("@/lib/api/users", () => ({ getPublicUserProfile: vi.fn() }));
vi.mock("@/hooks/use-academic-tree", () => ({
  useAcademicTree: () => ({ data: [], isPending: false }),
}));
vi.mock("@/hooks/use-my-documents", () => ({
  useMyDocuments: () => ({ data: { total: 4 } }),
}));

import { useProfileSummary } from "@/hooks/use-profile-summary";

const mockedGetPublicUserProfile = vi.mocked(getPublicUserProfile);

const user = {
  id: 35,
  nom: "Ama Koffi",
  points: 12,
  faculteId: null,
  filiereId: null,
  niveauId: null,
} as Utilisateur;

const profile: PublicUserProfile = {
  id: 35,
  nom: "Ama Koffi",
  avatarUrl: null,
  faculteId: null,
  filiereId: null,
  niveauId: null,
  points: 12,
  stats: { documents: 4, views: 37, downloads: 5 },
  rank: { position: 2, totalContributors: 4 },
};

describe("useProfileSummary", () => {
  beforeEach(() => {
    mockedGetPublicUserProfile.mockReset();
  });

  it("affiche les vues, le rang et les badges réels du compte", async () => {
    mockedGetPublicUserProfile.mockResolvedValue(profile);

    const { result } = renderHookWithProviders(() => useProfileSummary(user));

    await waitFor(() => expect(result.current.rank).not.toBeNull());
    expect(mockedGetPublicUserProfile).toHaveBeenCalledWith(35);
    expect(result.current).toMatchObject({
      documentsCount: 4,
      points: 12,
      views: 37,
      rank: { position: 2, totalContributors: 4 },
    });
    expect(result.current.badges.map((badge) => badge.id)).toEqual([
      "premier-upload",
      "top-du-mois",
    ]);
  });

  it("n'invente rien tant que le profil public n'est pas chargé", () => {
    mockedGetPublicUserProfile.mockReturnValue(new Promise(() => {}));

    const { result } = renderHookWithProviders(() => useProfileSummary(user));

    expect(result.current).toMatchObject({ views: 0, rank: null, badges: [] });
  });
});
