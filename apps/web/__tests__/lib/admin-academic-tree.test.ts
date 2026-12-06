import { beforeEach, describe, expect, it } from "vitest";
import {
  buildVisibleRows,
  flattenTree,
  getChildren,
  getExpandableKeys,
  nodeKey,
  resolvePath,
  treeHref,
} from "@/lib/admin-academic-tree";
import { resetMockAcademic } from "@/lib/mocks/academic";
import { getMockAdminAcademicTree } from "@/lib/mocks/admin-academic";

describe("admin academic tree helpers", () => {
  beforeEach(() => {
    resetMockAcademic();
  });

  it("flattens every level and keeps the ancestor path", () => {
    const tree = getMockAdminAcademicTree();
    const flattened = flattenTree(tree);
    const ue = flattened.find((item) => item.node.kind === "ue");

    expect(flattened.some((item) => item.node.kind === "structure")).toBe(true);
    expect(flattened.some((item) => item.node.kind === "filiere")).toBe(true);
    expect(flattened.some((item) => item.node.kind === "niveau")).toBe(true);
    expect(flattened.some((item) => item.node.kind === "semestre")).toBe(true);
    expect(ue?.ancestors).toHaveLength(4);
    expect(ue?.path.split(" › ")).toHaveLength(5);
  });

  it("resolves only valid parent-child URL paths", () => {
    const tree = getMockAdminAcademicTree();
    const structure = tree[0];
    const filiere = structure?.filieres[0];
    const niveau = filiere?.niveaux[0];
    const semestre = niveau?.semestres[0];
    const ue = semestre?.ues[0];
    if (!structure || !filiere || !niveau || !semestre || !ue) {
      throw new Error("Fixture académique incomplète.");
    }

    const params = new URLSearchParams(
      `structure=${structure.id}&filiere=${filiere.id}&niveau=${niveau.id}&semestre=${semestre.id}&ue=${ue.id}`,
    );
    const path = resolvePath(tree, params);

    expect(path.map((item) => item.kind)).toEqual([
      "structure",
      "filiere",
      "niveau",
      "semestre",
      "ue",
    ]);
    expect(
      resolvePath(tree, new URLSearchParams("structure=not-a-number")),
    ).toEqual([]);
    expect(
      resolvePath(
        tree,
        new URLSearchParams(`structure=${structure.id}&filiere=999999`),
      ),
    ).toHaveLength(1);
  });

  it("builds drill-down links and returns the correct children", () => {
    const tree = getMockAdminAcademicTree();
    const structure = tree[0];
    if (!structure) throw new Error("Fixture académique incomplète.");
    const path = resolvePath(
      tree,
      new URLSearchParams(`structure=${structure.id}`),
    );
    const children = getChildren(tree, path[0]);

    expect(children).toHaveLength(structure.filieres.length);
    expect(treeHref(path)).toBe(
      `/admin/arborescence?structure=${structure.id}`,
    );
  });

  it("flattens visible rows and supports expand/collapse keys", () => {
    const tree = getMockAdminAcademicTree();
    const structure = tree[0];
    if (!structure) throw new Error("Fixture académique incomplète.");
    const expanded = new Set([`structure-${structure.id}`]);
    const rows = buildVisibleRows(tree, expanded);
    const firstRow = rows[0];
    if (!firstRow) throw new Error("La structure racine doit être visible.");

    expect(getExpandableKeys(tree)).toContain(`structure-${structure.id}`);
    expect(firstRow.node.id).toBe(structure.id);
    expect(rows.some((row) => row.depth === 1)).toBe(true);
    expect(nodeKey(firstRow.node)).toBe(`structure-${structure.id}`);
  });
});
