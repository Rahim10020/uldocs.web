import { PassThrough } from "node:stream";
import sharp from "sharp";
import request from "supertest";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { makeDocument } from "./helpers/documents.js";
import * as users from "./helpers/fake-auth-store.js";

const docs = vi.hoisted(() => ({
  findDocumentMeta: vi.fn(),
  findDocumentDetail: vi.fn(),
  searchDocuments: vi.fn(),
  listUploaderDocuments: vi.fn(),
  listFavoriteDocuments: vi.fn(),
  ueExists: vi.fn(),
  enseignantExists: vi.fn(),
  createDocument: vi.fn(),
  updateDocument: vi.fn(),
  softDeleteDocument: vi.fn(),
  incrementViews: vi.fn(),
  recordDownload: vi.fn(),
  setFavorite: vi.fn(),
  setReaction: vi.fn(),
  hasPendingReport: vi.fn(),
  createReport: vi.fn(),
  findFileAccess: vi.fn(),
  publicUserExists: vi.fn(),
  getPublicProfile: vi.fn(),
}));
const settings = vi.hoisted(() => ({ current: {} as Record<string, unknown> }));
const objects = vi.hoisted(() => new Map<string, Buffer>());

vi.mock(
  "../services/auth-store.js",
  () => import("./helpers/fake-auth-store.js"),
);
vi.mock("../services/mailer.js", () => ({ sendPasswordResetEmail: vi.fn() }));
vi.mock("../services/documents-store.js", () => docs);
vi.mock("../services/settings-service.js", async (importOriginal) => {
  const original =
    await importOriginal<typeof import("../services/settings-service.js")>();
  return {
    ...original,
    getSettings: vi.fn(async () => ({
      ...original.DEFAULT_SETTINGS,
      ...settings.current,
    })),
  };
});
vi.mock("../services/storage.js", () => ({
  putObject: vi.fn(async (key: string, body: Buffer) => {
    objects.set(key, body);
  }),
  deleteObjectQuietly: vi.fn(async (key: string) => {
    objects.delete(key);
  }),
  streamObject: vi.fn(async (key: string) => {
    const body = objects.get(key);

    if (!body) {
      return null;
    }

    const stream = new PassThrough();
    stream.end(body);
    return { stream, size: body.length };
  }),
}));

const { app } = await import("../app.js");
const { resetRateLimits } = await import("../middleware/rate-limit.js");

const ORIGIN = "http://localhost:3000";
const PDF = Buffer.from("%PDF-1.7\n1 0 obj\n<<>>\nendobj\n%%EOF");

type Account = { cookie: string; id: number };

async function account(
  email = "kossi@example.com",
  role: "etudiant" | "moderateur" | "admin" = "etudiant",
): Promise<Account> {
  const res = await request(app).post("/auth/register").send({
    nom: "Kossi Agbeko",
    email,
    motDePasse: "motdepasse-solide",
  });
  const header = res.headers["set-cookie"] as unknown as string[];
  users.patchUser(res.body.data.id, { role });
  return { cookie: header[0].split(";")[0], id: res.body.data.id };
}

function meta(overrides: Record<string, unknown> = {}) {
  return {
    id: 7,
    uploaderId: 999,
    statut: "valide",
    fichierUrl: `documents/${"a".repeat(43)}.pdf`,
    ...overrides,
  };
}

function upload(
  cookie: string,
  file: Buffer,
  fields: Record<string, string> = {},
  filename = "cours.pdf",
) {
  const req = request(app)
    .post("/documents")
    .set("Cookie", cookie)
    .set("Origin", ORIGIN);

  for (const [name, value] of Object.entries({
    titre: "Cours de Droit Civil",
    type: "cours",
    ueId: "5",
    anneeAcademique: "2025-2026",
    certification: "true",
    ...fields,
  })) {
    req.field(name, value);
  }

  return req.attach("fichier", file, { filename });
}

beforeEach(() => {
  users.resetFakeStore();
  resetRateLimits();
  objects.clear();
  settings.current = {};

  for (const fn of Object.values(docs)) {
    fn.mockReset();
  }

  docs.ueExists.mockResolvedValue(true);
  docs.enseignantExists.mockResolvedValue(true);
  docs.createDocument.mockResolvedValue(7);
  docs.findDocumentDetail.mockResolvedValue(makeDocument());
  docs.findDocumentMeta.mockResolvedValue(meta());
  docs.searchDocuments.mockResolvedValue({ items: [], total: 0 });
  docs.listUploaderDocuments.mockResolvedValue({ items: [], total: 0 });
  docs.listFavoriteDocuments.mockResolvedValue({ items: [], total: 0 });
  docs.softDeleteDocument.mockResolvedValue(true);
  docs.hasPendingReport.mockResolvedValue(false);
});

describe("GET /documents (recherche publique)", () => {
  it("trie par date sans recherche et par pertinence avec `q`", async () => {
    await request(app).get("/documents");
    await request(app).get("/documents?q=droit%20civil&type=annale");

    expect(docs.searchDocuments).toHaveBeenNthCalledWith(
      1,
      { tri: "recent" },
      { page: 1, pageSize: 20 },
      null,
    );
    expect(docs.searchDocuments.mock.calls[1]?.[0]).toEqual({
      q: "droit civil",
      type: "annale",
      tri: "pertinence",
    });
  });

  it("renvoie la pagination du contrat et plafonne pageSize à 50", async () => {
    docs.searchDocuments.mockResolvedValue({
      items: [makeDocument()],
      total: 61,
    });

    const res = await request(app).get("/documents?page=2&pageSize=500");

    expect(res.status).toBe(200);
    expect(res.body).toMatchObject({
      ok: true,
      total: 61,
      page: 2,
      pageSize: 50,
    });
    expect(res.body.data).toHaveLength(1);
  });

  it("ignore les filtres vides", async () => {
    await request(app).get("/documents?q=&faculteId=&tri=");

    expect(docs.searchDocuments.mock.calls[0]?.[0]).toEqual({ tri: "recent" });
  });

  it.each([
    "type=memoire",
    "format=zip",
    "tri=hasard",
    "faculteId=abc",
    "page=0",
    "anneeAcademique=2024-2026",
  ])("refuse %s (400)", async (query) => {
    const res = await request(app).get(`/documents?${query}`);

    expect(res.status).toBe(400);
    expect(res.body.code).toBe("VALIDATION_ERROR");
  });
});

describe("GET /documents/:id", () => {
  it("renvoie 404 pour un identifiant non numérique ou inconnu", async () => {
    docs.findDocumentDetail.mockResolvedValue(null);

    expect((await request(app).get("/documents/abc")).status).toBe(404);
    expect((await request(app).get("/documents/42")).status).toBe(404);
  });

  it("compte une vue pour un visiteur", async () => {
    const res = await request(app).get("/documents/7");

    expect(res.status).toBe(200);
    expect(res.body.data.nbVues).toBe(11);
    expect(docs.incrementViews).toHaveBeenCalledWith(7);
  });

  it("ne compte pas la consultation de son propre document", async () => {
    const me = await account();
    docs.findDocumentDetail.mockResolvedValue(
      makeDocument({ uploader: { id: me.id, nom: "Kossi Agbeko" } }),
    );

    await request(app).get("/documents/7").set("Cookie", me.cookie);

    expect(docs.incrementViews).not.toHaveBeenCalled();
  });

  it("cache un document en attente aux visiteurs, pas à l'auteur ni aux modérateurs", async () => {
    const author = await account();
    const moderator = await account("modo@example.com", "moderateur");
    docs.findDocumentDetail.mockResolvedValue(
      makeDocument({
        statut: "en_attente",
        uploader: { id: author.id, nom: "Kossi Agbeko" },
      }),
    );

    expect((await request(app).get("/documents/7")).status).toBe(404);
    expect(
      (await request(app).get("/documents/7").set("Cookie", author.cookie))
        .status,
    ).toBe(200);
    expect(
      (await request(app).get("/documents/7").set("Cookie", moderator.cookie))
        .status,
    ).toBe(200);
  });
});

describe("listes personnelles", () => {
  it("exigent une session", async () => {
    expect((await request(app).get("/documents/mine")).status).toBe(401);
    expect((await request(app).get("/documents/favorites")).status).toBe(401);
    expect((await request(app).get("/users/me/documents")).status).toBe(401);
  });

  it("/documents/mine et /users/me/documents listent tous les statuts de l'auteur", async () => {
    const me = await account();

    await request(app).get("/documents/mine?page=2").set("Cookie", me.cookie);
    await request(app).get("/users/me/documents").set("Cookie", me.cookie);

    expect(docs.listUploaderDocuments).toHaveBeenNthCalledWith(
      1,
      me.id,
      false,
      { page: 2, pageSize: 20 },
      me.id,
    );
    expect(docs.listUploaderDocuments).toHaveBeenCalledTimes(2);
  });
});

describe("POST /documents (upload)", () => {
  it("exige une session", async () => {
    const res = await request(app)
      .post("/documents")
      .set("Origin", ORIGIN)
      .attach("fichier", PDF, "cours.pdf");

    expect(res.status).toBe(401);
  });

  it("crée un document en attente quand la validation manuelle est active", async () => {
    settings.current = { manualDocumentValidation: true };
    const me = await account();

    const res = await upload(me.cookie, PDF, { nbPages: "12" });

    expect(res.status).toBe(201);
    expect(res.body.data.id).toBe(7);
    const created = docs.createDocument.mock.calls[0]?.[0];
    expect(created).toMatchObject({
      titre: "Cours de Droit Civil",
      type: "cours",
      ueId: 5,
      anneeAcademique: "2025-2026",
      format: "pdf",
      nbPages: 12,
      langue: "fr",
      uploaderId: me.id,
      statut: "en_attente",
      tailleKo: 1,
      description: null,
      enseignantId: null,
    });
    expect(created.fichierUrl).toMatch(/^documents\/[A-Za-z0-9_-]{43}\.pdf$/);
    expect(objects.has(created.fichierUrl)).toBe(true);
  });

  it("publie directement par défaut (validation manuelle inactive) ; une image compte une page", async () => {
    const me = await account();
    const png = await sharp({
      create: { width: 8, height: 8, channels: 3, background: "#fff" },
    })
      .png()
      .toBuffer();

    const res = await upload(me.cookie, png, {}, "photo.png");

    expect(res.status).toBe(201);
    expect(docs.createDocument.mock.calls[0]?.[0]).toMatchObject({
      statut: "valide",
      format: "image",
      nbPages: 1,
    });
  });

  it("vérifie le format sur le contenu : un texte renommé en .pdf est refusé", async () => {
    const me = await account();

    const res = await upload(me.cookie, Buffer.from("bonjour"), {}, "faux.pdf");

    expect(res.status).toBe(400);
    expect(res.body.error).toBe("Format de fichier non accepté.");
    expect(objects.size).toBe(0);
  });

  it("applique les formats autorisés de la configuration", async () => {
    settings.current = { allowedFormats: ["image"] };
    const me = await account();

    const res = await upload(me.cookie, PDF);

    expect(res.status).toBe(400);
  });

  it("applique la taille maximale de la configuration (413)", async () => {
    settings.current = { maxUploadSizeMb: 1 };
    const me = await account();
    const big = Buffer.concat([PDF, Buffer.alloc(1024 * 1024)]);

    const res = await upload(me.cookie, big);

    expect(res.status).toBe(413);
    expect(res.body).toMatchObject({
      code: "PAYLOAD_TOO_LARGE",
      error: "Le fichier dépasse la taille maximale de 1 Mo.",
    });
  });

  it.each([
    [{ certification: "false" }, "La certification est obligatoire."],
    [{ anneeAcademique: "2025-2027" }, undefined],
    [{ type: "memoire" }, "Type de document invalide."],
    [{ titre: "   " }, "Le titre est obligatoire."],
    [{ ueId: "abc" }, "UE invalide."],
  ])("refuse %j (400)", async (fields, message) => {
    const me = await account();

    const res = await upload(me.cookie, PDF, fields);

    expect(res.status).toBe(400);
    if (message) {
      expect(res.body.error).toBe(message);
    }
    expect(docs.createDocument).not.toHaveBeenCalled();
  });

  it("refuse une UE inconnue sans rien stocker", async () => {
    docs.ueExists.mockResolvedValue(false);
    const me = await account();

    const res = await upload(me.cookie, PDF);

    expect(res.status).toBe(400);
    expect(objects.size).toBe(0);
  });

  it("refuse un envoi sans fichier", async () => {
    const me = await account();

    const res = await request(app)
      .post("/documents")
      .set("Cookie", me.cookie)
      .set("Origin", ORIGIN)
      .field("titre", "Cours")
      .field("type", "cours")
      .field("ueId", "5")
      .field("anneeAcademique", "2025-2026")
      .field("certification", "true");

    expect(res.status).toBe(400);
    expect(res.body.error).toBe("Fichier manquant.");
  });

  it("efface le fichier stocké si l'écriture en base échoue", async () => {
    docs.createDocument.mockRejectedValue(new Error("base indisponible"));
    const me = await account();
    vi.spyOn(console, "error").mockImplementation(() => {});

    const res = await upload(me.cookie, PDF);

    expect(res.status).toBe(500);
    expect(objects.size).toBe(0);
  });
});

describe("PATCH et DELETE /documents/:id", () => {
  it("sont réservés à l'auteur ou à un administrateur", async () => {
    const other = await account();

    const patch = await request(app)
      .patch("/documents/7")
      .set("Cookie", other.cookie)
      .set("Origin", ORIGIN)
      .send({ titre: "Nouveau titre" });
    const del = await request(app)
      .delete("/documents/7")
      .set("Cookie", other.cookie)
      .set("Origin", ORIGIN);

    expect(patch.status).toBe(403);
    expect(del.status).toBe(403);
    expect(docs.updateDocument).not.toHaveBeenCalled();
    expect(docs.softDeleteDocument).not.toHaveBeenCalled();
  });

  it("l'auteur modifie ses métadonnées", async () => {
    const me = await account();
    docs.findDocumentMeta.mockResolvedValue(meta({ uploaderId: me.id }));

    const res = await request(app)
      .patch("/documents/7")
      .set("Cookie", me.cookie)
      .set("Origin", ORIGIN)
      .send({ titre: "  Nouveau titre ", description: null, nbPages: 3 });

    expect(res.status).toBe(200);
    expect(docs.updateDocument).toHaveBeenCalledWith(
      7,
      { titre: "Nouveau titre", description: null, nbPages: 3 },
      me.id,
      expect.any(Date),
    );
  });

  it("un administrateur peut supprimer le document d'un autre", async () => {
    const admin = await account("admin@example.com", "admin");

    const res = await request(app)
      .delete("/documents/7")
      .set("Cookie", admin.cookie)
      .set("Origin", ORIGIN);

    expect(res.status).toBe(204);
    expect(docs.softDeleteDocument).toHaveBeenCalledWith(
      7,
      admin.id,
      expect.any(Date),
    );
  });

  it("une seconde suppression renvoie 404", async () => {
    const me = await account();
    docs.findDocumentMeta.mockResolvedValue(null);

    const res = await request(app)
      .delete("/documents/7")
      .set("Cookie", me.cookie)
      .set("Origin", ORIGIN);

    expect(res.status).toBe(404);
  });

  it("refuse une UE inconnue ou un champ invalide (400)", async () => {
    const me = await account();
    docs.findDocumentMeta.mockResolvedValue(meta({ uploaderId: me.id }));
    docs.ueExists.mockResolvedValue(false);

    const unknownUe = await request(app)
      .patch("/documents/7")
      .set("Cookie", me.cookie)
      .set("Origin", ORIGIN)
      .send({ ueId: 404 });
    const badType = await request(app)
      .patch("/documents/7")
      .set("Cookie", me.cookie)
      .set("Origin", ORIGIN)
      .send({ type: "memoire" });

    expect(unknownUe.status).toBe(400);
    expect(badType.status).toBe(400);
  });
});

describe("interactions", () => {
  it("exigent une session", async () => {
    const calls = [
      request(app).post("/documents/7/download"),
      request(app).post("/documents/7/favorite"),
      request(app).put("/documents/7/reaction").send({ valeur: "utile" }),
      request(app).post("/documents/7/report").send({ motif: "erreur" }),
    ];

    for (const call of calls) {
      expect((await call.set("Origin", ORIGIN)).status).toBe(401);
    }
  });

  it("le téléchargement est enregistré et renvoie l'URL de téléchargement", async () => {
    const me = await account();

    const res = await request(app)
      .post("/documents/7/download")
      .set("Cookie", me.cookie)
      .set("Origin", ORIGIN);

    expect(res.status).toBe(200);
    expect(res.body.data.url).toBe(
      `http://localhost:4000/files/download/documents/${"a".repeat(43)}.pdf`,
    );
    expect(docs.recordDownload).toHaveBeenCalledWith(
      7,
      me.id,
      expect.any(String),
    );
  });

  it("un document non visible renvoie 404 sans rien enregistrer", async () => {
    const me = await account();
    docs.findDocumentMeta.mockResolvedValue(meta({ statut: "en_attente" }));

    const res = await request(app)
      .post("/documents/7/download")
      .set("Cookie", me.cookie)
      .set("Origin", ORIGIN);

    expect(res.status).toBe(404);
    expect(docs.recordDownload).not.toHaveBeenCalled();
  });

  it("les favoris sont idempotents", async () => {
    const me = await account();

    for (const method of ["post", "post", "delete"] as const) {
      const res = await request(app)
        [method]("/documents/7/favorite")
        .set("Cookie", me.cookie)
        .set("Origin", ORIGIN);
      expect(res.status).toBe(204);
    }

    expect(docs.setFavorite.mock.calls).toEqual([
      [me.id, 7, true],
      [me.id, 7, true],
      [me.id, 7, false],
    ]);
  });

  it("la réaction accepte utile, inutile ou null", async () => {
    const me = await account();
    docs.setReaction.mockResolvedValue({
      votesUtiles: 1,
      votesInutiles: 0,
      voteUtilisateur: "utile",
    });

    const ok = await request(app)
      .put("/documents/7/reaction")
      .set("Cookie", me.cookie)
      .set("Origin", ORIGIN)
      .send({ valeur: "utile" });
    const bad = await request(app)
      .put("/documents/7/reaction")
      .set("Cookie", me.cookie)
      .set("Origin", ORIGIN)
      .send({ valeur: "bof" });

    expect(ok.body.data.voteUtilisateur).toBe("utile");
    expect(bad.status).toBe(400);
  });

  describe("signalement", () => {
    function report(cookie: string, body: Record<string, unknown>) {
      return request(app)
        .post("/documents/7/report")
        .set("Cookie", cookie)
        .set("Origin", ORIGIN)
        .send(body);
    }

    it("crée un signalement ouvert", async () => {
      const me = await account();
      docs.createReport.mockResolvedValue({ id: 1, statut: "ouvert" });

      const res = await report(me.cookie, {
        motif: "erreur",
        commentaire: "  La page 3 manque. ",
      });

      expect(res.status).toBe(201);
      expect(docs.createReport).toHaveBeenCalledWith({
        documentId: 7,
        signaleurId: me.id,
        motif: "erreur",
        commentaire: "La page 3 manque.",
      });
    });

    it("refuse le droit d'auteur, réservé au formulaire de retrait", async () => {
      const me = await account();

      const res = await report(me.cookie, { motif: "droit_auteur" });

      expect(res.status).toBe(400);
      expect(res.body.error).toBe(
        "Utilise le formulaire dédié aux demandes de retrait.",
      );
    });

    it("refuse de signaler son propre document (403)", async () => {
      const me = await account();
      docs.findDocumentMeta.mockResolvedValue(meta({ uploaderId: me.id }));

      expect((await report(me.cookie, { motif: "erreur" })).status).toBe(403);
    });

    it("refuse un second signalement encore en cours d'examen (409)", async () => {
      const me = await account();
      docs.hasPendingReport.mockResolvedValue(true);

      const res = await report(me.cookie, { motif: "erreur" });

      expect(res.status).toBe(409);
      expect(docs.createReport).not.toHaveBeenCalled();
    });
  });
});

describe("GET /files", () => {
  const key = `documents/${"b".repeat(43)}.pdf`;

  it("sert l'aperçu d'un document, en ligne", async () => {
    objects.set(key, PDF);
    docs.findFileAccess.mockResolvedValue({
      titre: "Résumé d'économie",
      format: "pdf",
      statut: "valide",
    });

    const res = await request(app).get(`/files/${key}`);

    expect(res.status).toBe(200);
    expect(res.headers["content-type"]).toBe("application/pdf");
    expect(res.headers["content-disposition"]).toBe(
      "inline; filename=\"Resume d'economie.pdf\"; filename*=UTF-8''R%C3%A9sum%C3%A9%20d'%C3%A9conomie.pdf",
    );
    expect(res.headers["cross-origin-resource-policy"]).toBe("cross-origin");
    expect(Buffer.from(res.body).equals(PDF)).toBe(true);
  });

  it("propose le fichier en pièce jointe pour le téléchargement", async () => {
    objects.set(key, PDF);
    docs.findFileAccess.mockResolvedValue({
      titre: "Cours",
      format: "pdf",
      statut: "valide",
    });

    const res = await request(app).get(`/files/download/${key}`);

    expect(res.headers["content-disposition"]).toMatch(/^attachment;/);
  });

  it("ne sert ni un document retiré, ni un supprimé, ni un nom invalide", async () => {
    objects.set(key, PDF);
    docs.findFileAccess.mockResolvedValueOnce({
      titre: "Cours",
      format: "pdf",
      statut: "retire",
    });
    docs.findFileAccess.mockResolvedValueOnce(null);

    expect((await request(app).get(`/files/${key}`)).status).toBe(404);
    expect((await request(app).get(`/files/${key}`)).status).toBe(404);
    expect(
      (await request(app).get("/files/documents/..%2F..%2F.env")).status,
    ).toBe(404);
  });
});

describe("profil public", () => {
  it("renvoie 404 pour un compte inconnu, supprimé ou un id invalide", async () => {
    docs.getPublicProfile.mockResolvedValue(null);
    docs.publicUserExists.mockResolvedValue(false);

    expect((await request(app).get("/users/42")).status).toBe(404);
    expect((await request(app).get("/users/abc")).status).toBe(404);
    expect((await request(app).get("/users/42/documents")).status).toBe(404);
  });

  it("expose l'URL de l'avatar et aucune donnée privée", async () => {
    docs.getPublicProfile.mockResolvedValue({
      id: 4,
      nom: "Ama Mensah",
      avatarKey: `avatars/${"c".repeat(43)}.webp`,
      faculteId: 1,
      filiereId: null,
      niveauId: null,
      points: 30,
      stats: { documents: 2, views: 40, downloads: 5 },
      rank: { position: 1, totalContributors: 3 },
    });

    const res = await request(app).get("/users/4");

    expect(res.status).toBe(200);
    expect(res.body.data.avatarUrl).toBe(
      `http://localhost:4000/avatars/${"c".repeat(43)}.webp`,
    );
    expect(res.body.data).not.toHaveProperty("avatarKey");
    expect(res.body.data).not.toHaveProperty("email");
  });

  it("ne liste que les documents validés de l'auteur", async () => {
    docs.publicUserExists.mockResolvedValue(true);

    await request(app).get("/users/4/documents?pageSize=5");

    expect(docs.listUploaderDocuments).toHaveBeenCalledWith(
      4,
      true,
      { page: 1, pageSize: 5 },
      null,
    );
  });
});
