import request from "supertest";
import { beforeEach, describe, expect, it, vi } from "vitest";
import * as users from "./helpers/fake-auth-store.js";

const store = vi.hoisted(() => ({
  listNotifications: vi.fn(),
  countUnread: vi.fn(),
  markRead: vi.fn(),
  markAllRead: vi.fn(),
}));

vi.mock(
  "../services/auth-store.js",
  () => import("./helpers/fake-auth-store.js"),
);
vi.mock("../services/mailer.js", () => ({ sendPasswordResetEmail: vi.fn() }));
vi.mock("../services/notifications-store.js", () => store);

const { app } = await import("../app.js");
const { resetRateLimits } = await import("../middleware/rate-limit.js");

const ORIGIN = "http://localhost:3000";

async function account(email = "etudiant@example.com") {
  const res = await request(app).post("/auth/register").send({
    nom: "Kossi Agbeko",
    email,
    motDePasse: "motdepasse-solide",
  });
  const header = res.headers["set-cookie"] as unknown as string[];
  return { cookie: header[0].split(";")[0], id: res.body.data.id as number };
}

beforeEach(() => {
  users.resetFakeStore();
  resetRateLimits();

  for (const fn of Object.values(store)) {
    fn.mockReset();
  }

  store.listNotifications.mockResolvedValue({ items: [], total: 0 });
  store.countUnread.mockResolvedValue(0);
  store.markRead.mockResolvedValue(true);
  store.markAllRead.mockResolvedValue(undefined);
});

describe("/notifications", () => {
  it("exige une session", async () => {
    expect((await request(app).get("/notifications")).status).toBe(401);
    expect((await request(app).get("/notifications/unread-count")).status).toBe(
      401,
    );
    expect(
      (await request(app).post("/notifications/read-all").set("Origin", ORIGIN))
        .status,
    ).toBe(401);
  });

  it("liste les notifications du compte connecté, 20 par page par défaut", async () => {
    const me = await account();
    const item = {
      id: 3,
      type: "document_retire",
      titre: "Ton document « Annale » a été retiré",
      message: "Contenu hors sujet pour cette UE.",
      lien: "/documents/7",
      lue: false,
      dateCreation: "2026-12-15T10:00:00.000Z",
    };
    store.listNotifications.mockResolvedValue({ items: [item], total: 1 });

    const res = await request(app)
      .get("/notifications")
      .set("Cookie", me.cookie);

    expect(res.status).toBe(200);
    expect(res.body).toEqual({
      ok: true,
      data: [item],
      total: 1,
      page: 1,
      pageSize: 20,
    });
    expect(store.listNotifications).toHaveBeenCalledWith(me.id, 1, 20);
  });

  it("plafonne pageSize à 50 et refuse une page invalide", async () => {
    const me = await account();

    await request(app)
      .get("/notifications?page=3&pageSize=999")
      .set("Cookie", me.cookie);
    expect(store.listNotifications).toHaveBeenCalledWith(me.id, 3, 50);

    const res = await request(app)
      .get("/notifications?page=abc")
      .set("Cookie", me.cookie);
    expect(res.status).toBe(400);
  });

  it("renvoie le nombre de notifications non lues", async () => {
    const me = await account();
    store.countUnread.mockResolvedValue(4);

    const res = await request(app)
      .get("/notifications/unread-count")
      .set("Cookie", me.cookie);

    expect(res.body).toEqual({ ok: true, data: { count: 4 } });
    expect(store.countUnread).toHaveBeenCalledWith(me.id);
  });

  it("marque une notification comme lue, seulement pour son propriétaire", async () => {
    const me = await account();

    const ok = await request(app)
      .post("/notifications/3/read")
      .set("Cookie", me.cookie)
      .set("Origin", ORIGIN);
    expect(ok.status).toBe(204);
    expect(store.markRead).toHaveBeenCalledWith(3, me.id);

    store.markRead.mockResolvedValue(false);
    const other = await request(app)
      .post("/notifications/4/read")
      .set("Cookie", me.cookie)
      .set("Origin", ORIGIN);
    expect(other.status).toBe(404);

    const invalid = await request(app)
      .post("/notifications/abc/read")
      .set("Cookie", me.cookie)
      .set("Origin", ORIGIN);
    expect(invalid.status).toBe(404);
  });

  it("marque toutes les notifications comme lues", async () => {
    const me = await account();

    const res = await request(app)
      .post("/notifications/read-all")
      .set("Cookie", me.cookie)
      .set("Origin", ORIGIN);

    expect(res.status).toBe(204);
    expect(store.markAllRead).toHaveBeenCalledWith(me.id);
  });
});
