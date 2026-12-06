import { Check } from "lucide-react";
import { getNodeKindLabel } from "@/lib/academic-labels";
import {
  type AcademicNode,
  CHILD_KIND,
  getNodeCount,
  type NodeKind,
  type VisibleAcademicRow,
} from "@/lib/admin-academic-tree";
import { cn } from "@/lib/utils";
import { AcademicDocBadge } from "./academic-doc-badge";
import { AcademicNodeActions } from "./academic-node-actions";

const CHECKBOX_CENTER_LEFT = [
  "left-[26px]",
  "left-[58px]",
  "left-[90px]",
  "left-[122px]",
] as const;
const ROW_PADDING = ["pl-4", "pl-12", "pl-20", "pl-28", "pl-36"] as const;
const EMPTY_PADDING = ["pl-12", "pl-20", "pl-28", "pl-36", "pl-44"] as const;

/** Ligne de l'arbre desktop, avec guides de connexion et actions au survol. */
export function AdminTreeRow({
  row,
  onToggle,
  onEdit,
  onDelete,
  onAdd,
}: {
  row: VisibleAcademicRow;
  onToggle: (key: string) => void;
  onEdit: (node: AcademicNode) => void;
  onDelete: (node: AcademicNode) => void;
  onAdd: (kind: NodeKind, parent?: number) => void;
}) {
  const { node, depth, guides, isLast, hasChildren, expanded } = row;
  const key = `${node.kind}-${node.id}`;
  const childKind = CHILD_KIND[node.kind];
  const emptyLabel = childKind
    ? `Aucune ${getNodeKindLabel(childKind, true).toLowerCase()} renseignée`
    : null;

  return (
    <div className="relative">
      <div className="group relative flex min-h-12 items-center py-1.5 pr-4">
        {guides.map((visible, level) =>
          visible ? (
            <span
              key={CHECKBOX_CENTER_LEFT[level]}
              aria-hidden
              className={cn(
                "absolute top-0 h-full w-px bg-black-20",
                CHECKBOX_CENTER_LEFT[level],
              )}
            />
          ) : null,
        )}

        {depth > 0 ? (
          <>
            <span
              aria-hidden
              className={cn(
                "absolute top-0 w-px bg-black-20",
                CHECKBOX_CENTER_LEFT[depth - 1],
                isLast ? "h-1/2" : "h-full",
              )}
            />
            <span
              aria-hidden
              className={cn(
                "absolute top-1/2 h-px w-5.5 bg-black-20",
                CHECKBOX_CENTER_LEFT[depth - 1],
              )}
            />
          </>
        ) : null}

        {hasChildren && expanded ? (
          <span
            aria-hidden
            className={cn(
              "absolute top-1/2 h-1/2 w-px bg-black-20",
              CHECKBOX_CENTER_LEFT[depth],
            )}
          />
        ) : null}

        <div
          className={cn(
            "relative z-10 flex min-w-0 flex-1 items-center gap-3",
            ROW_PADDING[depth],
          )}
        >
          {hasChildren ? (
            <button
              type="button"
              onClick={() => onToggle(key)}
              aria-expanded={expanded}
              aria-label={`${expanded ? "Replier" : "Déplier"} ${node.nom}`}
              className="flex size-5 shrink-0 cursor-pointer items-center justify-center border border-black bg-white text-black transition-colors hover:bg-black-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-40"
            >
              {expanded ? (
                <Check aria-hidden className="size-3.5" strokeWidth={3} />
              ) : null}
            </button>
          ) : (
            <span aria-hidden className="size-5 shrink-0" />
          )}

          <span className="min-w-0 truncate text-sm font-semibold text-black lg:text-base">
            {node.nom}
          </span>

          <AcademicDocBadge count={getNodeCount(node)} />

          <AcademicNodeActions
            node={node}
            onAdd={onAdd}
            onEdit={onEdit}
            onDelete={onDelete}
            className="ml-auto opacity-100 md:translate-x-1 md:opacity-0 md:transition-[opacity,transform] md:duration-150 md:ease-out md:group-focus-within:translate-x-0 md:group-focus-within:opacity-100 md:group-hover:translate-x-0 md:group-hover:opacity-100 motion-reduce:transition-none"
          />
        </div>
      </div>

      {expanded && !hasChildren && emptyLabel ? (
        <p className={cn("pb-2 text-sm text-black-50", EMPTY_PADDING[depth])}>
          {emptyLabel}
        </p>
      ) : null}
    </div>
  );
}
