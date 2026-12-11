import { randomUUID } from "node:crypto";
import type { AvatarUploadResponse, Utilisateur } from "shared";
import { beforeEach, describe, expect, it } from "vitest";
import { AVATAR_MAX_SIZE_BYTES } from "@/lib/avatar";
import { mockRequest } from "@/lib/mocks/handlers";
import { MOCK_PASSWORD, MOCK_USERS, resetMockAuth } from "@/lib/mocks/users";

describe("mocks d’authentification", () => {
  beforeEach(() => {
    resetMockAuth();
  });

  it("expose Akouvi comme session par défaut", async () => {
    const user = (await mockRequest("/users/me")) as Utilisateur;

    expect(user.nom).toBe("Akouvi Mensah");
    expect(user.role).toBe("etudiant");
  });

  it("refuse la session après déconnexion", async () => {
    await mockRequest("/auth/logout", { method: "POST" });

    await expect(mockRequest("/users/me")).rejects.toMatchObject({
      status: 401,
      code: "UNAUTHORIZED",
    });
  });

  it("refuse des identifiants incorrects", async () => {
    await expect(
      mockRequest("/auth/login", {
        method: "POST",
        body: JSON.stringify({
          email: "akouvi.mensah@etu.univ-lome.tg",
          motDePasse: "mauvais-mot-de-passe",
        }),
      }),
    ).rejects.toMatchObject({ status: 401, code: "INVALID_CREDENTIALS" });
  });

  it("connecte un utilisateur existant", async () => {
    const user = (await mockRequest("/auth/login", {
      method: "POST",
      body: JSON.stringify({
        email: "akouvi.mensah@etu.univ-lome.tg",
        motDePasse: MOCK_PASSWORD,
      }),
    })) as Utilisateur;

    expect(user.id).toBe(1);
    expect((await mockRequest("/users/me")) as Utilisateur).toMatchObject({
      id: 1,
      nom: "Akouvi Mensah",
    });
  });

  it("refuse un email déjà inscrit", async () => {
    await expect(
      mockRequest("/auth/register", {
        method: "POST",
        body: JSON.stringify({
          nom: "Akouvi Bis",
          email: "akouvi.mensah@etu.univ-lome.tg",
          motDePasse: MOCK_PASSWORD,
        }),
      }),
    ).rejects.toMatchObject({ status: 409, code: "EMAIL_ALREADY_USED" });
  });

  it("crée un compte, complète le profil puis permet de se reconnecter", async () => {
    const email = `test.${randomUUID()}@etu.univ-lome.tg`;
    const registered = (await mockRequest("/auth/register", {
      method: "POST",
      body: JSON.stringify({
        nom: "Test Étudiant",
        email,
        motDePasse: MOCK_PASSWORD,
      }),
    })) as Utilisateur;

    expect(registered.email).toBe(email);
    expect(registered.role).toBe("etudiant");
    expect(registered.faculteId).toBeNull();

    const updated = (await mockRequest("/users/me", {
      method: "PATCH",
      body: JSON.stringify({
        faculteId: 1,
        filiereId: 2,
        niveauId: 3,
      }),
    })) as Utilisateur;

    expect(updated).toMatchObject({
      id: registered.id,
      faculteId: 1,
      filiereId: 2,
      niveauId: 3,
    });

    await mockRequest("/auth/logout", { method: "POST" });

    const loggedIn = (await mockRequest("/auth/login", {
      method: "POST",
      body: JSON.stringify({ email, motDePasse: MOCK_PASSWORD }),
    })) as Utilisateur;

    expect(loggedIn.id).toBe(registered.id);
  });

  it("met à jour le nom du profil", async () => {
    const original = (await mockRequest("/users/me")) as Utilisateur;

    const updated = (await mockRequest("/users/me", {
      method: "PATCH",
      body: JSON.stringify({ nom: "  Akouvi D. Mensah  " }),
    })) as Utilisateur;

    expect(updated.nom).toBe("Akouvi D. Mensah");
    expect((await mockRequest("/users/me")) as Utilisateur).toMatchObject({
      nom: "Akouvi D. Mensah",
    });

    await mockRequest("/users/me", {
      method: "PATCH",
      body: JSON.stringify({ nom: original.nom }),
    });
  });

  it("envoie une photo de profil et l'expose dans la session", async () => {
    const file = new File([new Uint8Array([137, 80, 78, 71])], "photo.png", {
      type: "image/png",
    });
    const formData = new FormData();
    formData.append("avatar", file);

    const response = (await mockRequest("/users/me/avatar", {
      method: "POST",
      body: formData,
    })) as AvatarUploadResponse;

    expect(response.avatarUrl).toMatch(/^data:image\/png;base64,/);
    expect((await mockRequest("/users/me")) as Utilisateur).toMatchObject({
      avatarUrl: response.avatarUrl,
    });

    const user = MOCK_USERS.find((item) => item.id === 1);

    if (user) {
      user.avatarUrl = null;
    }
  });

  it("refuse une photo au mauvais format ou trop lourde", async () => {
    const textForm = new FormData();
    textForm.append(
      "avatar",
      new File(["texte"], "note.txt", {
        type: "text/plain",
      }),
    );

    await expect(
      mockRequest("/users/me/avatar", { method: "POST", body: textForm }),
    ).rejects.toMatchObject({ status: 400, code: "VALIDATION_ERROR" });

    const bigForm = new FormData();
    bigForm.append(
      "avatar",
      new File([new Uint8Array(AVATAR_MAX_SIZE_BYTES + 1)], "grande.png", {
        type: "image/png",
      }),
    );

    await expect(
      mockRequest("/users/me/avatar", { method: "POST", body: bigForm }),
    ).rejects.toMatchObject({ status: 400, code: "VALIDATION_ERROR" });
  });

  it("refuse un nom de profil trop court", async () => {
    await expect(
      mockRequest("/users/me", {
        method: "PATCH",
        body: JSON.stringify({ nom: " A " }),
      }),
    ).rejects.toMatchObject({ status: 400, code: "VALIDATION_ERROR" });
  });

  it("protège la mise à jour du profil sans session", async () => {
    resetMockAuth(null);

    await expect(
      mockRequest("/users/me", {
        method: "PATCH",
        body: JSON.stringify({ faculteId: 1 }),
      }),
    ).rejects.toMatchObject({ status: 401 });
  });
});
