// @vitest-environment jsdom
import { waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { userFixture } from "../helpers/fixtures";
import { renderHookWithProviders } from "../helpers/render";

vi.mock("@/lib/api/auth", () => ({
  getSession: vi.fn(),
}));

import { useSession } from "@/hooks/use-session";
import { getSession } from "@/lib/api/auth";

const mockedGetSession = vi.mocked(getSession);

describe("useSession", () => {
  beforeEach(() => {
    mockedGetSession.mockReset();
  });

  it("expose un utilisateur anonyme quand la session est absente", async () => {
    mockedGetSession.mockResolvedValue(null);

    const { result } = renderHookWithProviders(() => useSession());

    expect(result.current.isLoading).toBe(true);

    await waitFor(() => expect(result.current.isLoading).toBe(false));

    expect(result.current.user).toBeNull();
    expect(result.current.isAuthenticated).toBe(false);
    expect(result.current.isModerator).toBe(false);
    expect(result.current.isAdmin).toBe(false);
    expect(mockedGetSession).toHaveBeenCalledTimes(1);
  });

  it("détecte un étudiant authentifié", async () => {
    mockedGetSession.mockResolvedValue(userFixture());

    const { result } = renderHookWithProviders(() => useSession());

    await waitFor(() => expect(result.current.isLoading).toBe(false));

    expect(result.current.user?.email).toBe("aminata.diop@etu.ul.edu");
    expect(result.current.isAuthenticated).toBe(true);
    expect(result.current.isModerator).toBe(false);
    expect(result.current.isAdmin).toBe(false);
  });

  it.each(["moderateur", "admin"] as const)(
    "reconnaît le rôle %s comme modérateur",
    async (role) => {
      mockedGetSession.mockResolvedValue(userFixture({ role }));

      const { result } = renderHookWithProviders(() => useSession());

      await waitFor(() => expect(result.current.isLoading).toBe(false));

      expect(result.current.isModerator).toBe(true);
      expect(result.current.isAdmin).toBe(role === "admin");
    },
  );
});
