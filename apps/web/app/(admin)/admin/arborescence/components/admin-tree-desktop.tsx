"use client";

import { useMemo } from "react";
import type { AdminFaculteNode } from "shared";
import {
	type AcademicNode,
	buildVisibleRows,
	type NodeKind,
	nodeKey,
} from "@/lib/admin-academic-tree";
import { AdminFloatingControls } from "./admin-floating-controls";
import { AdminTreeRow } from "./admin-tree-row";

/** Arbre desktop : lignes reliées, cases à cocher et contrôles sticky. */
export function AdminTreeDesktop({
	tree,
	expanded,
	allExpanded,
	onToggle,
	onToggleAll,
	onEdit,
	onDelete,
	onAdd,
	onAddRoot,
}: {
	tree: AdminFaculteNode[];
	expanded: Set<string>;
	allExpanded: boolean;
	onToggle: (key: string) => void;
	onToggleAll: () => void;
	onEdit: (node: AcademicNode) => void;
	onDelete: (node: AcademicNode) => void;
	onAdd: (kind: NodeKind, parent?: number) => void;
	onAddRoot: () => void;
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

				<AdminFloatingControls
					allExpanded={allExpanded}
					onAdd={onAddRoot}
					onToggleAll={onToggleAll}
					className="mt-4"
				/>
			</div>
		</div>
	);
}
