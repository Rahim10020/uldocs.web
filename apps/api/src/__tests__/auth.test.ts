import request from "supertest";
import { beforeEach, describe, expect, it, vi } from "vitest";
import * as store from "./helpers/fake-auth-store.js";

vi.mock(
  "../services/auth-store.js",
  () => import("./helpers/fake-auth-store.js"),
);

const { sendPasswordResetEmail } = vi.hoisted(() => ({
  sendPasswordResetEmail: vi.fn(),
}));

vi.mock("../services/mailer.js", () => ({ sendPasswordResetEmail }));

const { app } = await import("../app.js");
const { resetRateLimits } = await import("../middleware/rate-limit.js");

const COOKIE_NAME = "uldDocs_session";
const WEB_ORIGIN = "http://localhost:3000";

const validUser = {
  nom: "Ama Mensah",
  email: "ama@example.com",
  motDePasse: "motdepasse-solide",
};

function sessionCookie(res: request.Response): string | null {
  const header = res.headers["set-cookie"] as unknown as string[] | undefined;
  const cookie = header?.find((value) => value.startsWith(`${COOKIE_NAME}=`));
  return cookie ?? null;
}

function cookieValue(res: request.Response): string {
  const cookie = sessionCookie(res);

  if (!cookie) {
    throw new Error("Aucun cookie de session dans la réponse");
  }

  return cookie.split(";")[0];
}

async function register(payload: Record<string, unknown> = validUser) {
  return request(app).post("/auth/register").send(payload);
}

async function login(
  email = validUser.email,
  motDePasse = validUser.motDePasse,
) {
  return request(app).post("/auth/login").send({ email, motDePasse });
}

beforeEach(() => {
  store.resetFakeStore();
  resetRateLimits();
  sendPasswordResetEmail.mockReset();
});

describe("POST /auth/register", () => {
  it("crée un étudiant actif, ouvre une session et ne renvoie pas le hash", async () => {
    const res = await register();

    expect(res.status).toBe(201);
    expect(res.body.ok).toBe(true);
    expect(res.body.data).toMatchObject({
      nom: "Ama Mensah",
      email: "ama@example.com",
      role: "etudiant",
      statut: "actif",
      avatarUrl: null,
      faculteId: null,
      filiereId: null,
      niveauId: null,
      emailVerifie: false,
      points: 0,
      derniereConnexion: null,
    });
    expect(res.body.data.dateInscription).toMatch(/Z$/);
    expect(res.body.data).not.toHaveProperty("motDePasseHash");

    const cookie = sessionCookie(res);
    expect(cookie).toContain("HttpOnly");
    expect(cookie).toContain("SameSite=Lax");
    expect(cookie).toContain("Path=/");
  });

  it("ne stocke que l'empreinte du jeton de session", async () => {
    const res = await register();
    const token = cookieValue(res).split("=")[1];
    const [session] = store.listSessions();

    expect(session.identifiantHash).not.toBe(token);
    expect(session.identifiantHash).toMatch(/^[0-9a-f]{64}$/);
  });

  it("normalise l'email et le nom", async () => {
    const res = await register({
      ...validUser,
      nom: "  Ama   Mensah ",
      email: "  AMA@Example.COM ",
    });

    expect(res.body.data.email).toBe("ama@example.com");
    expect(res.body.data.nom).toBe("Ama Mensah");
  });

  it("refuse un email déjà utilisé avec 409", async () => {
    await register();
    const res = await register({ ...validUser, email: "AMA@example.com" });

    expect(res.status).toBe(409);
    expect(res.body).toMatchObject({ ok: false, code: "CONFLICT" });
  });

  it.each([
    ["email invalide", { email: "pas-un-email" }],
    ["nom trop court", { nom: " A " }],
    ["mot de passe trop court", { motDePasse: "court" }],
    ["mot de passe trop long", { motDePasse: "é".repeat(40) }],
    ["mot de passe absent", { motDePasse: undefined }],
  ])("refuse un %s avec 400", async (_label, patch) => {
    const res = await register({ ...validUser, ...patch });

    expect(res.status).toBe(400);
    expect(res.body).toMatchObject({ ok: false, code: "VALIDATION_ERROR" });
    expect(store.listSessions()).toHaveLength(0);
  });

  it("accepte une filière et un niveau cohérents", async () => {
    store.seedAcademicChain(1, 10, 100);
    const res = await register({
      ...validUser,
      faculteId: 1,
      filiereId: 10,
      niveauId: 100,
    });

    expect(res.status).toBe(201);
    expect(res.body.data).toMatchObject({
      faculteId: 1,
      filiereId: 10,
      niveauId: 100,
    });
  });

  it("refuse une filière qui n'appartient pas à la faculté", async () => {
    store.seedAcademicChain(1, 10, 100);
    store.seedAcademicChain(2, 20, 200);
    const res = await register({ ...validUser, faculteId: 1, filiereId: 20 });

    expect(res.status).toBe(400);
    expect(res.body.code).toBe("VALIDATION_ERROR");
  });
});

describe("POST /auth/login", () => {
  beforeEach(async () => {
    await register();
  });

  it("ouvre une session et met à jour la dernière connexion", async () => {
    const res = await login();

    expect(res.status).toBe(200);
    expect(res.body.data.email).toBe("ama@example.com");
    expect(res.body.data.derniereConnexion).not.toBeNull();
    expect(sessionCookie(res)).toContain("HttpOnly");
  });

  it("accepte l'email sans tenir compte de la casse", async () => {
    const res = await login("AMA@EXAMPLE.COM");
    expect(res.status).toBe(200);
  });

  it("renvoie le même 401 pour un mauvais mot de passe et un email inconnu", async () => {
    const wrongPassword = await login(validUser.email, "mauvais-mot-de-passe");
    const unknownEmail = await login("inconnu@example.com");

    expect(wrongPassword.status).toBe(401);
    expect(unknownEmail.status).toBe(401);
    expect(wrongPassword.body).toEqual(unknownEmail.body);
    expect(wrongPassword.body.code).toBe("UNAUTHORIZED");
    expect(sessionCookie(wrongPassword)).toBeNull();
  });

  it("refuse un compte suspendu avec 403", async () => {
    const user = await store.findUserByEmail(validUser.email);
    store.patchUser(user?.id ?? 0, { statut: "suspendu" });

    const res = await login();

    expect(res.status).toBe(403);
    expect(res.body.code).toBe("FORBIDDEN");
  });

  it("traite un compte supprimé comme inexistant (401)", async () => {
    const user = await store.findUserByEmail(validUser.email);
    store.patchUser(user?.id ?? 0, { statut: "supprime" });

    const res = await login();

    expect(res.status).toBe(401);
  });

  it("remplace la session présentée lors de la connexion", async () => {
    const first = await login();
    const sessionsBefore = store.listSessions().length;

    const second = await request(app)
      .post("/auth/login")
      .set("Cookie", cookieValue(first))
      .send({ email: validUser.email, motDePasse: validUser.motDePasse });

    expect(second.status).toBe(200);
    expect(cookieValue(second)).not.toBe(cookieValue(first));
    expect(store.listSessions()).toHaveLength(sessionsBefore);

    const me = await request(app)
      .get("/users/me")
      .set("Cookie", cookieValue(first));
    expect(me.status).toBe(401);
  });
});

describe("GET /users/me", () => {
  it("renvoie 401 sans session", async () => {
    const res = await request(app).get("/users/me");

    expect(res.status).toBe(401);
    expect(res.body).toMatchObject({ ok: false, code: "UNAUTHORIZED" });
  });

  it("renvoie l'utilisateur de la session", async () => {
    const registered = await register();
    const res = await request(app)
      .get("/users/me")
      .set("Cookie", cookieValue(registered));

    expect(res.status).toBe(200);
    expect(res.body.data.email).toBe(validUser.email);
  });

  it("renvoie 401 pour un jeton inconnu", async () => {
    const res = await request(app)
      .get("/users/me")
      .set("Cookie", `${COOKIE_NAME}=jeton-invente`);

    expect(res.status).toBe(401);
  });

  it("supprime une session expirée et renvoie 401", async () => {
    const registered = await register();
    const [session] = store.listSessions();
    store.expireSession(session.id);

    const res = await request(app)
      .get("/users/me")
      .set("Cookie", cookieValue(registered));

    expect(res.status).toBe(401);
    expect(store.listSessions()).toHaveLength(0);
  });

  it("refuse la session d'un compte qui n'est plus actif", async () => {
    const registered = await register();
    store.patchUser(registered.body.data.id, { statut: "suspendu" });

    const res = await request(app)
      .get("/users/me")
      .set("Cookie", cookieValue(registered));

    expect(res.status).toBe(401);
  });
});

describe("POST /auth/logout", () => {
  it("supprime la session et efface le cookie", async () => {
    const registered = await register();
    const res = await request(app)
      .post("/auth/logout")
      .set("Cookie", cookieValue(registered));

    expect(res.status).toBe(204);
    expect(store.listSessions()).toHaveLength(0);
    expect(sessionCookie(res)).toMatch(/Expires=Thu, 01 Jan 1970/);
  });

  it("répond 204 même sans session", async () => {
    const res = await request(app).post("/auth/logout");
    expect(res.status).toBe(204);
  });
});

describe("POST /auth/change-password", () => {
  const newPassword = "nouveau-mot-de-passe";

  it("exige une session", async () => {
    const res = await request(app)
      .post("/auth/change-password")
      .send({ currentPassword: validUser.motDePasse, newPassword });

    expect(res.status).toBe(401);
  });

  it("refuse un mot de passe actuel incorrect avec 400", async () => {
    const registered = await register();
    const res = await request(app)
      .post("/auth/change-password")
      .set("Cookie", cookieValue(registered))
      .send({ currentPassword: "pas-le-bon-mdp", newPassword });

    expect(res.status).toBe(400);
    expect(res.body.code).toBe("VALIDATION_ERROR");
  });

  it("refuse un nouveau mot de passe identique", async () => {
    const registered = await register();
    const res = await request(app)
      .post("/auth/change-password")
      .set("Cookie", cookieValue(registered))
      .send({
        currentPassword: validUser.motDePasse,
        newPassword: validUser.motDePasse,
      });

    expect(res.status).toBe(400);
  });

  it("change le mot de passe, révoque les autres sessions et fait tourner le cookie", async () => {
    const registered = await register();
    const otherDevice = await login();

    const res = await request(app)
      .post("/auth/change-password")
      .set("Cookie", cookieValue(registered))
      .send({ currentPassword: validUser.motDePasse, newPassword });

    expect(res.status).toBe(204);
    expect(store.listSessions()).toHaveLength(1);

    const rotated = cookieValue(res);
    expect(rotated).not.toBe(cookieValue(registered));

    const withOld = await request(app)
      .get("/users/me")
      .set("Cookie", cookieValue(registered));
    const withOther = await request(app)
      .get("/users/me")
      .set("Cookie", cookieValue(otherDevice));
    const withNew = await request(app).get("/users/me").set("Cookie", rotated);

    expect(withOld.status).toBe(401);
    expect(withOther.status).toBe(401);
    expect(withNew.status).toBe(200);

    expect((await login(validUser.email, newPassword)).status).toBe(200);
    expect((await login()).status).toBe(401);
  });
});

describe("mot de passe oublié", () => {
  function sentToken(): string {
    const [, link] = sendPasswordResetEmail.mock.calls.at(-1) as [
      string,
      string,
    ];
    const url = new URL(link);

    expect(url.origin).toBe(WEB_ORIGIN);
    expect(url.pathname).toBe("/reinitialiser-mot-de-passe");

    return url.searchParams.get("token") ?? "";
  }

  it("répond 204 sans envoyer d'email pour un compte inconnu", async () => {
    const res = await request(app)
      .post("/auth/forgot-password")
      .send({ email: "inconnu@example.com" });

    expect(res.status).toBe(204);
    expect(sendPasswordResetEmail).not.toHaveBeenCalled();
  });

  it("envoie un lien avec un jeton dont seule l'empreinte est stockée", async () => {
    await register();
    const res = await request(app)
      .post("/auth/forgot-password")
      .send({ email: "AMA@example.com" });

    expect(res.status).toBe(204);
    expect(sendPasswordResetEmail).toHaveBeenCalledWith(
      validUser.email,
      expect.any(String),
    );

    const token = sentToken();
    const [stored] = store.listResetTokens();
    expect(token.length).toBeGreaterThan(40);
    expect(stored.tokenHash).not.toBe(token);
  });

  it("répond 204 même si l'envoi de l'email échoue", async () => {
    await register();
    sendPasswordResetEmail.mockRejectedValueOnce(
      new Error("Brevo indisponible"),
    );
    vi.spyOn(console, "error").mockImplementation(() => {});

    const res = await request(app)
      .post("/auth/forgot-password")
      .send({ email: validUser.email });

    expect(res.status).toBe(204);
  });

  it("n'envoie rien pour un compte suspendu", async () => {
    const registered = await register();
    store.patchUser(registered.body.data.id, { statut: "suspendu" });

    await request(app)
      .post("/auth/forgot-password")
      .send({ email: validUser.email });

    expect(sendPasswordResetEmail).not.toHaveBeenCalled();
  });

  it("réinitialise le mot de passe, supprime les sessions et invalide le jeton", async () => {
    const registered = await register();
    await request(app)
      .post("/auth/forgot-password")
      .send({ email: validUser.email });
    const token = sentToken();

    const res = await request(app)
      .post("/auth/reset-password")
      .send({ token, motDePasse: "mot-de-passe-neuf" });

    expect(res.status).toBe(204);
    expect(sessionCookie(res)).toBeNull();
    expect(store.listSessions()).toHaveLength(0);

    const me = await request(app)
      .get("/users/me")
      .set("Cookie", cookieValue(registered));
    expect(me.status).toBe(401);

    expect((await login(validUser.email, "mot-de-passe-neuf")).status).toBe(
      200,
    );

    const reuse = await request(app)
      .post("/auth/reset-password")
      .send({ token, motDePasse: "encore-un-autre" });
    expect(reuse.status).toBe(400);
    expect(reuse.body.code).toBe("VALIDATION_ERROR");
  });

  it("annule l'ancien jeton quand un nouveau est demandé", async () => {
    await register();
    await request(app)
      .post("/auth/forgot-password")
      .send({ email: validUser.email });
    const firstToken = sentToken();
    await request(app)
      .post("/auth/forgot-password")
      .send({ email: validUser.email });

    const res = await request(app)
      .post("/auth/reset-password")
      .send({ token: firstToken, motDePasse: "mot-de-passe-neuf" });

    expect(res.status).toBe(400);
  });

  it("refuse un jeton expiré ou inconnu", async () => {
    await register();
    await request(app)
      .post("/auth/forgot-password")
      .send({ email: validUser.email });
    const token = sentToken();
    store.expireResetTokens();

    const expired = await request(app)
      .post("/auth/reset-password")
      .send({ token, motDePasse: "mot-de-passe-neuf" });
    const unknown = await request(app)
      .post("/auth/reset-password")
      .send({ token: "inconnu", motDePasse: "mot-de-passe-neuf" });

    expect(expired.status).toBe(400);
    expect(unknown.status).toBe(400);
  });

  it("valide le nouveau mot de passe", async () => {
    const res = await request(app)
      .post("/auth/reset-password")
      .send({ token: "x".repeat(43), motDePasse: "court" });

    expect(res.status).toBe(400);
  });
});

describe("limitation de débit", () => {
  it("bloque la 11e tentative de connexion sur le même compte", async () => {
    await register();

    for (let attempt = 0; attempt < 10; attempt += 1) {
      await login(validUser.email, "mauvais-mot-de-passe");
    }

    const blocked = await login();
    expect(blocked.status).toBe(429);
    expect(blocked.body.code).toBe("RATE_LIMITED");
    expect(Number(blocked.headers["retry-after"])).toBeGreaterThan(0);

    const otherAccount = await login("autre@example.com");
    expect(otherAccount.status).toBe(401);
  });
});

describe("protections transverses", () => {
  it("refuse une requête qui modifie l'état depuis une autre origine", async () => {
    const res = await request(app)
      .post("/auth/register")
      .set("Origin", "https://site-malveillant.example")
      .send(validUser);

    expect(res.status).toBe(403);
    expect(res.body.code).toBe("FORBIDDEN");
    expect(store.listSessions()).toHaveLength(0);
  });

  it("accepte l'origine du frontend et autorise les cookies CORS", async () => {
    const res = await request(app)
      .post("/auth/register")
      .set("Origin", WEB_ORIGIN)
      .send(validUser);

    expect(res.status).toBe(201);
    expect(res.headers["access-control-allow-origin"]).toBe(WEB_ORIGIN);
    expect(res.headers["access-control-allow-credentials"]).toBe("true");
  });

  it("répond 400 à un JSON invalide", async () => {
    const res = await request(app)
      .post("/auth/login")
      .set("Content-Type", "application/json")
      .send("{pas du json");

    expect(res.status).toBe(400);
    expect(res.body).toMatchObject({ ok: false, code: "VALIDATION_ERROR" });
  });

  it("répond 404 à une route inconnue", async () => {
    const res = await request(app).get("/route-inexistante");

    expect(res.status).toBe(404);
    expect(res.body).toMatchObject({ ok: false, code: "NOT_FOUND" });
  });
});
