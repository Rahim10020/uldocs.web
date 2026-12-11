import type { UserPreferences } from "shared";
import { beforeEach, describe, expect, it } from "vitest";
import { mockRequest } from "@/lib/mocks/handlers";
import { resetMockUserPreferences } from "@/lib/mocks/preferences";
import {
  loginMock,
  MOCK_PASSWORD,
  MOCK_USERS,
  resetMockAuth,
} from "@/lib/mocks/users";

const ENDPOINT = "/users/me/preferences";

function updatePreferences(payload: Record<string, unknown>) {
  return mockRequest(ENDPOINT, {
    method: "PATCH",
    body: JSON.stringify(payload),
  }) as Promise<UserPreferences>;
}

describe("mocks des préférences de compte", () => {
  beforeEach(() => {
    resetMockUserPreferences();
    resetMockAuth();
  });

  it("renvoie les valeurs par défaut sans préférences enregistrées", async () => {
    const preferences = (await mockRequest(ENDPOINT)) as UserPreferences;

    expect(preferences).toEqual({
      langue: "fr",
      notifications: {
        newDocuments: true,
        documentInteractions: true,
      },
    });
  });

  it("fusionne partiellement les notifications", async () => {
    const preferences = await updatePreferences({
      notifications: { newDocuments: false },
    });

    expect(preferences.notifications).toEqual({
      newDocuments: false,
      documentInteractions: true,
    });
  });

  it("conserve les préférences après une nouvelle lecture", async () => {
    await updatePreferences({
      notifications: { documentInteractions: false },
    });

    const preferences = (await mockRequest(ENDPOINT)) as UserPreferences;

    expect(preferences.notifications.documentInteractions).toBe(false);
    expect(preferences.notifications.newDocuments).toBe(true);
  });

  it("refuse une langue hors de la liste", async () => {
    await expect(updatePreferences({ langue: "en" })).rejects.toMatchObject({
      status: 400,
      code: "VALIDATION_ERROR",
    });
  });

  it("refuse une notification non booléenne", async () => {
    await expect(
      updatePreferences({ notifications: { newDocuments: "oui" } }),
    ).rejects.toMatchObject({
      status: 400,
      code: "VALIDATION_ERROR",
    });
  });

  it("exige une session", async () => {
    resetMockAuth(null);

    await expect(mockRequest(ENDPOINT)).rejects.toMatchObject({
      status: 401,
      code: "UNAUTHORIZED",
    });
  });

  it("isole les préférences entre deux comptes", async () => {
    await updatePreferences({
      notifications: { newDocuments: false },
    });

    loginMock({
      email: MOCK_USERS[1].email,
      motDePasse: MOCK_PASSWORD,
    });
    const otherPreferences = (await mockRequest(ENDPOINT)) as UserPreferences;

    expect(otherPreferences.notifications.newDocuments).toBe(true);

    loginMock({
      email: MOCK_USERS[0].email,
      motDePasse: MOCK_PASSWORD,
    });
    const ownPreferences = (await mockRequest(ENDPOINT)) as UserPreferences;

    expect(ownPreferences.notifications.newDocuments).toBe(false);
  });
});
