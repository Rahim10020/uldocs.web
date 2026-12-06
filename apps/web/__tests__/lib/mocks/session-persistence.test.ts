import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const STORAGE_KEY = "uldocs-mock-session-user";

function createMemoryStorage(): Storage {
  const items = new Map<string, string>();

  return {
    get length() {
      return items.size;
    },
    clear: () => items.clear(),
    getItem: (key) => items.get(key) ?? null,
    key: (index) => [...items.keys()][index] ?? null,
    removeItem: (key) => {
      items.delete(key);
    },
    setItem: (key, value) => {
      items.set(key, value);
    },
  };
}

async function importUsers() {
  return import("@/lib/mocks/users");
}

describe("persistance de la session mock", () => {
  let storage: Storage;

  beforeEach(() => {
    storage = createMemoryStorage();
    vi.stubGlobal("window", { localStorage: storage });
    vi.resetModules();
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    vi.resetModules();
  });

  it("restaure la session admin après un rechargement", async () => {
    const users = await importUsers();
    users.loginMock({
      email: "admin@uldocs.tg",
      motDePasse: users.MOCK_PASSWORD,
    });

    vi.resetModules();
    const reloaded = await importUsers();

    expect(reloaded.getMockSessionUser()).toMatchObject({
      id: 8,
      role: "admin",
    });
  });

  it("conserve la déconnexion après un rechargement", async () => {
    const users = await importUsers();
    users.logoutMock();

    vi.resetModules();
    const reloaded = await importUsers();

    expect(reloaded.getMockSessionUser()).toBeNull();
  });

  it("revient à la session par défaut si l'identifiant stocké est invalide", async () => {
    storage.setItem(STORAGE_KEY, "999");

    const users = await importUsers();

    expect(users.getMockSessionUser()).toMatchObject({ id: 1 });
    expect(storage.getItem(STORAGE_KEY)).toBeNull();
  });

  it("ne restaure pas une session après resetMockAuth", async () => {
    const users = await importUsers();
    users.loginMock({
      email: "admin@uldocs.tg",
      motDePasse: users.MOCK_PASSWORD,
    });
    users.resetMockAuth();

    vi.resetModules();
    const reloaded = await importUsers();

    expect(reloaded.getMockSessionUser()).toMatchObject({ id: 1 });
  });
});
