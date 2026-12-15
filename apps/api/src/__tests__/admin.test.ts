import request from "supertest";
import { beforeEach, describe, expect, it, vi } from "vitest";
import * as users from "./helpers/fake-auth-store.js";
import { resetFakeSettings } from "./helpers/fake-settings-store.js";
import * as twoFactorStore from "./helpers/fake-two-factor-store.js";

const adminStore = vi.hoisted(() => ({
  getStats: vi.fn(),
  listAudit: vi.fn(),
  listUsers: vi.fn(),
  findUser: vi.fn(),
  getUserActivity: vi.fn(),
  applyUserChange: vi.fn(),
  resetTwoFactor: vi.fn(),
}));
const docsStore = vi.hoisted(() => ({
  searchDocuments: vi.fn(),
  hydrateDocuments: vi.fn(),
}));

vi.mock(
  "../services/auth-store.js",
  () => import("./helpers/fake-auth-store.js"),
);
vi.mock("../services/mailer.js", () => ({ sendPasswordResetEmail: vi.fn() }));
vi.mock("../services/admin-store.js", () => adminStore);
vi.mock("../services/documents-store.js", () => docsStore);

const { app } = await import("../app.js");
const { resetRateLimits } = await import("../middleware/rate-limit.js");
const { clearSettingsCache } = await import("../services/settings-service.js");

/** Change la configuration enregistrée et vide le cache de lecture. */
function useSettings(values: Record<string, unknown>) {
  resetFakeSettings(values);
  clearSettingsCache();
}

const ORIGIN = "http://localhost:3000";
const RAISON = "Contributions de qualité et régulières.";

type Account = { cookie: string; id: number };

async function account(
  role: "etudiant" | "moderateur" | "admin",
  email = `${role}@example.com`,
): Promise<Account> {
  const res = await request(app).post("/auth/register").send({
    nom: "Kossi Agbeko",
    email,
    motDePasse: "motdepasse-solide",
  });
  users.patchUser(res.body.data.id, { role });
  const header = res.headers["set-cookie"] as unknown as string[];
  return { cookie: header[0].split(";")[0], id: res.body.data.id };
}

function target(overrides: Record<string, unknown> = {}) {
  return {
    id: 50,
    nom: "Ama Mensah",
    email: "ama@example.com",
    avatarUrl: null,
    role: "etudiant",
    statut: "actif",
    faculteId: null,
    filiereId: null,
    niveauId: null,
    emailVerifie: true,
    points: 0,
    dateInscription: "2026-12-01T10:00:00.000Z",
    derniereConnexion: null,
    nbDocumentsUploades: 2,
    ...overrides,
  };
}

function patchUser(cookie: string, body: unknown, id = "50") {
  return request(app)
    .patch(`/admin/users/${id}`)
    .set("Cookie", cookie)
    .set("Origin", ORIGIN)
    .send(body as object);
}

beforeEach(() => {
  users.resetFakeStore();
  resetRateLimits();

  for (const fn of [
    ...Object.values(adminStore),
    ...Object.values(docsStore),
  ]) {
    fn.mockReset();
  }

  adminStore.findUser.mockResolvedValue(target());
  adminStore.applyUserChange.mockResolvedValue(true);
  adminStore.resetTwoFactor.mockResolvedValue(true);
  adminStore.listUsers.mockResolvedValue({ items: [], total: 0 });
  adminStore.listAudit.mockResolvedValue({ items: [], total: 0 });
  docsStore.searchDocuments.mockResolvedValue({ items: [], total: 0 });
});

describe("accès", () => {
  it("réserve /admin aux administrateurs", async () => {
    const mod = await account("moderateur");

    expect((await request(app).get("/admin/stats")).status).toBe(401);
    for (const path of ["/admin/stats", "/admin/users", "/admin/audit"]) {
      expect(
        (await request(app).get(path).set("Cookie", mod.cookie)).status,
      ).toBe(403);
    }
    expect(
      (await patchUser(mod.cookie, { role: "moderateur", raison: RAISON }))
        .status,
    ).toBe(403);
  });
});

describe("PATCH /admin/settings", () => {
  function patchSettings(cookie: string, body: unknown) {
    return request(app)
      .patch("/admin/settings")
      .set("Cookie", cookie)
      .set("Origin", ORIGIN)
      .send(body as object);
  }

  it("fusionne les champs fournis et renvoie la configuration complète", async () => {
    const admin = await account("admin");

    const res = await patchSettings(admin.cookie, {
      manualDocumentValidation: true,
      allowedFormats: ["pdf", "pdf", "image"],
      adminNotifications: { newDocuments: false },
    });

    expect(res.status).toBe(200);
    expect(res.body.data).toMatchObject({
      manualDocumentValidation: true,
      allowedFormats: ["pdf", "image"],
      maxUploadSizeMb: 20,
      adminNotifications: {
        newReports: true,
        newDocuments: false,
        userRegistrations: false,
      },
    });

    const publicSettings = await request(app).get("/settings");
    expect(publicSettings.body.data.manualDocumentValidation).toBe(true);
  });

  it("refuse un payload vide, inconnu ou hors limites", async () => {
    const admin = await account("admin");

    for (const body of [
      {},
      { inconnu: true },
      { maxUploadSizeMb: 500 },
      { maxUploadSizeMb: 0 },
      { allowedFormats: [] },
      { allowedFormats: ["exe"] },
      { contactEmail: "pas-un-email" },
      { maintenanceMode: "oui" },
      { adminNotifications: { autre: true } },
    ]) {
      const res = await patchSettings(admin.cookie, body);
      expect(res.status, JSON.stringify(body)).toBe(400);
    }
  });
});

describe("configuration appliquée côté serveur", () => {
  it("refuse les inscriptions quand elles sont fermées", async () => {
    useSettings({ registrationsEnabled: false });

    const res = await request(app).post("/auth/register").send({
      nom: "Kossi Agbeko",
      email: "nouveau@example.com",
      motDePasse: "motdepasse-solide",
    });

    expect(res.status).toBe(403);
    expect(res.body.code).toBe("FORBIDDEN");
  });

  it("répond 503 MAINTENANCE sauf pour l'authentification, la configuration et les admins", async () => {
    const student = await account("etudiant");
    const admin = await account("admin");
    useSettings({ maintenanceMode: true });

    const blocked = await request(app)
      .get("/notifications/unread-count")
      .set("Cookie", student.cookie);
    expect(blocked.status).toBe(503);
    expect(blocked.body.code).toBe("MAINTENANCE");
    expect((await request(app).get("/documents")).status).toBe(503);

    expect((await request(app).get("/settings")).status).toBe(200);
    expect((await request(app).get("/health")).status).toBe(200);
    const login = await request(app).post("/auth/login").send({
      email: "admin@example.com",
      motDePasse: "motdepasse-solide",
    });
    expect(login.status).toBe(200);

    adminStore.getStats.mockResolvedValue({ evolution: [] });
    expect(
      (await request(app).get("/admin/stats").set("Cookie", admin.cookie))
        .status,
    ).toBe(200);
  });
});

describe("GET /admin/stats et /admin/audit", () => {
  it("utilise 30 jours par défaut et refuse une période inconnue", async () => {
    const admin = await account("admin");
    adminStore.getStats.mockResolvedValue({ evolution: [] });

    await request(app).get("/admin/stats").set("Cookie", admin.cookie);
    expect(adminStore.getStats).toHaveBeenCalledWith("30d", expect.any(Date));

    const bad = await request(app)
      .get("/admin/stats?period=2y")
      .set("Cookie", admin.cookie);
    expect(bad.status).toBe(400);
  });

  it("filtre le journal par période et action", async () => {
    const admin = await account("admin");

    const res = await request(app)
      .get("/admin/audit?period=7d&action=document_valide&pageSize=8")
      .set("Cookie", admin.cookie);

    expect(res.status).toBe(200);
    expect(res.body).toMatchObject({ page: 1, pageSize: 8, total: 0 });
    expect(adminStore.listAudit).toHaveBeenCalledWith(
      { period: "7d", action: "document_valide" },
      1,
      8,
      expect.any(Date),
    );

    const bad = await request(app)
      .get("/admin/audit?period=12m")
      .set("Cookie", admin.cookie);
    expect(bad.status).toBe(400);
  });
});

describe("/admin/users", () => {
  it("combine les filtres et pagine par 8", async () => {
    const admin = await account("admin");

    const res = await request(app)
      .get(
        "/admin/users?q=ama&role=etudiant&contribution=contributeur&statut=actif",
      )
      .set("Cookie", admin.cookie);

    expect(res.status).toBe(200);
    expect(adminStore.listUsers).toHaveBeenCalledWith(
      {
        q: "ama",
        role: "etudiant",
        contribution: "contributeur",
        statut: "actif",
      },
      1,
      8,
    );
  });

  it("renvoie la fiche d'un compte, ou 404", async () => {
    const admin = await account("admin");
    adminStore.getUserActivity.mockResolvedValue({
      telechargements: 12,
      signalementsRecus: 1,
      historique: [],
      documentIds: [7],
    });
    docsStore.hydrateDocuments.mockResolvedValue([{ id: 7 }]);

    const res = await request(app)
      .get("/admin/users/50")
      .set("Cookie", admin.cookie);

    expect(res.status).toBe(200);
    expect(res.body.data).toMatchObject({
      utilisateur: { id: 50 },
      statistiques: { documents: 2, telechargements: 12, signalementsRecus: 1 },
      documentsRecents: [{ id: 7 }],
      deuxFacteursActive: false,
    });

    adminStore.findUser.mockResolvedValue(null);
    expect(
      (await request(app).get("/admin/users/51").set("Cookie", admin.cookie))
        .status,
    ).toBe(404);
  });

  it("promeut un étudiant actif, avec audit et notification", async () => {
    const admin = await account("admin");

    const res = await patchUser(admin.cookie, {
      role: "moderateur",
      raison: `  ${RAISON}  `,
    });

    expect(res.status).toBe(200);
    expect(adminStore.applyUserChange).toHaveBeenCalledWith(
      expect.objectContaining({
        targetId: 50,
        actorId: admin.id,
        expected: { role: "etudiant", statut: "actif" },
        data: { role: "moderateur" },
        audit: {
          action: "role_modifie",
          details: `Passage du rôle « étudiant » à « modérateur ». Motif : ${RAISON}`,
        },
        notification: expect.objectContaining({
          utilisateurId: 50,
          type: "role_modifie",
          message: RAISON,
        }),
        closeSessions: false,
      }),
    );
  });

  it.each([
    [{ statut: "suspendu" }, "actif", "utilisateur_suspendu", true, true],
    [{ statut: "actif" }, "suspendu", "utilisateur_reactive", false, true],
    [{ statut: "supprime" }, "suspendu", "utilisateur_banni", true, false],
  ])(
    "applique %j depuis %s",
    async (change, statut, action, closeSessions, notifies) => {
      const admin = await account("admin");
      adminStore.findUser.mockResolvedValue(target({ statut }));

      const res = await patchUser(admin.cookie, { ...change, raison: RAISON });

      expect(res.status).toBe(200);
      const call = adminStore.applyUserChange.mock.calls[0]?.[0];
      expect(call.audit.action).toBe(action);
      expect(call.closeSessions).toBe(closeSessions);
      expect(call.notification !== null).toBe(notifies);
    },
  );

  it("refuse les transitions invalides (409)", async () => {
    const admin = await account("admin");

    adminStore.findUser.mockResolvedValue(target({ role: "moderateur" }));
    expect(
      (await patchUser(admin.cookie, { role: "moderateur", raison: RAISON }))
        .status,
    ).toBe(409);

    adminStore.findUser.mockResolvedValue(target());
    expect(
      (await patchUser(admin.cookie, { statut: "actif", raison: RAISON }))
        .status,
    ).toBe(409);

    adminStore.findUser.mockResolvedValue(target({ statut: "supprime" }));
    expect(
      (await patchUser(admin.cookie, { statut: "supprime", raison: RAISON }))
        .status,
    ).toBe(409);
    expect(adminStore.applyUserChange).not.toHaveBeenCalled();
  });

  it("répond 409 si le compte change pendant la décision", async () => {
    const admin = await account("admin");
    adminStore.applyUserChange.mockResolvedValue(false);

    const res = await patchUser(admin.cookie, {
      statut: "suspendu",
      raison: RAISON,
    });

    expect(res.status).toBe(409);
  });

  it("interdit d'agir sur soi-même ou sur un admin (403)", async () => {
    const admin = await account("admin");

    adminStore.findUser.mockResolvedValue(target({ id: admin.id }));
    expect(
      (
        await patchUser(
          admin.cookie,
          { statut: "suspendu", raison: RAISON },
          String(admin.id),
        )
      ).status,
    ).toBe(403);

    adminStore.findUser.mockResolvedValue(target({ role: "admin" }));
    expect(
      (await patchUser(admin.cookie, { statut: "suspendu", raison: RAISON }))
        .status,
    ).toBe(403);
  });

  it("exige exactement une opération et une raison valide (400)", async () => {
    const admin = await account("admin");

    for (const body of [
      { raison: RAISON },
      { role: "moderateur", statut: "actif", raison: RAISON },
      { role: "admin", raison: RAISON },
      { statut: "suspendu" },
      { statut: "suspendu", raison: "court" },
      { statut: "suspendu", raison: RAISON, autre: 1 },
    ]) {
      const res = await patchUser(admin.cookie, body);
      expect(res.status, JSON.stringify(body)).toBe(400);
    }

    expect(
      (
        await patchUser(
          admin.cookie,
          { statut: "actif", raison: RAISON },
          "abc",
        )
      ).status,
    ).toBe(404);
  });
});

describe("POST /admin/users/:id/2fa/reset", () => {
  function reset(cookie: string, body: unknown, id = "50") {
    return request(app)
      .post(`/admin/users/${id}/2fa/reset`)
      .set("Cookie", cookie)
      .set("Origin", ORIGIN)
      .send(body as object);
  }

  it("retire la 2FA d'un autre administrateur avec audit et notification", async () => {
    const admin = await account("admin");
    adminStore.findUser.mockResolvedValue(target({ role: "admin" }));

    const res = await reset(admin.cookie, {
      raison: "  Téléphone perdu, plus de codes.  ",
    });

    expect(res.status).toBe(204);
    expect(adminStore.resetTwoFactor).toHaveBeenCalledWith({
      targetId: 50,
      actorId: admin.id,
      details:
        "Double authentification réinitialisée. Motif : Téléphone perdu, plus de codes.",
      notification: {
        utilisateurId: 50,
        type: "deux_facteurs_reinitialises",
        titre:
          "Ta double authentification a été réinitialisée par un administrateur",
        message: "Téléphone perdu, plus de codes.",
        lien: "/admin/parametres",
      },
      now: expect.any(Date),
    });
  });

  it("refuse son propre compte, un compte absent ou sans 2FA", async () => {
    const admin = await account("admin");

    adminStore.findUser.mockResolvedValue(
      target({ id: admin.id, role: "admin" }),
    );
    expect(
      (await reset(admin.cookie, { raison: RAISON }, String(admin.id))).status,
    ).toBe(403);

    adminStore.findUser.mockResolvedValue(null);
    expect((await reset(admin.cookie, { raison: RAISON })).status).toBe(404);

    adminStore.findUser.mockResolvedValue(target({ role: "admin" }));
    adminStore.resetTwoFactor.mockResolvedValue(false);
    expect((await reset(admin.cookie, { raison: RAISON })).status).toBe(409);
  });

  it("exige une raison et un administrateur", async () => {
    const admin = await account("admin");
    const mod = await account("moderateur");

    expect((await reset(admin.cookie, { raison: "court" })).status).toBe(400);
    expect((await reset(admin.cookie, {})).status).toBe(400);
    expect((await reset(mod.cookie, { raison: RAISON })).status).toBe(403);
    expect(adminStore.resetTwoFactor).not.toHaveBeenCalled();
  });

  it("indique dans la fiche si la 2FA est active", async () => {
    const admin = await account("admin");
    adminStore.getUserActivity.mockResolvedValue({
      telechargements: 0,
      signalementsRecus: 0,
      historique: [],
      documentIds: [],
    });
    docsStore.hydrateDocuments.mockResolvedValue([]);
    await twoFactorStore.saveSetup({
      utilisateurId: 50,
      secretChiffre: "x",
      setupIdHash: "h",
      setupExpiresAt: new Date(Date.now() + 60_000),
      now: new Date(),
    });
    await twoFactorStore.activate({
      utilisateurId: 50,
      setupIdHash: "h",
      recoveryCodeHashes: [],
      step: 1,
      now: new Date(),
    });

    const res = await request(app)
      .get("/admin/users/50")
      .set("Cookie", admin.cookie);

    expect(res.body.data.deuxFacteursActive).toBe(true);
  });
});

describe("GET /admin/documents", () => {
  it("cherche dans tous les statuts (portée admin)", async () => {
    const admin = await account("admin");

    const res = await request(app)
      .get("/admin/documents?q=ama&type=annale&tri=populaire")
      .set("Cookie", admin.cookie);

    expect(res.status).toBe(200);
    expect(docsStore.searchDocuments).toHaveBeenCalledWith(
      expect.objectContaining({ q: "ama", type: "annale", tri: "populaire" }),
      { page: 1, pageSize: 20 },
      admin.id,
      "admin",
    );
  });
});
