import request from "supertest";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { makeDocument } from "./helpers/documents.js";
import * as users from "./helpers/fake-auth-store.js";

const documentsStore = vi.hoisted(() => ({
  findDocumentMeta: vi.fn(),
  findDocumentDetail: vi.fn(),
  listPendingDocuments: vi.fn(),
  decidePendingDocument: vi.fn(),
}));

vi.mock(
  "../services/auth-store.js",
  () => import("./helpers/fake-auth-store.js"),
);
vi.mock("../services/mailer.js", () => ({ sendPasswordResetEmail: vi.fn() }));
vi.mock("../services/documents-store.js", () => documentsStore);

const { app } = await import("../app.js");
const { resetRateLimits } = await import("../middleware/rate-limit.js");

const ORIGIN = "http://localhost:3000";
const RAISON = "Fichier illisible, merci de le renvoyer.";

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

function decide(cookie: string, body: Record<string, unknown>, id = "7") {
  return request(app)
    .post(`/moderation/documents/${id}/decision`)
    .set("Cookie", cookie)
    .set("Origin", ORIGIN)
    .send(body);
}

function meta(overrides: Record<string, unknown> = {}) {
  return {
    id: 7,
    uploaderId: 999,
    statut: "en_attente",
    fichierUrl: "documents/x.pdf",
    ...overrides,
  };
}

beforeEach(() => {
  users.resetFakeStore();
  resetRateLimits();

  for (const fn of Object.values(documentsStore)) {
    fn.mockReset();
  }

  documentsStore.findDocumentMeta.mockResolvedValue(meta());
  documentsStore.decidePendingDocument.mockResolvedValue(true);
  documentsStore.listPendingDocuments.mockResolvedValue({
    items: [],
    total: 0,
  });
  documentsStore.findDocumentDetail.mockImplementation(async () =>
    makeDocument({ statut: "valide" }),
  );
});

describe("accès", () => {
  it("exige une session (401) puis un rôle de modération (403)", async () => {
    const student = await account("etudiant");

    expect((await request(app).get("/moderation/documents")).status).toBe(401);
    expect(
      (
        await request(app)
          .get("/moderation/documents")
          .set("Cookie", student.cookie)
      ).status,
    ).toBe(403);
    expect((await decide(student.cookie, { decision: "publier" })).status).toBe(
      403,
    );
    expect(documentsStore.decidePendingDocument).not.toHaveBeenCalled();
  });

  it("refuse une décision venant d'une autre origine (CSRF)", async () => {
    const mod = await account("moderateur");
    const res = await request(app)
      .post("/moderation/documents/7/decision")
      .set("Cookie", mod.cookie)
      .set("Origin", "https://evil.example")
      .send({ decision: "publier" });

    expect(res.status).toBe(403);
    expect(documentsStore.decidePendingDocument).not.toHaveBeenCalled();
  });
});

describe("GET /moderation/documents", () => {
  it("liste la file avec la pagination par défaut", async () => {
    const mod = await account("moderateur");
    documentsStore.listPendingDocuments.mockResolvedValue({
      items: [{ id: 7 }],
      total: 1,
    });

    const res = await request(app)
      .get("/moderation/documents")
      .set("Cookie", mod.cookie);

    expect(res.status).toBe(200);
    expect(res.body).toEqual({
      ok: true,
      data: [{ id: 7 }],
      total: 1,
      page: 1,
      pageSize: 10,
    });
    expect(documentsStore.listPendingDocuments).toHaveBeenCalledWith(
      { page: 1, pageSize: 10 },
      mod.id,
    );
  });

  it("plafonne pageSize à 50 et refuse une page invalide", async () => {
    const admin = await account("admin");

    const capped = await request(app)
      .get("/moderation/documents?page=2&pageSize=500")
      .set("Cookie", admin.cookie);
    expect(capped.status).toBe(200);
    expect(documentsStore.listPendingDocuments).toHaveBeenCalledWith(
      { page: 2, pageSize: 50 },
      admin.id,
    );

    const invalid = await request(app)
      .get("/moderation/documents?page=0")
      .set("Cookie", admin.cookie);
    expect(invalid.status).toBe(400);
    expect(invalid.body.code).toBe("VALIDATION_ERROR");
  });
});

describe("POST /moderation/documents/:id/decision", () => {
  it("publie un document sans raison", async () => {
    const mod = await account("moderateur");
    const res = await decide(mod.cookie, { decision: "publier" });

    expect(res.status).toBe(200);
    expect(res.body.data.statut).toBe("valide");
    expect(documentsStore.decidePendingDocument).toHaveBeenCalledWith(
      expect.objectContaining({
        documentId: 7,
        moderatorId: mod.id,
        decision: "publier",
        raison: null,
      }),
    );
    expect(documentsStore.findDocumentDetail).toHaveBeenCalledWith(7, mod.id);
  });

  it("refuse un document avec une raison nettoyée", async () => {
    const mod = await account("moderateur");
    documentsStore.findDocumentDetail.mockResolvedValue(
      makeDocument({ statut: "retire" }),
    );

    const res = await decide(mod.cookie, {
      decision: "refuser",
      raison: `  ${RAISON}  `,
    });

    expect(res.status).toBe(200);
    expect(res.body.data.statut).toBe("retire");
    expect(documentsStore.decidePendingDocument).toHaveBeenCalledWith(
      expect.objectContaining({ decision: "refuser", raison: RAISON }),
    );
  });

  it("exige une raison de 10 à 1000 caractères pour refuser", async () => {
    const mod = await account("moderateur");

    for (const body of [
      { decision: "refuser" },
      { decision: "refuser", raison: "" },
      { decision: "refuser", raison: "     court     " },
      { decision: "refuser", raison: "x".repeat(1001) },
      { decision: "publier", raison: "court" },
      { decision: "valider" },
      {},
    ]) {
      const res = await decide(mod.cookie, body);
      expect(res.status, JSON.stringify(body)).toBe(400);
      expect(res.body.code).toBe("VALIDATION_ERROR");
    }

    expect(documentsStore.decidePendingDocument).not.toHaveBeenCalled();
    expect(
      (
        await decide(mod.cookie, {
          decision: "refuser",
          raison: "x".repeat(10),
        })
      ).status,
    ).toBe(200);
  });

  it("répond 404 pour un id invalide ou un document absent", async () => {
    const mod = await account("moderateur");

    expect(
      (await decide(mod.cookie, { decision: "publier" }, "abc")).status,
    ).toBe(404);
    expect(
      (await decide(mod.cookie, { decision: "publier" }, "0")).status,
    ).toBe(404);

    documentsStore.findDocumentMeta.mockResolvedValue(null);
    const res = await decide(mod.cookie, { decision: "publier" });
    expect(res.status).toBe(404);
    expect(res.body.code).toBe("NOT_FOUND");
    expect(documentsStore.decidePendingDocument).not.toHaveBeenCalled();
  });

  it("répond 409 ALREADY_PROCESSED si le document n'est plus en attente", async () => {
    const mod = await account("moderateur");
    documentsStore.findDocumentMeta.mockResolvedValue(
      meta({ statut: "valide" }),
    );

    const res = await decide(mod.cookie, { decision: "publier" });

    expect(res.status).toBe(409);
    expect(res.body.code).toBe("ALREADY_PROCESSED");
    expect(documentsStore.decidePendingDocument).not.toHaveBeenCalled();
  });

  it("répond 409 ALREADY_PROCESSED quand une décision concurrente gagne", async () => {
    const mod = await account("moderateur");
    documentsStore.decidePendingDocument.mockResolvedValue(false);

    const res = await decide(mod.cookie, {
      decision: "refuser",
      raison: RAISON,
    });

    expect(res.status).toBe(409);
    expect(res.body.code).toBe("ALREADY_PROCESSED");
    expect(documentsStore.findDocumentDetail).not.toHaveBeenCalled();
  });

  it("interdit à un modérateur de décider sur son propre document", async () => {
    const mod = await account("moderateur");
    documentsStore.findDocumentMeta.mockResolvedValue(
      meta({ uploaderId: mod.id }),
    );

    const res = await decide(mod.cookie, { decision: "publier" });

    expect(res.status).toBe(403);
    expect(res.body.code).toBe("FORBIDDEN");
    expect(documentsStore.decidePendingDocument).not.toHaveBeenCalled();
  });

  it("autorise un administrateur à décider sur son propre document", async () => {
    const admin = await account("admin");
    documentsStore.findDocumentMeta.mockResolvedValue(
      meta({ uploaderId: admin.id }),
    );

    const res = await decide(admin.cookie, { decision: "publier" });

    expect(res.status).toBe(200);
    expect(documentsStore.decidePendingDocument).toHaveBeenCalledOnce();
  });
});
