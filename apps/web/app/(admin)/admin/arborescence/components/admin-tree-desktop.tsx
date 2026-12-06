"use client";

import { useMemo } from "react";
import type { AdminFaculteNode } from "shared";
import {
  type AcademicNode,
  buildVisibleRows,
  getExpandableKeys,
  type NodeKind,
  nodeKey,
} from "@/lib/admin-academic-tree";
import { AdminTreeRow } from "./admin-tree-row";

/** Arbre desktop : lignes reliées, cases à cocher et contrôles sticky. */
export function AdminTreeDesktop({
  tree,
  expanded,
  onToggle,
  onEdit,
  onDelete,
  onAdd,
}: {
  tree: AdminFaculteNode[];
  expanded: Set<string>;
  onToggle: (key: string) => void;
  onEdit: (node: AcademicNode) => void;
  onDelete: (node: AcademicNode) => void;
  onAdd: (kind: NodeKind, parent?: number) => void;
}) {
  const rows = useMemo(() => {
    const allRows = buildVisibleRows(tree, new Set(getExpandableKeys(tree)));
    const ancestors: {
      depth: number;
      visible: boolean;
      expanded: boolean;
    }[] = [];

    return allRows.map((row) => {
      while (
        ancestors.length > 0 &&
        ancestors[ancestors.length - 1].depth >= row.depth
      ) {
        ancestors.pop();
      }

      const visible = ancestors.every(
        (ancestor) => ancestor.visible && ancestor.expanded,
      );
      const isExpanded = expanded.has(nodeKey(row.node));
      ancestors.push({
        depth: row.depth,
        visible,
        expanded: isExpanded,
      });

      return {
        row: { ...row, expanded: isExpanded },
        visible,
      };
    });
  }, [tree, expanded]);

  return (
    <div className="hidden md:block">
      <div className="relative mt-6">
        {rows.map(({ row, visible }) => (
          <div
            key={nodeKey(row.node)}
            aria-hidden={!visible}
            inert={!visible}
            className={[
              "grid transition-[grid-template-rows,opacity] duration-200 ease-out motion-reduce:transition-none",
              visible
                ? "grid-rows-[1fr] opacity-100"
                : "grid-rows-[0fr] opacity-0",
            ].join(" ")}
          >
            <div className="min-h-0 overflow-hidden">
              <AdminTreeRow
                row={row}
                onToggle={onToggle}
                onEdit={onEdit}
                onDelete={onDelete}
                onAdd={onAdd}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
