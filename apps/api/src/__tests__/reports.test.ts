import type { SignalementDetail } from "shared";
import request from "supertest";
import { beforeEach, describe, expect, it, vi } from "vitest";
import * as users from "./helpers/fake-auth-store.js";

const reportsStore = vi.hoisted(() => ({
  listReports: vi.fn(),
  findReport: vi.fn(),
  applyDecision: vi.fn(),
}));

vi.mock(
  "../services/auth-store.js",
  () => import("./helpers/fake-auth-store.js"),
);
vi.mock("../services/mailer.js", () => ({ sendPasswordResetEmail: vi.fn() }));
vi.mock("../services/reports-store.js", () => reportsStore);

const { app } = await import("../app.js");
const { resetRateLimits } = await import("../middleware/rate-limit.js");

const ORIGIN = "http://localhost:3000";
const RAISON = "Document hors sujet confirmé.";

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

function detail(overrides: Partial<SignalementDetail> = {}): SignalementDetail {
  return {
    id: 3,
    document: {
      id: 7,
      titre: "Annale",
      format: "pdf",
      statut: "valide",
      dateUpload: "2026-12-01T10:00:00.000Z",
      nbVues: 4,
      nbTelechargements: 1,
      uploader: { id: 999, nom: "Ama Mensah" },
    },
    signaleur: { id: 50, nom: "Yao" },
    motif: "erreur",
    commentaire: null,
    statut: "ouvert",
    dateSignalement: "2026-12-02T10:00:00.000Z",
    traitePar: null,
    dateTraitement: null,
    action: null,
    previousReportsCount: 0,
    ...overrides,
  };
}

function withUploader(
  uploader: Partial<{ id: number; role: string; statut: string }> = {},
  overrides: Partial<SignalementDetail> = {},
) {
  return {
    detail: detail(overrides),
    uploader: { id: 999, role: "etudiant", statut: "actif", ...uploader },
  };
}

function act(cookie: string, body: Record<string, unknown>) {
  return request(app)
    .post("/moderation/actions")
    .set("Cookie", cookie)
    .set("Origin", ORIGIN)
    .send(body);
}

function reject(cookie: string, body: Record<string, unknown>, id = 3) {
  return request(app)
    .patch(`/reports/${id}`)
    .set("Cookie", cookie)
    .set("Origin", ORIGIN)
    .send(body);
}

beforeEach(() => {
  users.resetFakeStore();
  resetRateLimits();

  for (const fn of Object.values(reportsStore)) {
    fn.mockReset();
  }

  reportsStore.listReports.mockResolvedValue({ items: [], total: 0 });
  reportsStore.findReport.mockResolvedValue(withUploader());
  reportsStore.applyDecision.mockResolvedValue(true);
});

describe("accès", () => {
  it("exige une session (401) puis un rôle de modération (403)", async () => {
    const student = await account("etudiant");

    expect((await request(app).get("/reports")).status).toBe(401);
    expect(
      (await request(app).get("/reports").set("Cookie", student.cookie)).status,
    ).toBe(403);
    expect(
      (
        await act(student.cookie, {
          reportId: 3,
          action: "retirer",
          raison: RAISON,
        })
      ).status,
    ).toBe(403);
  });

  it("ouvre la file aux modérateurs et aux administrateurs", async () => {
    const moderator = await account("moderateur");
    const admin = await account("admin");

    for (const { cookie } of [moderator, admin]) {
      expect(
        (await request(app).get("/reports").set("Cookie", cookie)).status,
      ).toBe(200);
    }
  });
});

describe("GET /reports", () => {
  it("pagine par 10 par défaut et transmet les filtres", async () => {
    const moderator = await account("moderateur");
    reportsStore.listReports.mockResolvedValue({ items: [], total: 31 });

    const res = await request(app)
      .get("/reports?statut=ouvert&motif=doublon&page=2")
      .set("Cookie", moderator.cookie);

    expect(res.body).toEqual({
      ok: true,
      data: [],
      total: 31,
      page: 2,
      pageSize: 10,
    });
    expect(reportsStore.listReports).toHaveBeenCalledWith(
      { statut: "ouvert", motif: "doublon" },
      2,
      10,
    );
  });

  it.each(["statut=clos", "motif=spam", "page=0"])(
    "refuse %s (400)",
    async (query) => {
      const moderator = await account("moderateur");

      const res = await request(app)
        .get(`/reports?${query}`)
        .set("Cookie", moderator.cookie);

      expect(res.status).toBe(400);
    },
  );

  it("plafonne pageSize à 50", async () => {
    const moderator = await account("moderateur");

    await request(app)
      .get("/reports?pageSize=500")
      .set("Cookie", moderator.cookie);

    expect(reportsStore.listReports).toHaveBeenCalledWith({}, 1, 50);
  });
});

describe("GET /reports/:id", () => {
  it("renvoie 404 pour un id invalide ou inconnu", async () => {
    const moderator = await account("moderateur");
    reportsStore.findReport.mockResolvedValue(null);

    for (const path of ["/reports/abc", "/reports/42"]) {
      expect(
        (await request(app).get(path).set("Cookie", moderator.cookie)).status,
      ).toBe(404);
    }
  });

  it("renvoie le détail sans les données de contrôle internes", async () => {
    const moderator = await account("moderateur");

    const res = await request(app)
      .get("/reports/3")
      .set("Cookie", moderator.cookie);

    expect(res.body.data).toEqual(detail());
  });
});

describe("PATCH /reports/:id (rejet)", () => {
  it("rejette avec une action `valider` et une raison nettoyée", async () => {
    const moderator = await account("moderateur");

    const res = await reject(moderator.cookie, {
      statut: "rejete",
      raison: `  ${RAISON}  `,
    });

    expect(res.status).toBe(200);
    expect(reportsStore.applyDecision).toHaveBeenCalledWith({
      reportId: 3,
      moderatorId: moderator.id,
      action: "valider",
      raison: RAISON,
      now: expect.any(Date),
    });
  });

  it.each([
    [
      { statut: "traite", raison: RAISON },
      "Seul le statut « rejete » est accepté.",
    ],
    [
      { statut: "rejete", raison: "court" },
      "La raison doit contenir au moins 10 caractères.",
    ],
    [
      { statut: "rejete", raison: "x".repeat(1001) },
      "La raison ne peut pas dépasser 1000 caractères.",
    ],
  ])("refuse %j (400)", async (body, message) => {
    const moderator = await account("moderateur");

    const res = await reject(moderator.cookie, body);

    expect(res.status).toBe(400);
    expect(res.body.error).toBe(message);
  });

  it("refuse un signalement déjà traité (409 ALREADY_PROCESSED)", async () => {
    const moderator = await account("moderateur");
    reportsStore.findReport.mockResolvedValue(
      withUploader({}, { statut: "traite" }),
    );

    const res = await reject(moderator.cookie, {
      statut: "rejete",
      raison: RAISON,
    });

    expect(res.status).toBe(409);
    expect(res.body.code).toBe("ALREADY_PROCESSED");
    expect(reportsStore.applyDecision).not.toHaveBeenCalled();
  });
});

describe("POST /moderation/actions", () => {
  it.each(["retirer", "avertir", "suspendre", "bannir"])(
    "applique « %s »",
    async (action) => {
      const moderator = await account("moderateur");

      const res = await act(moderator.cookie, {
        reportId: 3,
        action,
        raison: RAISON,
      });

      expect(res.status).toBe(200);
      expect(reportsStore.applyDecision).toHaveBeenCalledWith(
        expect.objectContaining({
          reportId: 3,
          action,
          moderatorId: moderator.id,
        }),
      );
    },
  );

  it.each([
    [{ reportId: 3, action: "valider", raison: RAISON }],
    [{ reportId: "3", action: "retirer", raison: RAISON }],
    [{ reportId: 3, action: "supprimer", raison: RAISON }],
    [{ reportId: 3, action: "retirer" }],
  ])("refuse %j (400)", async (body) => {
    const moderator = await account("moderateur");

    expect((await act(moderator.cookie, body)).status).toBe(400);
  });

  it("renvoie 404 pour un signalement inconnu", async () => {
    const moderator = await account("moderateur");
    reportsStore.findReport.mockResolvedValue(null);

    const res = await act(moderator.cookie, {
      reportId: 404,
      action: "retirer",
      raison: RAISON,
    });

    expect(res.status).toBe(404);
  });

  it("renvoie 409 si une autre décision est passée entre-temps", async () => {
    const moderator = await account("moderateur");
    reportsStore.applyDecision.mockResolvedValue(false);

    const res = await act(moderator.cookie, {
      reportId: 3,
      action: "retirer",
      raison: RAISON,
    });

    expect(res.status).toBe(409);
    expect(res.body.code).toBe("ALREADY_PROCESSED");
  });

  describe("sanctions (suspendre, bannir)", () => {
    it("refuse de se sanctionner soi-même", async () => {
      const moderator = await account("moderateur");
      reportsStore.findReport.mockResolvedValue(
        withUploader({ id: moderator.id, role: "moderateur" }),
      );

      const res = await act(moderator.cookie, {
        reportId: 3,
        action: "suspendre",
        raison: RAISON,
      });

      expect(res.status).toBe(403);
    });

    it("refuse de sanctionner un administrateur, même pour un admin", async () => {
      const admin = await account("admin");
      reportsStore.findReport.mockResolvedValue(
        withUploader({ role: "admin" }),
      );

      const res = await act(admin.cookie, {
        reportId: 3,
        action: "bannir",
        raison: RAISON,
      });

      expect(res.status).toBe(403);
      expect(reportsStore.applyDecision).not.toHaveBeenCalled();
    });

    it("réserve la sanction d'un modérateur aux administrateurs", async () => {
      const moderator = await account("moderateur");
      const admin = await account("admin");
      reportsStore.findReport.mockResolvedValue(
        withUploader({ role: "moderateur" }),
      );
      const body = { reportId: 3, action: "suspendre", raison: RAISON };

      expect((await act(moderator.cookie, body)).status).toBe(403);
      expect((await act(admin.cookie, body)).status).toBe(200);
    });

    it("n'empêche pas de retirer ou d'avertir le document d'un modérateur", async () => {
      const moderator = await account("moderateur");
      reportsStore.findReport.mockResolvedValue(
        withUploader({ role: "moderateur" }),
      );

      const res = await act(moderator.cookie, {
        reportId: 3,
        action: "retirer",
        raison: RAISON,
      });

      expect(res.status).toBe(200);
    });

    it("refuse de suspendre un compte non actif ou de bannir un compte supprimé (409)", async () => {
      const moderator = await account("moderateur");
      reportsStore.findReport.mockResolvedValueOnce(
        withUploader({ statut: "suspendu" }),
      );
      reportsStore.findReport.mockResolvedValueOnce(
        withUploader({ statut: "supprime" }),
      );

      const suspend = await act(moderator.cookie, {
        reportId: 3,
        action: "suspendre",
        raison: RAISON,
      });
      const ban = await act(moderator.cookie, {
        reportId: 3,
        action: "bannir",
        raison: RAISON,
      });

      expect(suspend.status).toBe(409);
      expect(ban.status).toBe(409);
      expect(suspend.body.code).toBe("CONFLICT");
    });
  });
});
