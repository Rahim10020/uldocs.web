import type {
  AdminFaculteNode,
  AdminFaculteTree,
  AdminFiliereNode,
  AdminNiveauNode,
  AdminSemestreNode,
  AdminUeNode,
  FaculteTree,
} from "shared";

/** Compteurs bruts : documents par UE, utilisateurs par rattachement. */
export type AcademicCounts = {
  documentsByUe: Map<number, number>;
  usersByFaculte: Map<number, number>;
  usersByFiliere: Map<number, number>;
  usersByNiveau: Map<number, number>;
};

const sum = (nodes: { nbDocuments: number }[]) =>
  nodes.reduce((total, node) => total + node.nbDocuments, 0);

/**
 * Arbre administratif : chaque nœud porte les documents de tout son
 * sous-arbre (tous statuts) et les utilisateurs rattachés à ce niveau de
 * l'arborescence. Un semestre ou une UE n'a pas d'utilisateurs.
 */
export function buildAdminTree(
  tree: FaculteTree[],
  counts: AcademicCounts,
): AdminFaculteTree {
  return tree.map(({ filieres, ...faculte }): AdminFaculteNode => {
    const filiereNodes = filieres.map(
      ({ niveaux, ...filiere }): AdminFiliereNode => {
        const niveauNodes = niveaux.map(
          ({ semestres, ...niveau }): AdminNiveauNode => {
            const semestreNodes = semestres.map(
              ({ ues, ...semestre }): AdminSemestreNode => {
                const ueNodes = ues.map((ue): AdminUeNode => ({
                  ...ue,
                  nbDocuments: counts.documentsByUe.get(ue.id) ?? 0,
                }));
                return {
                  ...semestre,
                  ues: ueNodes,
                  nbDocuments: sum(ueNodes),
                  nbUtilisateurs: 0,
                };
              },
            );
            return {
              ...niveau,
              semestres: semestreNodes,
              nbDocuments: sum(semestreNodes),
              nbUtilisateurs: counts.usersByNiveau.get(niveau.id) ?? 0,
            };
          },
        );
        return {
          ...filiere,
          niveaux: niveauNodes,
          nbDocuments: sum(niveauNodes),
          nbUtilisateurs: counts.usersByFiliere.get(filiere.id) ?? 0,
        };
      },
    );
    return {
      ...faculte,
      filieres: filiereNodes,
      nbDocuments: sum(filiereNodes),
      nbUtilisateurs: counts.usersByFaculte.get(faculte.id) ?? 0,
    };
  });
}

export type AcademicNodeKind =
  "faculte" | "filiere" | "niveau" | "semestre" | "ue";

type NodeByKind = {
  faculte: AdminFaculteNode;
  filiere: AdminFiliereNode;
  niveau: AdminNiveauNode;
  semestre: AdminSemestreNode;
  ue: AdminUeNode;
};

/** Retrouve un nœud de l'arbre administratif par type et identifiant. */
export function findAdminNode<K extends AcademicNodeKind>(
  tree: AdminFaculteTree,
  kind: K,
  id: number,
): NodeByKind[K] | null {
  for (const faculte of tree) {
    if (kind === "faculte" && faculte.id === id) {
      return faculte as NodeByKind[K];
    }
    for (const filiere of faculte.filieres) {
      if (kind === "filiere" && filiere.id === id) {
        return filiere as NodeByKind[K];
      }
      for (const niveau of filiere.niveaux) {
        if (kind === "niveau" && niveau.id === id) {
          return niveau as NodeByKind[K];
        }
        for (const semestre of niveau.semestres) {
          if (kind === "semestre" && semestre.id === id) {
            return semestre as NodeByKind[K];
          }
          for (const ue of semestre.ues) {
            if (kind === "ue" && ue.id === id) {
              return ue as NodeByKind[K];
            }
          }
        }
      }
    }
  }
  return null;
}
