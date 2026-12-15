import request from "supertest";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { base32Decode, hotp, totpStep } from "../utils/totp.js";
import * as store from "./helpers/fake-auth-store.js";
import * as twoFactorStore from "./helpers/fake-two-factor-store.js";

vi.mock(
  "../services/auth-store.js",
  () => import("./helpers/fake-auth-store.js"),
);

vi.mock("../services/mailer.js", () => ({ sendPasswordResetEmail: vi.fn() }));

const { app } = await import("../app.js");
const { resetRateLimits } = await import("../middleware/rate-limit.js");

const PASSWORD = "motdepasse-solide";
const ADMIN = { nom: "Admin UL", email: "admin@example.com" };
const START = new Date("2026-12-15T10:00:00Z");

/** Avance l'horloge d'une période TOTP : chaque code n'est valable qu'une fois. */
function nextPeriod(): void {
  vi.setSystemTime(new Date(Date.now() + 30_000));
}

function codeFor(manualKey: string, at = new Date()): string {
  return hotp(base32Decode(manualKey), totpStep(at));
}

async function newAgent(
  user: { nom: string; email: string },
  role: "admin" | "moderateur" | "etudiant",
) {
  const agent = request.agent(app);
  const res = await agent
    .post("/auth/register")
    .send({ ...user, motDePasse: PASSWORD });
  store.patchUser(res.body.data.id, { role });
  return { agent, id: res.body.data.id as number };
}

/** Active la 2FA du compte et renvoie la clé et les codes de secours. */
async function enable(agent: ReturnType<typeof request.agent>) {
  const setup = await agent.post("/auth/2fa/setup");
  const verify = await agent.post("/auth/2fa/verify").send({
    setupId: setup.body.data.setupId,
    code: codeFor(setup.body.data.manualKey),
  });
  expect(verify.status).toBe(200);
  nextPeriod();
  return {
    manualKey: setup.body.data.manualKey as string,
    recoveryCodes: verify.body.data.recoveryCodes as string[],
  };
}

function cookieNamed(res: request.Response, name: string): string | undefined {
  const header = res.headers["set-cookie"] as unknown as string[] | undefined;
  return header?.find((value) => value.startsWith(`${name}=`));
}

beforeEach(() => {
  vi.useFakeTimers({ toFake: ["Date"] });
  vi.setSystemTime(START);
  store.resetFakeStore();
  resetRateLimits();
});

afterEach(() => {
  vi.useRealTimers();
});

describe("2FA : réservée aux administrateurs", () => {
  it.each(["etudiant", "moderateur"] as const)(
    "refuse les endpoints de configuration à un %s",
    async (role) => {
      const { agent } = await newAgent(ADMIN, role);

      expect((await agent.get("/auth/2fa/status")).status).toBe(403);
      expect((await agent.post("/auth/2fa/setup")).status).toBe(403);
      expect((await agent.delete("/auth/2fa/setup")).status).toBe(403);
      expect(
        (
          await agent
            .post("/auth/2fa/verify")
            .send({ setupId: "x", code: "123456" })
        ).status,
      ).toBe(403);
      expect(
        (
          await agent
            .post("/auth/2fa/disable")
            .send({ motDePasse: PASSWORD, code: "123456" })
        ).status,
      ).toBe(403);
    },
  );

  it("exige une session", async () => {
    expect((await request(app).get("/auth/2fa/status")).status).toBe(401);
    expect((await request(app).post("/auth/2fa/setup")).status).toBe(401);
  });
});

describe("activation", () => {
  it("renvoie une clé, un QR en data URL, puis cinq codes de secours", async () => {
    const { agent, id } = await newAgent(ADMIN, "admin");

    expect((await agent.get("/auth/2fa/status")).body.data).toEqual({
      enabled: false,
      recoveryCodesRemaining: 0,
    });

    const setup = await agent.post("/auth/2fa/setup");
    expect(setup.status).toBe(200);
    expect(setup.body.data.manualKey).toMatch(/^([A-Z2-7]{4} ){7}[A-Z2-7]{4}$/);
    expect(setup.body.data.qrCodeImageUrl).toMatch(/^data:image\/png;base64,/);
    // Seule l'empreinte du setupId et le secret chiffré sont stockés.
    const pending = twoFactorStore.getAccount(id);
    expect(pending?.enabled).toBe(false);
    expect(pending?.setupIdHash).not.toBe(setup.body.data.setupId);
    expect(pending?.secretChiffre).not.toContain(
      setup.body.data.manualKey.replaceAll(" ", ""),
    );

    const verify = await agent.post("/auth/2fa/verify").send({
      setupId: setup.body.data.setupId,
      code: codeFor(setup.body.data.manualKey),
    });

    expect(verify.status).toBe(200);
    expect(verify.body.data.enabled).toBe(true);
    expect(verify.body.data.recoveryCodes).toHaveLength(5);
    expect(twoFactorStore.getAccount(id)?.recoveryCodeHashes).not.toContain(
      verify.body.data.recoveryCodes[0],
    );
    expect((await agent.get("/auth/2fa/status")).body.data).toEqual({
      enabled: true,
      recoveryCodesRemaining: 5,
    });
  });

  it("refuse un code faux sans activer", async () => {
    const { agent } = await newAgent(ADMIN, "admin");
    const setup = await agent.post("/auth/2fa/setup");
    const wrong =
      codeFor(setup.body.data.manualKey) === "000000" ? "111111" : "000000";

    const res = await agent
      .post("/auth/2fa/verify")
      .send({ setupId: setup.body.data.setupId, code: wrong });

    expect(res.status).toBe(400);
    expect(res.body.code).toBe("VALIDATION_ERROR");
    expect((await agent.get("/auth/2fa/status")).body.data.enabled).toBe(false);
  });

  it("refuse avec 409 une configuration expirée, annulée ou remplacée", async () => {
    const { agent, id } = await newAgent(ADMIN, "admin");
    const first = await agent.post("/auth/2fa/setup");
    const second = await agent.post("/auth/2fa/setup");

    const replaced = await agent.post("/auth/2fa/verify").send({
      setupId: first.body.data.setupId,
      code: codeFor(second.body.data.manualKey),
    });
    expect(replaced.status).toBe(409);

    twoFactorStore.expireSetup(id);
    const expired = await agent.post("/auth/2fa/verify").send({
      setupId: second.body.data.setupId,
      code: codeFor(second.body.data.manualKey),
    });
    expect(expired.status).toBe(409);

    const third = await agent.post("/auth/2fa/setup");
    expect((await agent.delete("/auth/2fa/setup")).status).toBe(204);
    const cancelled = await agent.post("/auth/2fa/verify").send({
      setupId: third.body.data.setupId,
      code: codeFor(third.body.data.manualKey),
    });
    expect(cancelled.status).toBe(409);
  });

  it("refuse une nouvelle configuration quand la 2FA est active", async () => {
    const { agent } = await newAgent(ADMIN, "admin");
    await enable(agent);

    expect((await agent.post("/auth/2fa/setup")).status).toBe(409);
    // Annuler une configuration ne désactive pas la 2FA.
    expect((await agent.delete("/auth/2fa/setup")).status).toBe(204);
    expect((await agent.get("/auth/2fa/status")).body.data.enabled).toBe(true);
  });

  it("valide le format du code", async () => {
    const { agent } = await newAgent(ADMIN, "admin");
    const setup = await agent.post("/auth/2fa/setup");

    const res = await agent
      .post("/auth/2fa/verify")
      .send({ setupId: setup.body.data.setupId, code: "12 34" });

    expect(res.status).toBe(400);
  });
});

describe("connexion avec la 2FA active", () => {
  async function enabledAdmin() {
    const { agent, id } = await newAgent(ADMIN, "admin");
    const secrets = await enable(agent);
    await agent.post("/auth/logout");
    return { id, ...secrets };
  }

  it("n'ouvre pas de session avant le code, puis l'ouvre avec le code", async () => {
    const { manualKey } = await enabledAdmin();
    const agent = request.agent(app);

    const login = await agent
      .post("/auth/login")
      .send({ email: ADMIN.email, motDePasse: PASSWORD });

    expect(login.status).toBe(200);
    expect(login.body.data).toEqual({ twoFactorRequired: true });
    expect(cookieNamed(login, "uldDocs_session")).toBeUndefined();
    const challengeCookie = cookieNamed(login, "uldDocs_2fa");
    expect(challengeCookie).toContain("HttpOnly");
    expect(challengeCookie).toContain("Max-Age=300");
    expect((await agent.get("/users/me")).status).toBe(401);

    const res = await agent
      .post("/auth/2fa/challenge")
      .send({ code: codeFor(manualKey) });

    expect(res.status).toBe(200);
    expect(res.body.data.email).toBe(ADMIN.email);
    expect(cookieNamed(res, "uldDocs_session")).toBeDefined();
    expect(cookieNamed(res, "uldDocs_2fa")).toMatch(/Expires=Thu, 01 Jan 1970/);
    expect((await agent.get("/users/me")).status).toBe(200);
    expect(twoFactorStore.listChallenges()).toHaveLength(0);
  });

  it("refuse un code déjà utilisé (rejeu)", async () => {
    const { manualKey } = await enabledAdmin();
    const first = request.agent(app);
    await first
      .post("/auth/login")
      .send({ email: ADMIN.email, motDePasse: PASSWORD });
    const code = codeFor(manualKey);
    expect(
      (await first.post("/auth/2fa/challenge").send({ code })).status,
    ).toBe(200);

    const second = request.agent(app);
    await second
      .post("/auth/login")
      .send({ email: ADMIN.email, motDePasse: PASSWORD });
    const replay = await second.post("/auth/2fa/challenge").send({ code });

    expect(replay.status).toBe(400);
  });

  it("accepte un code de secours une seule fois, quelle que soit la casse", async () => {
    const { recoveryCodes, id } = await enabledAdmin();
    const recovery = recoveryCodes[0] ?? "";

    const first = request.agent(app);
    await first
      .post("/auth/login")
      .send({ email: ADMIN.email, motDePasse: PASSWORD });
    const ok = await first
      .post("/auth/2fa/challenge")
      .send({ code: recovery.toLowerCase().replaceAll("-", " ") });
    expect(ok.status).toBe(200);
    expect(twoFactorStore.getAccount(id)?.recoveryCodeHashes).toHaveLength(4);

    const second = request.agent(app);
    await second
      .post("/auth/login")
      .send({ email: ADMIN.email, motDePasse: PASSWORD });
    const reused = await second
      .post("/auth/2fa/challenge")
      .send({ code: recovery });
    expect(reused.status).toBe(400);
  });

  it("annule la vérification au cinquième code faux", async () => {
    const { manualKey } = await enabledAdmin();
    const agent = request.agent(app);
    await agent
      .post("/auth/login")
      .send({ email: ADMIN.email, motDePasse: PASSWORD });
    const good = codeFor(manualKey);
    const wrong = good === "000000" ? "111111" : "000000";

    for (let attempt = 1; attempt <= 4; attempt += 1) {
      const res = await agent.post("/auth/2fa/challenge").send({ code: wrong });
      expect(res.status).toBe(400);
    }

    const fifth = await agent.post("/auth/2fa/challenge").send({ code: wrong });
    expect(fifth.status).toBe(401);

    const late = await agent.post("/auth/2fa/challenge").send({ code: good });
    expect(late.status).toBe(401);
    expect(twoFactorStore.listChallenges()).toHaveLength(0);
  });

  it("refuse une vérification absente ou expirée avec 401", async () => {
    const { manualKey } = await enabledAdmin();

    const none = await request(app)
      .post("/auth/2fa/challenge")
      .send({ code: "123456" });
    expect(none.status).toBe(401);

    const agent = request.agent(app);
    await agent
      .post("/auth/login")
      .send({ email: ADMIN.email, motDePasse: PASSWORD });
    twoFactorStore.expireChallenges();
    const expired = await agent
      .post("/auth/2fa/challenge")
      .send({ code: codeFor(manualKey) });
    expect(expired.status).toBe(401);
  });

  it("refuse un compte suspendu pendant la vérification", async () => {
    const { manualKey, id } = await enabledAdmin();
    const agent = request.agent(app);
    await agent
      .post("/auth/login")
      .send({ email: ADMIN.email, motDePasse: PASSWORD });
    store.patchUser(id, { statut: "suspendu" });

    const res = await agent
      .post("/auth/2fa/challenge")
      .send({ code: codeFor(manualKey) });

    expect(res.status).toBe(403);
  });

  it("ne demande pas de code aux comptes sans 2FA", async () => {
    await newAgent({ nom: "Étudiant", email: "etu@example.com" }, "etudiant");

    const res = await request(app)
      .post("/auth/login")
      .send({ email: "etu@example.com", motDePasse: PASSWORD });

    expect(res.status).toBe(200);
    expect(res.body.data.email).toBe("etu@example.com");
    expect(cookieNamed(res, "uldDocs_session")).toBeDefined();
  });

  it("garde les erreurs de mot de passe habituelles", async () => {
    await enabledAdmin();

    const res = await request(app)
      .post("/auth/login")
      .send({ email: ADMIN.email, motDePasse: "mauvais-mot-de-passe" });

    expect(res.status).toBe(401);
    expect(cookieNamed(res, "uldDocs_2fa")).toBeUndefined();
    expect(twoFactorStore.listChallenges()).toHaveLength(0);
  });
});

describe("désactivation", () => {
  it("exige le mot de passe et un code valide", async () => {
    const { agent, id } = await newAgent(ADMIN, "admin");
    const { manualKey } = await enable(agent);

    const badPassword = await agent
      .post("/auth/2fa/disable")
      .send({ motDePasse: "mauvais-mot-de-passe", code: codeFor(manualKey) });
    expect(badPassword.status).toBe(400);

    const badCode = await agent
      .post("/auth/2fa/disable")
      .send({ motDePasse: PASSWORD, code: "ZZZZ-ZZZZ-ZZZZ" });
    expect(badCode.status).toBe(400);

    const ok = await agent
      .post("/auth/2fa/disable")
      .send({ motDePasse: PASSWORD, code: codeFor(manualKey) });
    expect(ok.status).toBe(204);
    expect(twoFactorStore.getAccount(id)).toBeUndefined();

    const again = await agent
      .post("/auth/2fa/disable")
      .send({ motDePasse: PASSWORD, code: "123456" });
    expect(again.status).toBe(409);

    await agent.post("/auth/logout");
    const login = await request(app)
      .post("/auth/login")
      .send({ email: ADMIN.email, motDePasse: PASSWORD });
    expect(login.body.data.email).toBe(ADMIN.email);
  });

  it("accepte un code de secours", async () => {
    const { agent } = await newAgent(ADMIN, "admin");
    const { recoveryCodes } = await enable(agent);

    const res = await agent
      .post("/auth/2fa/disable")
      .send({ motDePasse: PASSWORD, code: recoveryCodes[2] });

    expect(res.status).toBe(204);
  });
});
