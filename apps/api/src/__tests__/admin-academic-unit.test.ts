import { describe, expect, it } from "vitest";
import { buildAdminTree, findAdminNode } from "../utils/admin-academic-tree.js";

const tree = [
  {
    id: 1,
    nom: "FDD",
    code: "FDD",
    categorie: "faculte" as const,
    description: null,
    createdAt: "2026-01-01T00:00:00.000Z",
    filieres: [
      {
        id: 10,
        nom: "Droit",
        code: null,
        faculteId: 1,
        createdAt: "2026-01-01T00:00:00.000Z",
        niveaux: [
          {
            id: 100,
            nom: "L1",
            ordre: 1,
            filiereId: 10,
            semestres: [
              {
                id: 1000,
                nom: "S1",
                ordre: 1,
                niveauId: 100,
                ues: [5, 6].map((id) => ({
                  id,
                  nom: `UE ${id}`,
                  code: null,
                  aliases: null,
                  semestreId: 1000,
                  createdAt: "2026-01-01T00:00:00.000Z",
                })),
              },
            ],
          },
        ],
      },
    ],
  },
];

describe("buildAdminTree", () => {
  const admin = buildAdminTree(tree, {
    documentsByUe: new Map([
      [5, 2],
      [6, 3],
    ]),
    usersByFaculte: new Map([[1, 7]]),
    usersByFiliere: new Map([[10, 6]]),
    usersByNiveau: new Map([[100, 4]]),
  });

  it("cumule les documents du sous-arbre et porte les utilisateurs rattachés", () => {
    const faculte = admin[0];
    expect(faculte?.nbDocuments).toBe(5);
    expect(faculte?.nbUtilisateurs).toBe(7);
    expect(findAdminNode(admin, "filiere", 10)?.nbUtilisateurs).toBe(6);
    expect(findAdminNode(admin, "niveau", 100)?.nbUtilisateurs).toBe(4);
    expect(findAdminNode(admin, "semestre", 1000)).toMatchObject({
      nbDocuments: 5,
      nbUtilisateurs: 0,
    });
    expect(findAdminNode(admin, "ue", 6)?.nbDocuments).toBe(3);
  });

  it("renvoie null pour un nœud absent", () => {
    expect(findAdminNode(admin, "ue", 99)).toBeNull();
    expect(findAdminNode(admin, "faculte", 10)).toBeNull();
  });
});
