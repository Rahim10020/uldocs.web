"use client";

import {
  type AcademicNode,
  type FlatAcademicNode,
  getNodeCount,
  type NodeKind,
  nodeKey,
  treeHref,
} from "@/lib/admin-academic-tree";
import { formatNumber } from "@/lib/format";
import { AcademicDocBadge } from "./academic-doc-badge";
import { AcademicNodeActions } from "./academic-node-actions";
import { AcademicNodeCard } from "./academic-node-card";

/** Résultats de la recherche globale : chemin complet et actions. */
export function AdminSearchResults({
  matches,
  query,
  onEdit,
  onDelete,
  onAdd,
  onSelect,
}: {
  matches: FlatAcademicNode[];
  query: string;
  onEdit: (node: AcademicNode) => void;
  onDelete: (node: AcademicNode) => void;
  onAdd: (kind: NodeKind, parent?: number) => void;
  onSelect: () => void;
}) {
  if (matches.length === 0) {
    return (
      <p className="mt-6 border border-black-10 bg-white p-8 text-center text-sm text-black-60">
        Aucun résultat pour « {query.trim()} ».
      </p>
    );
  }

  return (
    <div className="mt-6">
      <p className="text-sm text-black-60" aria-live="polite">
        {formatNumber(matches.length)} résultat
        {matches.length === 1 ? "" : "s"} pour « {query.trim()} »
      </p>

      <div className="mt-3 hidden overflow-hidden border border-black-10 bg-white md:block">
        {matches.map(({ node, path }) => (
          <div
            key={nodeKey(node)}
            className="flex items-center gap-4 border-b border-black-10 px-4 py-3 last:border-b-0"
          >
            <div className="min-w-0 flex-1">
              <div className="flex min-w-0 items-center gap-3">
                <p className="min-w-0 truncate text-sm font-semibold text-black">
                  {node.nom}
                </p>
                <AcademicDocBadge count={getNodeCount(node)} />
              </div>
              <p className="mt-1 truncate text-xs text-black-50">{path}</p>
            </div>

            <AcademicNodeActions
              node={node}
              onAdd={onAdd}
              onEdit={onEdit}
              onDelete={onDelete}
            />
          </div>
        ))}
      </div>

      <div className="mt-3 space-y-4 md:hidden">
        {matches.map(({ node, ancestors, path }) => (
          <AcademicNodeCard
            key={nodeKey(node)}
            node={node}
            href={treeHref([...ancestors, node])}
            count={getNodeCount(node)}
            path={path}
            onSelect={onSelect}
          />
        ))}
      </div>
    </div>
  );
}
