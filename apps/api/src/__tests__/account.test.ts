import sharp from "sharp";
import request from "supertest";
import { beforeEach, describe, expect, it, vi } from "vitest";
import * as store from "./helpers/fake-auth-store.js";

const objects = vi.hoisted(() => new Map<string, Buffer>());

vi.mock(
  "../services/auth-store.js",
  () => import("./helpers/fake-auth-store.js"),
);
vi.mock("../services/mailer.js", () => ({ sendPasswordResetEmail: vi.fn() }));
vi.mock("../services/storage.js", () => ({
  putObject: vi.fn(async (key: string, body: Buffer) => {
    objects.set(key, body);
  }),
  getObject: vi.fn(async (key: string) => {
    const body = objects.get(key);
    return body ? { body, contentType: "image/webp" } : null;
  }),
  deleteObjectQuietly: vi.fn(async (key: string) => {
    objects.delete(key);
  }),
}));

const { app } = await import("../app.js");
const { resetRateLimits } = await import("../middleware/rate-limit.js");

type Account = { cookie: string; id: number };

async function register(email = "kossi@example.com"): Promise<Account> {
  const res = await request(app).post("/auth/register").send({
    nom: "Kossi Agbeko",
    email,
    motDePasse: "motdepasse-solide",
  });
  const header = res.headers["set-cookie"] as unknown as string[];
  return { cookie: header[0].split(";")[0], id: res.body.data.id };
}

function image(format: "png" | "jpeg", width = 600, height = 400) {
  const base = sharp({
    create: { width, height, channels: 3, background: "#3366cc" },
  });
  return format === "png"
    ? base.png().toBuffer()
    : base
        .jpeg()
        .withExif({ IFD0: { Copyright: "Position secrète" } })
        .toBuffer();
}

function sendAvatar(
  cookie: string | null,
  file: Buffer,
  filename = "photo.png",
  field = "avatar",
) {
  const req = request(app).post("/users/me/avatar");
  return (cookie ? req.set("Cookie", cookie) : req).attach(field, file, {
    filename,
    contentType: "image/png",
  });
}

beforeEach(() => {
  store.resetFakeStore();
  resetRateLimits();
  objects.clear();
});

describe("préférences", () => {
  it("exigent une session", async () => {
    expect((await request(app).get("/users/me/preferences")).status).toBe(401);
    expect(
      (await request(app).patch("/users/me/preferences").send({})).status,
    ).toBe(401);
  });

  it("renvoient les valeurs par défaut sans rien écrire", async () => {
    const { cookie, id } = await register();
    const res = await request(app)
      .get("/users/me/preferences")
      .set("Cookie", cookie);

    expect(res.status).toBe(200);
    expect(res.body).toEqual({
      ok: true,
      data: {
        langue: "fr",
        notifications: { newDocuments: true, documentInteractions: true },
      },
    });
    expect(store.hasPreferences(id)).toBe(false);
  });

  it("fusionnent les notifications fournies avec les valeurs actuelles", async () => {
    const { cookie } = await register();

    await request(app)
      .patch("/users/me/preferences")
      .set("Cookie", cookie)
      .send({ notifications: { newDocuments: false } });
    const res = await request(app)
      .patch("/users/me/preferences")
      .set("Cookie", cookie)
      .send({ notifications: { documentInteractions: false } });

    expect(res.status).toBe(200);
    expect(res.body.data).toEqual({
      langue: "fr",
      notifications: { newDocuments: false, documentInteractions: false },
    });

    const read = await request(app)
      .get("/users/me/preferences")
      .set("Cookie", cookie);
    expect(read.body.data.notifications.newDocuments).toBe(false);
  });

  it.each([
    [{ langue: "en" }],
    [{ notifications: { newDocuments: "non" } }],
    [{ notifications: "aucune" }],
  ])("refusent %j (400)", async (payload) => {
    const { cookie } = await register();
    const res = await request(app)
      .patch("/users/me/preferences")
      .set("Cookie", cookie)
      .send(payload);

    expect(res.status).toBe(400);
    expect(res.body.code).toBe("VALIDATION_ERROR");
  });
});

describe("POST /users/me/avatar", () => {
  it("exige une session", async () => {
    const res = await sendAvatar(null, await image("png"));

    expect(res.status).toBe(401);
  });

  it("recadre, réencode en WebP et renvoie l'URL servie par l'API", async () => {
    const { cookie } = await register();
    const res = await sendAvatar(cookie, await image("png"));

    expect(res.status).toBe(200);
    expect(res.body.data.avatarUrl).toMatch(
      /^http:\/\/localhost:4000\/avatars\/[A-Za-z0-9_-]{43}\.webp$/,
    );

    const [stored] = [...objects.values()];
    const meta = await sharp(stored).metadata();
    expect(meta).toMatchObject({ format: "webp", width: 256, height: 256 });

    const me = await request(app).get("/users/me").set("Cookie", cookie);
    expect(me.body.data.avatarUrl).toBe(res.body.data.avatarUrl);

    const path = new URL(res.body.data.avatarUrl).pathname;
    const served = await request(app).get(path);
    expect(served.status).toBe(200);
    expect(served.headers["content-type"]).toBe("image/webp");
    expect(served.headers["cache-control"]).toContain("immutable");
    expect(served.headers["cross-origin-resource-policy"]).toBe("cross-origin");
  });

  it("retire les métadonnées EXIF d'un JPEG", async () => {
    const { cookie } = await register();
    const jpeg = await image("jpeg");
    expect((await sharp(jpeg).metadata()).exif).toBeDefined();

    const res = await sendAvatar(cookie, jpeg, "photo.jpg");

    expect(res.status).toBe(200);
    const [stored] = [...objects.values()];
    expect((await sharp(stored).metadata()).exif).toBeUndefined();
  });

  it("efface l'ancienne photo après un nouvel envoi", async () => {
    const { cookie } = await register();

    await sendAvatar(cookie, await image("png"));
    const [first] = [...objects.keys()];
    await sendAvatar(cookie, await image("png", 300, 300));

    expect(objects.size).toBe(1);
    expect(objects.has(first)).toBe(false);
  });

  it("vérifie le format sur le contenu, pas sur le nom", async () => {
    const { cookie } = await register();
    const gif = await sharp({
      create: { width: 10, height: 10, channels: 3, background: "#000" },
    })
      .gif()
      .toBuffer();

    const res = await sendAvatar(cookie, gif, "photo.png");

    expect(res.status).toBe(400);
    expect(res.body.error).toBe("La photo doit être au format JPG ou PNG.");
    expect(objects.size).toBe(0);
  });

  it("refuse un PNG tronqué", async () => {
    const { cookie } = await register();
    const png = await image("png");

    const res = await sendAvatar(cookie, png.subarray(0, 40));

    expect(res.status).toBe(400);
  });

  it("refuse un fichier de plus de 2 Mo", async () => {
    const { cookie } = await register();
    const big = Buffer.concat([
      await image("png"),
      Buffer.alloc(2 * 1024 * 1024),
    ]);

    const res = await sendAvatar(cookie, big);

    expect(res.status).toBe(400);
    expect(res.body.error).toBe("La photo ne doit pas dépasser 2 Mo.");
  });

  it("refuse un envoi sans fichier ou dans un autre champ", async () => {
    const { cookie } = await register();

    const empty = await request(app)
      .post("/users/me/avatar")
      .set("Cookie", cookie)
      .field("nom", "x");
    const wrongField = await sendAvatar(
      cookie,
      await image("png"),
      "photo.png",
      "photo",
    );

    expect(empty.status).toBe(400);
    expect(wrongField.status).toBe(400);
  });

  it("limite à 20 envois par heure et par compte", async () => {
    const { cookie } = await register();
    const png = await image("png", 32, 32);

    for (let i = 0; i < 20; i += 1) {
      expect((await sendAvatar(cookie, png)).status).toBe(200);
    }

    const res = await sendAvatar(cookie, png);
    expect(res.status).toBe(429);
    expect(res.body.code).toBe("RATE_LIMITED");
  });
});

describe("GET /avatars/:fichier", () => {
  it("renvoie 404 pour une clé inconnue ou mal formée", async () => {
    const unknown = await request(app).get(`/avatars/${"a".repeat(43)}.webp`);
    const invalid = await request(app).get("/avatars/..%2F.env");

    expect(unknown.status).toBe(404);
    expect(invalid.status).toBe(404);
  });
});

describe("DELETE /users/me", () => {
  it("exige une session", async () => {
    expect((await request(app).delete("/users/me")).status).toBe(401);
  });

  it("anonymise le compte, ferme les sessions et supprime ses documents", async () => {
    const { cookie, id } = await register();
    await sendAvatar(cookie, await image("png"));
    const docA = store.seedDocument(id);
    const docB = store.seedDocument(id);
    const other = store.seedDocument(9999);

    const res = await request(app).delete("/users/me").set("Cookie", cookie);

    expect(res.status).toBe(204);
    expect(String(res.headers["set-cookie"])).toMatch(/uldDocs_session=;/);

    const user = store.getUser(id);
    expect(user).toMatchObject({
      statut: "supprime",
      nom: "Compte supprimé",
      email: `supprime-${id}@uldocs.invalid`,
      avatarUrl: null,
      faculteId: null,
    });
    expect(store.listSessions()).toHaveLength(0);
    expect(objects.size).toBe(0);

    const documents = store.listDocuments();
    expect(
      documents.filter((doc) => doc.dateSuppression !== null).map((d) => d.id),
    ).toEqual([docA, docB]);
    expect(
      documents.find((doc) => doc.id === other)?.dateSuppression,
    ).toBeNull();
    expect(store.listAudits()).toEqual([
      expect.objectContaining({ action: "document_supprime", cibleId: docA }),
      expect.objectContaining({ action: "document_supprime", cibleId: docB }),
    ]);

    const me = await request(app).get("/users/me").set("Cookie", cookie);
    expect(me.status).toBe(401);
  });

  it("libère l'adresse email et empêche la reconnexion", async () => {
    const { cookie } = await register();
    await request(app).delete("/users/me").set("Cookie", cookie);

    const login = await request(app).post("/auth/login").send({
      email: "kossi@example.com",
      motDePasse: "motdepasse-solide",
    });
    expect(login.status).toBe(401);

    const again = await request(app).post("/auth/register").send({
      nom: "Kossi Agbeko",
      email: "kossi@example.com",
      motDePasse: "motdepasse-solide",
    });
    expect(again.status).toBe(201);
  });

  it("refuse la suppression du dernier administrateur actif (409)", async () => {
    const { cookie, id } = await register();
    store.patchUser(id, { role: "admin" });

    const res = await request(app).delete("/users/me").set("Cookie", cookie);

    expect(res.status).toBe(409);
    expect(res.body.code).toBe("CONFLICT");
    expect(store.getUser(id)?.statut).toBe("actif");
    expect(store.listSessions()).toHaveLength(1);
  });

  it("autorise un administrateur s'il en reste un autre actif", async () => {
    const admin = await register();
    const other = await register("ama@example.com");
    store.patchUser(admin.id, { role: "admin" });
    store.patchUser(other.id, { role: "admin" });

    const res = await request(app)
      .delete("/users/me")
      .set("Cookie", admin.cookie);

    expect(res.status).toBe(204);
  });

  it("ne compte pas un administrateur suspendu comme relais", async () => {
    const admin = await register();
    const other = await register("ama@example.com");
    store.patchUser(admin.id, { role: "admin" });
    store.patchUser(other.id, { role: "admin", statut: "suspendu" });

    const res = await request(app)
      .delete("/users/me")
      .set("Cookie", admin.cookie);

    expect(res.status).toBe(409);
  });
});
