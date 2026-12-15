import request from "supertest";
import { beforeEach, describe, expect, it, vi } from "vitest";
import * as users from "./helpers/fake-auth-store.js";

const store = vi.hoisted(() => {
  class DuplicateError extends Error {}
  class BlockedError extends Error {}
  return {
    DuplicateError,
    BlockedError,
    loadAdminTree: vi.fn(),
    findFaculte: vi.fn(),
    findFiliere: vi.fn(),
    findNiveau: vi.fn(),
    findSemestre: vi.fn(),
    findUe: vi.fn(),
    faculteTaken: vi.fn(),
    filiereNameTaken: vi.fn(),
    niveauTaken: vi.fn(),
    semestreTaken: vi.fn(),
    ueNameTaken: vi.fn(),
    faculteBlockers: vi.fn(),
    filiereBlockers: vi.fn(),
    niveauBlockers: vi.fn(),
    semestreBlockers: vi.fn(),
    ueBlockers: vi.fn(),
    createFaculte: vi.fn(),
    updateFaculte: vi.fn(),
    deleteFacultes: vi.fn(),
    createFiliere: vi.fn(),
    updateFiliere: vi.fn(),
    createNiveau: vi.fn(),
    updateNiveau: vi.fn(),
    createSemestre: vi.fn(),
    updateSemestre: vi.fn(),
    createUe: vi.fn(),
    updateUe: vi.fn(),
    deleteNode: vi.fn(),
  };
});

vi.mock(
  "../services/auth-store.js",
  () => import("./helpers/fake-auth-store.js"),
);
vi.mock("../services/mailer.js", () => ({ sendPasswordResetEmail: vi.fn() }));
vi.mock("../services/admin-academic-store.js", () => store);

const { app } = await import("../app.js");
const { resetRateLimits } = await import("../middleware/rate-limit.js");

const ORIGIN = "http://localhost:3000";

const TREE = [
  {
    id: 1,
    nom: "Faculté de Droit",
    code: "FDD",
    categorie: "faculte",
    description: null,
    createdAt: "2026-01-01T00:00:00.000Z",
    nbDocuments: 3,
    nbUtilisateurs: 2,
    filieres: [
      {
        id: 10,
        nom: "Droit privé",
        code: null,
        faculteId: 1,
        createdAt: "2026-01-01T00:00:00.000Z",
        nbDocuments: 3,
        nbUtilisateurs: 2,
        niveaux: [
          {
            id: 100,
            nom: "L1",
            ordre: 1,
            filiereId: 10,
            nbDocuments: 3,
            nbUtilisateurs: 2,
            semestres: [
              {
                id: 1000,
                nom: "S1",
                ordre: 1,
                niveauId: 100,
                nbDocuments: 3,
                nbUtilisateurs: 0,
                ues: [
                  {
                    id: 5,
                    nom: "Droit civil",
                    code: null,
                    aliases: null,
                    semestreId: 1000,
                    createdAt: "2026-01-01T00:00:00.000Z",
                    nbDocuments: 3,
                  },
                ],
              },
            ],
          },
        ],
      },
    ],
  },
];

let cookie = "";

async function adminCookie(role: "admin" | "moderateur" = "admin") {
  const res = await request(app)
    .post("/auth/register")
    .send({
      nom: "Admin",
      email: `${role}@example.com`,
      motDePasse: "motdepasse-solide",
    });
  users.patchUser(res.body.data.id, { role });
  return (res.headers["set-cookie"] as unknown as string[])[0].split(";")[0];
}

const send = (
  method: "post" | "patch" | "delete",
  path: string,
  body?: object,
) =>
  request(app)
    [method](`/admin/academic${path}`)
    .set("Cookie", cookie)
    .set("Origin", ORIGIN)
    .send(body);

beforeEach(async () => {
  users.resetFakeStore();
  resetRateLimits();

  for (const fn of Object.values(store)) {
    if (typeof fn === "function" && "mockReset" in fn) {
      fn.mockReset();
    }
  }

  store.loadAdminTree.mockResolvedValue(TREE);
  store.findFaculte.mockResolvedValue({ id: 1, nom: "Faculté de Droit" });
  store.findFiliere.mockResolvedValue({ id: 10, faculteId: 1 });
  store.findNiveau.mockResolvedValue({ id: 100, nom: "L1", filiereId: 10 });
  store.findSemestre.mockResolvedValue({ id: 1000, nom: "S1", niveauId: 100 });
  store.findUe.mockResolvedValue({ id: 5, semestreId: 1000 });
  for (const fn of [
    store.faculteTaken,
    store.filiereNameTaken,
    store.niveauTaken,
    store.semestreTaken,
    store.ueNameTaken,
  ]) {
    fn.mockResolvedValue(false);
  }
  store.faculteBlockers.mockResolvedValue({
    filieres: 0,
    utilisateurs: 0,
    enseignants: 0,
  });
  store.filiereBlockers.mockResolvedValue({ niveaux: 0, utilisateurs: 0 });
  store.niveauBlockers.mockResolvedValue({ semestres: 0, utilisateurs: 0 });
  store.semestreBlockers.mockResolvedValue({ ues: 0 });
  store.ueBlockers.mockResolvedValue({ documents: 0 });
  store.createFaculte.mockResolvedValue(1);
  store.createFiliere.mockResolvedValue(10);
  store.createNiveau.mockResolvedValue(100);
  store.createSemestre.mockResolvedValue(1000);
  store.createUe.mockResolvedValue(5);

  cookie = await adminCookie();
});

describe("/admin/academic", () => {
  it("est réservé aux administrateurs", async () => {
    const mod = await adminCookie("moderateur");
    const res = await request(app)
      .get("/admin/academic/tree")
      .set("Cookie", mod);
    expect(res.status).toBe(403);
  });

  it("renvoie l'arbre avec ses compteurs", async () => {
    const res = await request(app)
      .get("/admin/academic/tree")
      .set("Cookie", cookie);
    expect(res.status).toBe(200);
    expect(res.body.data[0].nbDocuments).toBe(3);
  });

  it("crée une structure et renvoie son nœud (201)", async () => {
    const res = await send("post", "/facultes", {
      nom: "  Faculté de Droit ",
      code: "FDD",
      categorie: "faculte",
      description: "",
    });
    expect(res.status).toBe(201);
    expect(res.body.data.id).toBe(1);
    expect(store.createFaculte).toHaveBeenCalledWith({
      nom: "Faculté de Droit",
      code: "FDD",
      categorie: "faculte",
      description: null,
    });
  });

  it("refuse un nom ou un code déjà pris (400)", async () => {
    store.faculteTaken.mockImplementation(
      async (field: string) => field === "code",
    );
    const res = await send("post", "/facultes", {
      nom: "Nouvelle",
      code: "FDD",
      categorie: "ecole",
    });
    expect(res.status).toBe(400);
    expect(res.body.code).toBe("VALIDATION_ERROR");
    expect(store.createFaculte).not.toHaveBeenCalled();
  });

  it("traduit une collision d'unicité concurrente en 400", async () => {
    store.createUe.mockRejectedValue(new store.DuplicateError());
    const res = await send("post", "/semestres/1000/ues", {
      nom: "Droit civil",
    });
    expect(res.status).toBe(400);
  });

  it("refuse un payload invalide (400)", async () => {
    for (const [path, body] of [
      ["/facultes", { nom: "X", categorie: "faculte" }],
      ["/facultes", { nom: "X", code: "Y", categorie: "universite" }],
      ["/facultes/1/filieres", { nom: "X", niveaux: ["L1", "L1"] }],
      ["/filieres/10/niveaux", { nom: "L7" }],
      ["/niveaux/100/semestres", { nom: "S1", ordre: 0 }],
      ["/semestres/1000/ues", { nom: "" }],
    ] as const) {
      const res = await send("post", path, body);
      expect(res.status, `${path} ${JSON.stringify(body)}`).toBe(400);
    }
    expect((await send("patch", "/ues/5", {})).status).toBe(400);
    expect((await send("patch", "/ues/5", { semestreId: 2 })).status).toBe(400);
  });

  it("répond 404 si le parent ou le nœud n'existe pas", async () => {
    store.findFaculte.mockResolvedValue(null);
    expect(
      (await send("post", "/facultes/9/filieres", { nom: "Droit public" }))
        .status,
    ).toBe(404);
    store.findUe.mockResolvedValue(null);
    expect((await send("patch", "/ues/9", { nom: "X" })).status).toBe(404);
    expect((await send("delete", "/ues/abc")).status).toBe(404);
  });

  it("crée une filière avec ses niveaux ordonnés", async () => {
    const res = await send("post", "/facultes/1/filieres", {
      nom: "Droit privé",
      niveaux: ["M1", "L1"],
    });
    expect(res.status).toBe(201);
    expect(store.createFiliere).toHaveBeenCalledWith({
      faculteId: 1,
      nom: "Droit privé",
      code: null,
      niveaux: [
        { nom: "L1", ordre: 1 },
        { nom: "M1", ordre: 4 },
      ],
    });
  });

  it("crée un niveau avec ses semestres par défaut, ou sans", async () => {
    await send("post", "/filieres/10/niveaux", { nom: "L2" });
    expect(store.createNiveau).toHaveBeenLastCalledWith({
      filiereId: 10,
      nom: "L2",
      ordre: 2,
      creerSemestres: true,
    });

    await send("post", "/filieres/10/niveaux", {
      nom: "L3",
      creerSemestres: false,
    });
    expect(store.createNiveau).toHaveBeenLastCalledWith(
      expect.objectContaining({ creerSemestres: false }),
    );

    store.niveauTaken.mockResolvedValue(true);
    expect(
      (await send("post", "/filieres/10/niveaux", { nom: "L1" })).status,
    ).toBe(400);
  });

  it("déduit l'ordre d'un semestre de son nom", async () => {
    await send("post", "/niveaux/100/semestres", { nom: "S4" });
    expect(store.createSemestre).toHaveBeenCalledWith({
      niveauId: 100,
      nom: "S4",
      ordre: 4,
    });
  });

  it("bloque une suppression tant qu'il reste des dépendances (409)", async () => {
    store.faculteBlockers.mockResolvedValue({
      filieres: 1,
      utilisateurs: 0,
      enseignants: 0,
    });
    expect((await send("delete", "/facultes/1")).status).toBe(409);

    store.ueBlockers.mockResolvedValue({ documents: 2 });
    expect((await send("delete", "/ues/5")).status).toBe(409);

    store.semestreBlockers.mockResolvedValue({ ues: 1 });
    expect((await send("delete", "/semestres/1000")).status).toBe(409);
    expect(store.deleteNode).not.toHaveBeenCalled();
  });

  it("supprime un nœud vide (204)", async () => {
    const res = await send("delete", "/niveaux/100");
    expect(res.status).toBe(204);
    expect(store.deleteNode).toHaveBeenCalledWith("niveau", 100);
  });

  it("supprime une sélection en tout ou rien", async () => {
    const ok = await send("post", "/facultes/bulk-delete", { ids: [1, 2] });
    expect(ok.status).toBe(200);
    expect(ok.body.data).toEqual({ deletedIds: [1, 2] });
    expect(store.deleteFacultes).toHaveBeenCalledWith([1, 2]);

    store.deleteFacultes.mockClear();
    store.faculteBlockers.mockImplementation(async (id: number) => ({
      filieres: id === 2 ? 1 : 0,
      utilisateurs: 0,
      enseignants: 0,
    }));
    expect(
      (await send("post", "/facultes/bulk-delete", { ids: [1, 2] })).status,
    ).toBe(409);
    expect(store.deleteFacultes).not.toHaveBeenCalled();

    store.findFaculte.mockImplementation(async (id: number) =>
      id === 3 ? null : { id, nom: "X" },
    );
    expect(
      (await send("post", "/facultes/bulk-delete", { ids: [1, 3] })).status,
    ).toBe(404);
    expect(
      (await send("post", "/facultes/bulk-delete", { ids: [1, 1] })).status,
    ).toBe(400);
    expect(
      (await send("post", "/facultes/bulk-delete", { ids: [] })).status,
    ).toBe(400);
  });
});
