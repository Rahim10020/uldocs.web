import { mkdtemp, readdir, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { afterAll, beforeAll, describe, expect, it, vi } from "vitest";

let dir: string;
let storage: typeof import("../services/storage.js");

beforeAll(async () => {
  dir = await mkdtemp(path.join(tmpdir(), "uldocs-storage-"));
  vi.stubEnv("STORAGE_DIR", dir);
  vi.stubEnv("R2_ACCOUNT_ID", "");
  vi.resetModules();
  storage = await import("../services/storage.js");
});

afterAll(async () => {
  vi.unstubAllEnvs();
  await rm(dir, { recursive: true, force: true });
});

describe("stockage local (hors production, sans R2)", () => {
  it("écrit, relit et supprime un objet", async () => {
    const key = "avatars/abc_DEF-123.webp";

    await storage.putObject(key, Buffer.from("image"), "image/webp");
    expect(await readdir(path.join(dir, "avatars"))).toEqual([
      "abc_DEF-123.webp",
    ]);

    const object = await storage.getObject(key);
    expect(object?.body.toString()).toBe("image");
    expect(object?.contentType).toBe("image/webp");

    await storage.deleteObject(key);
    expect(await storage.getObject(key)).toBeNull();
  });

  it("ignore la suppression d'un objet absent", async () => {
    await expect(
      storage.deleteObject("avatars/inexistant.webp"),
    ).resolves.toBeUndefined();
  });

  it.each([
    "../.env",
    "avatars/../../secret.webp",
    "/etc/passwd",
    "avatars/a b.webp",
  ])("refuse la clé %s", async (key) => {
    await expect(storage.getObject(key)).rejects.toThrow(
      "Clé de stockage invalide",
    );
  });
});
