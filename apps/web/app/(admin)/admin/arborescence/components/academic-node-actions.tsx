import { Pencil, Plus, Trash2 } from "lucide-react";
import { NODE_KIND_ADD_LABELS } from "@/lib/academic-labels";
import {
  type AcademicNode,
  CHILD_KIND,
  type NodeKind,
} from "@/lib/admin-academic-tree";
import { cn } from "@/lib/utils";

/** Actions d'une ligne : ajout d'un enfant, modification, suppression. */
export function AcademicNodeActions({
  node,
  onAdd,
  onEdit,
  onDelete,
  className,
}: {
  node: AcademicNode;
  onAdd: (kind: NodeKind, parent?: number) => void;
  onEdit: (node: AcademicNode) => void;
  onDelete: (node: AcademicNode) => void;
  className?: string;
}) {
  const childKind = CHILD_KIND[node.kind];
  const addLabel = childKind ? NODE_KIND_ADD_LABELS[childKind] : null;

  return (
    <div className={cn("flex shrink-0 items-center gap-1", className)}>
      {childKind ? (
        <button
          type="button"
          aria-label={`${addLabel} sous ${node.nom}`}
          title={addLabel ?? undefined}
          onClick={() => onAdd(childKind, node.id)}
          className="flex size-8 cursor-pointer items-center justify-center rounded text-black-60 transition-colors hover:bg-black-5 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-40"
        >
          <Plus aria-hidden className="size-4" />
        </button>
      ) : null}

      <button
        type="button"
        aria-label={`Modifier ${node.nom}`}
        onClick={() => onEdit(node)}
        className="flex h-8 cursor-pointer items-center gap-1.5 rounded px-2 text-sm font-medium text-black-70 transition-colors hover:bg-black-5 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-40"
      >
        <Pencil aria-hidden className="size-4" />
        Modifier
      </button>

      <button
        type="button"
        aria-label={`Supprimer ${node.nom}`}
        onClick={() => onDelete(node)}
        className="flex h-8 cursor-pointer items-center gap-1.5 rounded px-2 text-sm font-medium text-error transition-colors hover:bg-black-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-40"
      >
        <Trash2 aria-hidden className="size-4" />
        Supprimer
      </button>
    </div>
  );
}
