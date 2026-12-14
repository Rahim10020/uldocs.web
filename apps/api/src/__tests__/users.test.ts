import request from "supertest";
import { beforeEach, describe, expect, it, vi } from "vitest";
import * as store from "./helpers/fake-auth-store.js";

vi.mock(
  "../services/auth-store.js",
  () => import("./helpers/fake-auth-store.js"),
);
vi.mock("../services/mailer.js", () => ({ sendPasswordResetEmail: vi.fn() }));

const { app } = await import("../app.js");
const { resetRateLimits } = await import("../middleware/rate-limit.js");

async function registeredCookie(): Promise<string> {
  const res = await request(app).post("/auth/register").send({
    nom: "Kossi Agbeko",
    email: "kossi@example.com",
    motDePasse: "motdepasse-solide",
  });
  const header = res.headers["set-cookie"] as unknown as string[];
  return header[0].split(";")[0];
}

function patchMe(cookie: string | null, body: Record<string, unknown>) {
  const req = request(app).patch("/users/me");
  return (cookie ? req.set("Cookie", cookie) : req).send(body);
}

beforeEach(() => {
  store.resetFakeStore();
  resetRateLimits();
  store.seedAcademicChain(1, 10, 100);
  store.seedAcademicChain(2, 20, 200);
});

describe("PATCH /users/me", () => {
  it("exige une session", async () => {
    const res = await patchMe(null, { nom: "Nouveau Nom" });

    expect(res.status).toBe(401);
  });

  it("enregistre la faculté, la filière et le niveau (onboarding)", async () => {
    const cookie = await registeredCookie();
    const res = await patchMe(cookie, {
      faculteId: 1,
      filiereId: 10,
      niveauId: 100,
    });

    expect(res.status).toBe(200);
    expect(res.body.data).toMatchObject({
      nom: "Kossi Agbeko",
      faculteId: 1,
      filiereId: 10,
      niveauId: 100,
    });

    const me = await request(app).get("/users/me").set("Cookie", cookie);
    expect(me.body.data.niveauId).toBe(100);
  });

  it("modifie le nom en normalisant les espaces sans toucher au reste", async () => {
    const cookie = await registeredCookie();
    await patchMe(cookie, { faculteId: 1, filiereId: 10 });

    const res = await patchMe(cookie, { nom: "  Kossi   A. " });

    expect(res.body.data).toMatchObject({
      nom: "Kossi A.",
      faculteId: 1,
      filiereId: 10,
    });
  });

  it("efface une valeur avec null", async () => {
    const cookie = await registeredCookie();
    await patchMe(cookie, { faculteId: 1, filiereId: 10, niveauId: 100 });

    const res = await patchMe(cookie, { niveauId: null });

    expect(res.status).toBe(200);
    expect(res.body.data).toMatchObject({ filiereId: 10, niveauId: null });
  });

  it("refuse une chaîne académique incohérente", async () => {
    const cookie = await registeredCookie();
    const res = await patchMe(cookie, { faculteId: 1, filiereId: 20 });

    expect(res.status).toBe(400);
    expect(res.body.code).toBe("VALIDATION_ERROR");
  });

  it("vérifie la cohérence avec les valeurs déjà enregistrées", async () => {
    const cookie = await registeredCookie();
    await patchMe(cookie, { faculteId: 1, filiereId: 10 });

    const res = await patchMe(cookie, { niveauId: 200 });

    expect(res.status).toBe(400);
  });

  it.each([
    ["un nom trop court", { nom: "K" }],
    ["un identifiant non entier", { faculteId: "1" }],
    ["un identifiant négatif", { filiereId: -3 }],
  ])("refuse %s", async (_label, body) => {
    const cookie = await registeredCookie();
    const res = await patchMe(cookie, body);

    expect(res.status).toBe(400);
  });

  it("ignore l'email : il n'est pas modifiable ici", async () => {
    const cookie = await registeredCookie();
    const res = await patchMe(cookie, { email: "autre@example.com" });

    expect(res.status).toBe(200);
    expect(res.body.data.email).toBe("kossi@example.com");
  });
});
