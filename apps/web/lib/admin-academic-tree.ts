import type {
  AdminFaculteNode,
  AdminFiliereNode,
  AdminNiveauNode,
  AdminSemestreNode,
  AdminUeNode,
  CategorieFaculte,
  NiveauScolarite,
} from "shared";
import type { AdminAcademicEntityKind } from "./admin-academic";
import { routes } from "./routes";

export type NodeKind = AdminAcademicEntityKind;

/** Clés d'URL du drill-down mobile, dans l'ordre de l'arborescence. */
export const PATH_KEYS = [
  "structure",
  "filiere",
  "niveau",
  "semestre",
  "ue",
] as const;

export const CHILD_KIND: Record<NodeKind, NodeKind | null> = {
  structure: "filiere",
  filiere: "niveau",
  niveau: "semestre",
  semestre: "ue",
  ue: null,
};

export const PARENT_KIND: Record<NodeKind, NodeKind | null> = {
  structure: null,
  filiere: "structure",
  niveau: "filiere",
  semestre: "niveau",
  ue: "semestre",
};

/** Nœud normalisé, commun aux cinq niveaux. */
export type AcademicNode = {
  kind: NodeKind;
  id: number;
  nom: string;
  code?: string | null;
  aliases?: string | null;
  categorie?: CategorieFaculte;
  description?: string | null;
  nbDocuments?: number;
  nbUtilisateurs?: number;
  parentId?: number;
  niveaux?: NiveauScolarite[];
};

export type FlatAcademicNode = {
  node: AcademicNode;
  ancestors: AcademicNode[];
  path: string;
};

export type VisibleAcademicRow = {
  node: AcademicNode;
  depth: number;
  guides: boolean[];
  isLast: boolean;
  hasChildren: boolean;
  expanded: boolean;
};

export function toNode(
  kind: NodeKind,
  node:
    | AdminFaculteNode
    | AdminFiliereNode
    | AdminNiveauNode
    | AdminSemestreNode
    | AdminUeNode,
  parentId?: number,
): AcademicNode {
  return {
    kind,
    id: node.id,
    nom: node.nom,
    parentId,
    ...("code" in node ? { code: node.code } : {}),
    ...("aliases" in node ? { aliases: node.aliases } : {}),
    ...("categorie" in node ? { categorie: node.categorie } : {}),
    ...("description" in node ? { description: node.description } : {}),
    ...("nbDocuments" in node ? { nbDocuments: node.nbDocuments } : {}),
    ...("nbUtilisateurs" in node
      ? { nbUtilisateurs: node.nbUtilisateurs }
      : {}),
    ...(kind === "filiere"
      ? {
          niveaux: (node as AdminFiliereNode).niveaux.map(
            (niveau) => niveau.nom as NiveauScolarite,
          ),
        }
      : {}),
  };
}

export function nodeKey(node: Pick<AcademicNode, "kind" | "id">): string {
  return `${node.kind}-${node.id}`;
}

export function getNodeCount(node: AcademicNode): number {
  return node.nbDocuments ?? 0;
}

export function normalizeSearch(value: string): string {
  return value
    .toLocaleLowerCase("fr")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim();
}

export function getChildren(
  tree: AdminFaculteNode[],
  current?: AcademicNode,
): AcademicNode[] {
  if (!current) {
    return tree.map((structure) => toNode("structure", structure));
  }

  switch (current.kind) {
    case "structure": {
      const structure = tree.find((item) => item.id === current.id);
      return (structure?.filieres ?? []).map((filiere) =>
        toNode("filiere", filiere, structure?.id),
      );
    }
    case "filiere": {
      for (const structure of tree) {
        const filiere = structure.filieres.find(
          (item) => item.id === current.id,
        );
        if (filiere) {
          return filiere.niveaux.map((niveau) =>
            toNode("niveau", niveau, filiere.id),
          );
        }
      }
      return [];
    }
    case "niveau": {
      for (const structure of tree) {
        for (const filiere of structure.filieres) {
          const niveau = filiere.niveaux.find((item) => item.id === current.id);
          if (niveau) {
            return niveau.semestres.map((semestre) =>
              toNode("semestre", semestre, niveau.id),
            );
          }
        }
      }
      return [];
    }
    case "semestre": {
      for (const structure of tree) {
        for (const filiere of structure.filieres) {
          for (const niveau of filiere.niveaux) {
            const semestre = niveau.semestres.find(
              (item) => item.id === current.id,
            );
            if (semestre) {
              return semestre.ues.map((ue) => toNode("ue", ue, semestre.id));
            }
          }
        }
      }
      return [];
    }
    case "ue":
      return [];
  }
}

export function findNode(
  tree: AdminFaculteNode[],
  kind: NodeKind,
  id: number,
): AcademicNode | undefined {
  for (const structure of tree) {
    if (kind === "structure" && structure.id === id) {
      return toNode(kind, structure);
    }
    for (const filiere of structure.filieres) {
      if (kind === "filiere" && filiere.id === id) {
        return toNode(kind, filiere, structure.id);
      }
      for (const niveau of filiere.niveaux) {
        if (kind === "niveau" && niveau.id === id) {
          return toNode(kind, niveau, filiere.id);
        }
        for (const semestre of niveau.semestres) {
          if (kind === "semestre" && semestre.id === id) {
            return toNode(kind, semestre, niveau.id);
          }
          if (kind === "ue") {
            const ue = semestre.ues.find((item) => item.id === id);
            if (ue) return toNode(kind, ue, semestre.id);
          }
        }
      }
    }
  }
  return undefined;
}

export function flattenTree(tree: AdminFaculteNode[]): FlatAcademicNode[] {
  const result: FlatAcademicNode[] = [];

  for (const structure of tree) {
    const structureNode = toNode("structure", structure);
    result.push({
      node: structureNode,
      ancestors: [],
      path: structureNode.nom,
    });

    for (const filiere of structure.filieres) {
      const filiereNode = toNode("filiere", filiere, structure.id);
      const filierePath = `${structureNode.nom} › ${filiereNode.nom}`;
      result.push({
        node: filiereNode,
        ancestors: [structureNode],
        path: filierePath,
      });

      for (const niveau of filiere.niveaux) {
        const niveauNode = toNode("niveau", niveau, filiere.id);
        const niveauPath = `${filierePath} › ${niveauNode.nom}`;
        result.push({
          node: niveauNode,
          ancestors: [structureNode, filiereNode],
          path: niveauPath,
        });

        for (const semestre of niveau.semestres) {
          const semestreNode = toNode("semestre", semestre, niveau.id);
          const semestrePath = `${niveauPath} › ${semestreNode.nom}`;
          result.push({
            node: semestreNode,
            ancestors: [structureNode, filiereNode, niveauNode],
            path: semestrePath,
          });

          for (const ue of semestre.ues) {
            const ueNode = toNode("ue", ue, semestre.id);
            result.push({
              node: ueNode,
              ancestors: [structureNode, filiereNode, niveauNode, semestreNode],
              path: `${semestrePath} › ${ueNode.nom}`,
            });
          }
        }
      }
    }
  }

  return result;
}

export function getExpandableKeys(tree: AdminFaculteNode[]): string[] {
  const keys: string[] = [];

  for (const structure of tree) {
    if (structure.filieres.length) {
      keys.push(nodeKey(toNode("structure", structure)));
    }
    for (const filiere of structure.filieres) {
      if (filiere.niveaux.length) {
        keys.push(nodeKey(toNode("filiere", filiere)));
      }
      for (const niveau of filiere.niveaux) {
        if (niveau.semestres.length) {
          keys.push(nodeKey(toNode("niveau", niveau)));
        }
        for (const semestre of niveau.semestres) {
          if (semestre.ues.length) {
            keys.push(nodeKey(toNode("semestre", semestre)));
          }
        }
      }
    }
  }

  return keys;
}

export function buildVisibleRows(
  tree: AdminFaculteNode[],
  expanded: Set<string>,
): VisibleAcademicRow[] {
  const rows: VisibleAcademicRow[] = [];

  function walk(nodes: AcademicNode[], depth: number, guides: boolean[]) {
    nodes.forEach((node, index) => {
      const children = getChildren(tree, node);
      const isLast = index === nodes.length - 1;
      const isExpanded = expanded.has(nodeKey(node));

      rows.push({
        node,
        depth,
        guides,
        isLast,
        hasChildren: children.length > 0,
        expanded: isExpanded,
      });

      if (isExpanded && children.length) {
        walk(children, depth + 1, [...guides, !isLast]);
      }
    });
  }

  walk(getChildren(tree), 0, []);

  return rows;
}

function idFromParams(
  params: { get(name: string): string | null },
  key: string,
): number | undefined {
  const value = Number(params.get(key));
  return Number.isInteger(value) && value > 0 ? value : undefined;
}

/** Résout le chemin du drill-down mobile à partir des paramètres d'URL. */
export function resolvePath(
  tree: AdminFaculteNode[],
  params: { get(name: string): string | null },
): AcademicNode[] {
  const path: AcademicNode[] = [];

  const structureId = idFromParams(params, "structure");
  const structure = tree.find((item) => item.id === structureId);
  if (!structure) return path;
  path.push(toNode("structure", structure));

  const filiereId = idFromParams(params, "filiere");
  const filiere = structure.filieres.find((item) => item.id === filiereId);
  if (!filiere) return path;
  path.push(toNode("filiere", filiere, structure.id));

  const niveauId = idFromParams(params, "niveau");
  const niveau = filiere.niveaux.find((item) => item.id === niveauId);
  if (!niveau) return path;
  path.push(toNode("niveau", niveau, filiere.id));

  const semestreId = idFromParams(params, "semestre");
  const semestre = niveau.semestres.find((item) => item.id === semestreId);
  if (!semestre) return path;
  path.push(toNode("semestre", semestre, niveau.id));

  const ueId = idFromParams(params, "ue");
  const ue = semestre.ues.find((item) => item.id === ueId);
  if (ue) path.push(toNode("ue", ue, semestre.id));

  return path;
}

/** Construit l'URL de drill-down d'un chemin donné. */
export function treeHref(path: AcademicNode[]): string {
  const params = new URLSearchParams();

  for (const node of path) {
    params.set(node.kind, String(node.id));
  }

  const query = params.toString();
  return query ? `${routes.adminTree}?${query}` : routes.adminTree;
}
