// @vitest-environment jsdom
import { act } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { useRegister } from "@/hooks/use-register";
import { ANALYTICS_EVENTS, trackAnalyticsEvent } from "@/lib/analytics";
import { register } from "@/lib/api/auth";
import { queryKeys } from "@/lib/query-keys";
import { userFixture } from "../helpers/fixtures";
import {
  createTestQueryClient,
  renderHookWithProviders,
} from "../helpers/render";

vi.mock("@/lib/api/auth", () => ({
  register: vi.fn(),
}));

vi.mock("@/lib/analytics", async (importOriginal) => {
  const actual = await importOriginal<typeof import("@/lib/analytics")>();
  return { ...actual, trackAnalyticsEvent: vi.fn() };
});

const mockedRegister = vi.mocked(register);
const mockedTrackEvent = vi.mocked(trackAnalyticsEvent);

describe("useRegister", () => {
  beforeEach(() => {
    mockedRegister.mockReset();
    mockedTrackEvent.mockReset();
  });

  it("enregistre l'utilisateur, met à jour le cache et invalide les documents", async () => {
    const user = userFixture();
    mockedRegister.mockResolvedValue(user);
    const queryClient = createTestQueryClient();
    const invalidateSpy = vi.spyOn(queryClient, "invalidateQueries");
    const { result } = renderHookWithProviders(() => useRegister(), {
      queryClient,
    });

    await act(async () => {
      await result.current.mutateAsync({
        nom: "Aminata Diop",
        email: "aminata.diop@etu.ul.edu",
        motDePasse: "MotDePasse123!",
      });
    });

    expect(mockedRegister).toHaveBeenCalledWith({
      nom: "Aminata Diop",
      email: "aminata.diop@etu.ul.edu",
      motDePasse: "MotDePasse123!",
    });
    expect(queryClient.getQueryData(queryKeys.auth.me)).toEqual(user);
    expect(invalidateSpy).toHaveBeenCalledWith({
      queryKey: queryKeys.documents.all,
    });
    expect(mockedTrackEvent).toHaveBeenCalledWith(
      ANALYTICS_EVENTS.accountRegistered,
    );
  });
});
