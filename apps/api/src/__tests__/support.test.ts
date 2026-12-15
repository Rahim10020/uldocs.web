import { Readable } from "node:stream";
import request from "supertest";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { verifySignedPath } from "../utils/signed-url.js";
import * as users from "./helpers/fake-auth-store.js";

const objects = vi.hoisted(() => new Map<string, Buffer>());
const supportStore = vi.hoisted(() => ({
  createProblemReport: vi.fn(),
  createCopyrightReport: vi.fn(),
  listCopyrightReports: vi.fn(),
  findCopyrightReport: vi.fn(),
  documentExists: vi.fn(),
  decideCopyrightReport: vi.fn(),
}));

vi.mock(
  "../services/auth-store.js",
  () => import("./helpers/fake-auth-store.js"),
);
const mailer = vi.hoisted(() => ({
  sendPasswordResetEmail: vi.fn(),
  sendSupportReportEmail: vi.fn(),
  sendCopyrightDecisionEmail: vi.fn(),
}));
vi.mock("../services/mailer.js", () => mailer);
vi.mock("../services/support-store.js", () => supportStore);
vi.mock("../services/storage.js", () => ({
  putObject: vi.fn(async (key: string, body: Buffer) => {
    objects.set(key, body);
  }),
  deleteObjectQuietly: vi.fn(async (key: string) => {
    objects.delete(key);
  }),
  streamObject: vi.fn(async (key: string) => {
    const body = objects.get(key);
    return body ? { stream: Readable.from(body), size: body.length } : null;
  }),
}));

const { app } = await import("../app.js");
const { resetRateLimits } = await import("../middleware/rate-limit.js");
const { internalDocumentId } = await import("../services/support-service.js");

const ORIGIN = "http://localhost:3000";
const PDF = Buffer.from("%PDF-1.7\n1 0 obj\n<<>>\nendobj\n%%EOF");
const RAISON = "Le titulaire des droits a fourni une preuve.";

const validCopyright = {
  nomComplet: "  Kofi   Mensah ",
  email: "Kofi@Example.com",
  documentUrl: "http://localhost:3000/documents/12",
  titreDocument: "Cours d'analyse",
  message: "Ce document reprend intégralement mon cours publié.",
  certification: "true",
};

function copyrightForm(
  fields: Record<string, string> = validCopyright,
  proof?: { body: Buffer; name: string },
) {
  let req = request(app)
    .post("/support/copyright-reports")
    .set("Origin", ORIGIN);
  for (const [key, value] of Object.entries(fields)) {
    req = req.field(key, value);
  }
  return proof ? req.attach("preuve", proof.body, proof.name) : req;
}

async function account(role: "etudiant" | "moderateur" | "admin") {
  const res = await request(app)
    .post("/auth/register")
    .send({
      nom: "Kossi Agbeko",
      email: `${role}@example.com`,
      motDePasse: "motdepasse-solide",
    });
  users.patchUser(res.body.data.id, { role });
  const header = res.headers["set-cookie"] as unknown as string[];
  return { cookie: header[0].split(";")[0], id: res.body.data.id as number };
}

function reportRow(overrides: Record<string, unknown> = {}) {
  return {
    id: 4,
    nomComplet: "Kofi Mensah",
    email: "kofi@example.com",
    documentUrl: "http://localhost:3000/documents/12",
    titreDocument: "Cours d'analyse",
    message: "Ce document reprend intégralement mon cours publié.",
    preuveObjectKey: null,
    preuveNom: null,
    statut: "en_attente",
    decision: null,
    raisonDecision: null,
    dateSoumission: new Date("2026-12-15T10:00:00Z"),
    dateTraitement: null,
    traitePar: null,
    ...overrides,
  };
}

beforeEach(() => {
  users.resetFakeStore();
  resetRateLimits();
  objects.clear();
  mailer.sendSupportReportEmail.mockReset();
  mailer.sendCopyrightDecisionEmail.mockReset();
  for (const fn of Object.values(supportStore)) {
    fn.mockReset();
  }
  supportStore.findCopyrightReport.mockResolvedValue(reportRow());
  supportStore.documentExists.mockResolvedValue(true);
  supportStore.decideCopyrightReport.mockResolvedValue(true);
});

afterEach(() => {
  vi.restoreAllMocks();
});

describe("POST /support/problem-reports", () => {
  it("enregistre un signalement anonyme", async () => {
    const res = await request(app).post("/support/problem-reports").send({
      sujet: "bug",
      details: "  La page de recherche reste blanche sur mobile.  ",
      email: "",
      documentUrl: "https://ignore.example/x",
    });

    expect(res.status).toBe(204);
    expect(supportStore.createProblemReport).toHaveBeenCalledWith({
      sujet: "bug",
      details: "La page de recherche reste blanche sur mobile.",
      email: null,
      documentUrl: null,
      utilisateurId: null,
    });
    expect(mailer.sendSupportReportEmail).toHaveBeenCalledWith(
      "contact@uldocs.tg",
      {
        sujet: "bug",
        details: "La page de recherche reste blanche sur mobile.",
        email: null,
        documentUrl: null,
        compte: null,
        date: expect.any(Date),
      },
    );
  });

  it("rattache le signalement au compte connecté", async () => {
    const me = await account("etudiant");

    const res = await request(app)
      .post("/support/problem-reports")
      .set("Cookie", me.cookie)
      .send({
        sujet: "document",
        details: "Le fichier PDF ne s'ouvre pas du tout.",
        email: "ama@example.com",
        documentUrl: "http://localhost:3000/documents/3",
      });

    expect(res.status).toBe(204);
    expect(supportStore.createProblemReport).toHaveBeenCalledWith(
      expect.objectContaining({
        utilisateurId: me.id,
        email: "ama@example.com",
        documentUrl: "http://localhost:3000/documents/3",
      }),
    );
    expect(mailer.sendSupportReportEmail).toHaveBeenCalledWith(
      "contact@uldocs.tg",
      expect.objectContaining({
        compte: {
          id: me.id,
          nom: "Kossi Agbeko",
          email: "etudiant@example.com",
        },
      }),
    );
  });

  it("enregistre le signalement même si l'email à l'équipe échoue", async () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    mailer.sendSupportReportEmail.mockRejectedValue(new Error("Brevo HS"));

    const res = await request(app).post("/support/problem-reports").send({
      sujet: "bug",
      details: "Un détail suffisamment long ici.",
    });

    expect(res.status).toBe(204);
    expect(supportStore.createProblemReport).toHaveBeenCalledOnce();
  });

  it.each([
    [{ sujet: "autre", details: "trop court" }],
    [{ sujet: "inconnu", details: "Un détail suffisamment long ici." }],
    [{ sujet: "document", details: "Un détail suffisamment long ici." }],
    [
      {
        sujet: "bug",
        details: "Un détail suffisamment long ici.",
        email: "pas-un-email",
      },
    ],
  ])("refuse un signalement invalide (%o)", async (body) => {
    const res = await request(app).post("/support/problem-reports").send(body);

    expect(res.status).toBe(400);
    expect(supportStore.createProblemReport).not.toHaveBeenCalled();
  });

  it("limite à 10 signalements par heure et par IP", async () => {
    const body = { sujet: "bug", details: "Un détail suffisamment long ici." };
    for (let index = 0; index < 10; index += 1) {
      await request(app).post("/support/problem-reports").send(body);
    }

    const res = await request(app).post("/support/problem-reports").send(body);
    expect(res.status).toBe(429);
  });
});

describe("POST /support/copyright-reports", () => {
  it("enregistre une demande avec sa preuve stockée en privé", async () => {
    const res = await copyrightForm(validCopyright, {
      body: PDF,
      name: "C:\\fakepath\\preuve-auteur.pdf",
    });

    expect(res.status).toBe(204);
    const [saved] = supportStore.createCopyrightReport.mock.calls[0] ?? [];
    expect(saved).toMatchObject({
      nomComplet: "Kofi Mensah",
      email: "kofi@example.com",
      documentUrl: "http://localhost:3000/documents/12",
      titreDocument: "Cours d'analyse",
      preuveNom: "preuve-auteur.pdf",
      preuveTailleKo: 1,
    });
    expect(saved.preuveObjectKey).toMatch(/^preuves\/[A-Za-z0-9_-]{43}\.pdf$/);
    expect(objects.has(saved.preuveObjectKey)).toBe(true);
  });

  it("accepte une demande sans preuve", async () => {
    const res = await copyrightForm();

    expect(res.status).toBe(204);
    expect(supportStore.createCopyrightReport).toHaveBeenCalledWith(
      expect.objectContaining({ preuveObjectKey: null, preuveNom: null }),
    );
  });

  it("refuse une preuve qui n'est ni PDF, ni JPG, ni PNG", async () => {
    const res = await copyrightForm(validCopyright, {
      body: Buffer.from("MZ exécutable déguisé"),
      name: "preuve.pdf",
    });

    expect(res.status).toBe(400);
    expect(objects.size).toBe(0);
    expect(supportStore.createCopyrightReport).not.toHaveBeenCalled();
  });

  it("refuse une preuve de plus de 10 Mo avec 413", async () => {
    const big = Buffer.concat([PDF, Buffer.alloc(10 * 1024 * 1024)]);
    const res = await copyrightForm(validCopyright, {
      body: big,
      name: "grosse.pdf",
    });

    expect(res.status).toBe(413);
  });

  it.each([
    ["certification", "false"],
    ["documentUrl", "ftp://exemple.org/doc"],
    ["message", "court"],
    ["email", "pas-un-email"],
  ])("refuse %s = %s", async (field, value) => {
    const res = await copyrightForm({ ...validCopyright, [field]: value });

    expect(res.status).toBe(400);
  });

  it("supprime la preuve si l'enregistrement échoue", async () => {
    supportStore.createCopyrightReport.mockRejectedValue(new Error("base"));

    const res = await copyrightForm(validCopyright, {
      body: PDF,
      name: "preuve.pdf",
    });

    expect(res.status).toBe(500);
    expect(objects.size).toBe(0);
  });
});

describe("/admin/copyright-reports", () => {
  it("est réservé aux administrateurs", async () => {
    const mod = await account("moderateur");

    expect((await request(app).get("/admin/copyright-reports")).status).toBe(
      401,
    );
    expect(
      (
        await request(app)
          .get("/admin/copyright-reports")
          .set("Cookie", mod.cookie)
      ).status,
    ).toBe(403);
  });

  it("liste les demandes filtrées, 10 par page", async () => {
    const admin = await account("admin");
    supportStore.listCopyrightReports.mockResolvedValue({
      items: [reportRow({ preuveObjectKey: "preuves/x.pdf" })],
      total: 1,
    });

    const res = await request(app)
      .get("/admin/copyright-reports?statut=en_attente")
      .set("Cookie", admin.cookie);

    expect(res.status).toBe(200);
    expect(supportStore.listCopyrightReports).toHaveBeenCalledWith(
      "en_attente",
      1,
      10,
    );
    expect(res.body).toMatchObject({ total: 1, page: 1, pageSize: 10 });
    expect(res.body.data[0]).not.toHaveProperty("preuveUrl");
    expect(res.body.data[0]).not.toHaveProperty("message");
  });

  it("donne une URL de preuve signée, valable et limitée dans le temps", async () => {
    const admin = await account("admin");
    const key = "preuves/abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQ.pdf";
    objects.set(key, PDF);
    supportStore.findCopyrightReport.mockResolvedValue(
      reportRow({ preuveObjectKey: key, preuveNom: "preuve.pdf" }),
    );

    const res = await request(app)
      .get("/admin/copyright-reports/4")
      .set("Cookie", admin.cookie);

    expect(res.status).toBe(200);
    const url = new URL(res.body.data.preuveUrl);
    expect(url.pathname).toBe(
      "/files/preuves/abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQ.pdf",
    );

    const file = await request(app).get(`${url.pathname}${url.search}`);
    expect(file.status).toBe(200);
    expect(file.headers["content-type"]).toBe("application/pdf");
    expect(file.headers["cache-control"]).toBe("private, no-store");

    const tampered = new URLSearchParams(url.search);
    tampered.set("expires", String(Number(tampered.get("expires")) + 60));
    expect((await request(app).get(`${url.pathname}?${tampered}`)).status).toBe(
      404,
    );
    expect((await request(app).get(url.pathname)).status).toBe(404);
    expect(
      verifySignedPath(
        url.pathname,
        url.searchParams.get("expires"),
        url.searchParams.get("signature"),
        "secret-de-test",
        new Date(Date.now() + 16 * 60 * 1000),
      ),
    ).toBe(false);
  });

  it("retire le document UL Docs visé", async () => {
    const admin = await account("admin");
    supportStore.findCopyrightReport
      .mockResolvedValueOnce(reportRow())
      .mockResolvedValueOnce(
        reportRow({
          statut: "retiree",
          decision: "retirer",
          raisonDecision: RAISON,
          traitePar: { id: admin.id, nom: "Kossi Agbeko" },
          dateTraitement: new Date("2026-12-15T11:00:00Z"),
        }),
      );

    const res = await request(app)
      .patch("/admin/copyright-reports/4")
      .set("Cookie", admin.cookie)
      .set("Origin", ORIGIN)
      .send({ decision: "retirer", raison: RAISON });

    expect(res.status).toBe(200);
    expect(res.body.data).toMatchObject({
      statut: "retiree",
      decision: "retirer",
      traitePar: { id: admin.id },
    });
    expect(supportStore.decideCopyrightReport).toHaveBeenCalledWith({
      reportId: 4,
      adminId: admin.id,
      decision: "retirer",
      raison: RAISON,
      documentId: 12,
      now: expect.any(Date),
    });
    expect(mailer.sendCopyrightDecisionEmail).toHaveBeenCalledWith(
      "kofi@example.com",
      {
        nomComplet: "Kofi Mensah",
        titreDocument: "Cours d'analyse",
        documentUrl: "http://localhost:3000/documents/12",
        decision: "retirer",
        raison: RAISON,
        contactEmail: "contact@uldocs.tg",
      },
    );
  });

  it("garde la décision même si l'email au demandeur échoue", async () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    mailer.sendCopyrightDecisionEmail.mockRejectedValue(new Error("Brevo HS"));
    const admin = await account("admin");

    const res = await request(app)
      .patch("/admin/copyright-reports/4")
      .set("Cookie", admin.cookie)
      .set("Origin", ORIGIN)
      .send({ decision: "refuser", raison: RAISON });

    expect(res.status).toBe(200);
    expect(supportStore.decideCopyrightReport).toHaveBeenCalledOnce();
  });

  it("répond 404 si le document UL Docs visé n'existe pas", async () => {
    const admin = await account("admin");
    supportStore.documentExists.mockResolvedValue(false);

    const res = await request(app)
      .patch("/admin/copyright-reports/4")
      .set("Cookie", admin.cookie)
      .set("Origin", ORIGIN)
      .send({ decision: "retirer", raison: RAISON });

    expect(res.status).toBe(404);
    expect(supportStore.decideCopyrightReport).not.toHaveBeenCalled();
    expect(mailer.sendCopyrightDecisionEmail).not.toHaveBeenCalled();
  });

  it("refuse sans toucher aux documents", async () => {
    const admin = await account("admin");

    const res = await request(app)
      .patch("/admin/copyright-reports/4")
      .set("Cookie", admin.cookie)
      .set("Origin", ORIGIN)
      .send({ decision: "refuser", raison: RAISON });

    expect(res.status).toBe(200);
    expect(supportStore.documentExists).not.toHaveBeenCalled();
    expect(supportStore.decideCopyrightReport).toHaveBeenCalledWith(
      expect.objectContaining({ decision: "refuser", documentId: null }),
    );
  });

  it("répond 409 ALREADY_PROCESSED à une demande déjà traitée", async () => {
    const admin = await account("admin");
    const decide = () =>
      request(app)
        .patch("/admin/copyright-reports/4")
        .set("Cookie", admin.cookie)
        .set("Origin", ORIGIN)
        .send({ decision: "refuser", raison: RAISON });

    supportStore.findCopyrightReport.mockResolvedValue(
      reportRow({ statut: "refusee" }),
    );
    expect((await decide()).body.code).toBe("ALREADY_PROCESSED");

    // Traitée entre la lecture et l'écriture.
    supportStore.findCopyrightReport.mockResolvedValue(reportRow());
    supportStore.decideCopyrightReport.mockResolvedValue(false);
    const raced = await decide();
    expect(raced.status).toBe(409);
    expect(raced.body.code).toBe("ALREADY_PROCESSED");
    expect(mailer.sendCopyrightDecisionEmail).not.toHaveBeenCalled();
  });

  it("valide la décision et la raison, et répond 404 pour une demande absente", async () => {
    const admin = await account("admin");
    const patch = (body: unknown, id = "4") =>
      request(app)
        .patch(`/admin/copyright-reports/${id}`)
        .set("Cookie", admin.cookie)
        .set("Origin", ORIGIN)
        .send(body as object);

    expect(
      (await patch({ decision: "supprimer", raison: RAISON })).status,
    ).toBe(400);
    expect((await patch({ decision: "refuser", raison: "court" })).status).toBe(
      400,
    );
    supportStore.findCopyrightReport.mockResolvedValue(null);
    expect((await patch({ decision: "refuser", raison: RAISON })).status).toBe(
      404,
    );
    expect(
      (await patch({ decision: "refuser", raison: RAISON }, "abc")).status,
    ).toBe(404);
  });
});

describe("internalDocumentId", () => {
  it.each([
    ["http://localhost:3000/documents/12", 12],
    ["http://localhost:3000/documents/12/", 12],
    ["http://localhost:3000/documents/12?x=1#top", 12],
    ["https://autre-site.org/documents/12", null],
    ["http://localhost:3000/profil/12", null],
    ["http://localhost:3000/documents/abc", null],
    ["pas une url", null],
  ])("%s → %s", (url, expected) => {
    expect(internalDocumentId(url)).toBe(expected);
  });
});
