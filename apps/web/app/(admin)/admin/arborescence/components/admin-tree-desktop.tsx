"use client";

import { useMemo } from "react";
import type { AdminFaculteNode } from "shared";
import {
	type AcademicNode,
	buildVisibleRows,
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
	const rows = useMemo(
		() => buildVisibleRows(tree, expanded),
		[tree, expanded],
	);

	return (
		<div className="hidden md:block">
			<div className="relative mt-6">
				{rows.map((row) => (
					<AdminTreeRow
						key={nodeKey(row.node)}
						row={row}
						onToggle={onToggle}
						onEdit={onEdit}
						onDelete={onDelete}
						onAdd={onAdd}
					/>
				))}
			</div>
		</div>
	);
}
