"use client";

import { ChevronLeft, Pencil, Plus, Trash2 } from "lucide-react";
import type { Route } from "next";
import Link from "next/link";
import { useLayoutEffect, useMemo, useRef, useState } from "react";
import type { AdminFaculteNode } from "shared";
import { SearchPagination } from "@/components/shared/search-pagination";
import { Button } from "@/components/ui/button";
import { getNodeKindLabel, NODE_KIND_ADD_LABELS } from "@/lib/academic-labels";
import {
  type AcademicNode,
  CHILD_KIND,
  getChildren,
  getNodeCount,
  type NodeKind,
  nodeKey,
  treeHref,
} from "@/lib/admin-academic-tree";
import { AcademicNodeCard } from "./academic-node-card";

const PAGE_SIZE = 6;

/** Drill-down mobile : une carte par enfant, paginée par six. */
export function AdminTreeMobile({
  data,
  path,
  onEdit,
  onDelete,
  onAdd,
}: {
  data: AdminFaculteNode[];
  path: AcademicNode[];
  onEdit: (node: AcademicNode) => void;
  onDelete: (node: AcademicNode) => void;
  onAdd: (kind: NodeKind, parent?: number) => void;
}) {
  const [pageState, setPageState] = useState({ key: "", page: 1 });
  const current = path.at(-1);
  const items = useMemo(() => getChildren(data, current), [data, current]);
  const viewKey = path.map((node) => nodeKey(node)).join("/");
  const page = pageState.key === viewKey ? pageState.page : 1;
  const totalPages = Math.max(1, Math.ceil(items.length / PAGE_SIZE));
  const activePage = Math.min(page, totalPages);
  const itemsViewKey = `${viewKey}:${activePage}`;
  const previousItemsViewKey = useRef(itemsViewKey);
  const [itemsVisible, setItemsVisible] = useState(true);
  useLayoutEffect(() => {
    if (previousItemsViewKey.current === itemsViewKey) return;
    previousItemsViewKey.current = itemsViewKey;
    setItemsVisible(false);
    const frame = window.requestAnimationFrame(() => setItemsVisible(true));
    return () => window.cancelAnimationFrame(frame);
  }, [itemsViewKey]);
  const visibleItems = items.slice(
    (activePage - 1) * PAGE_SIZE,
    activePage * PAGE_SIZE,
  );

  const nextKind = current ? CHILD_KIND[current.kind] : null;
  const parent = path.length > 1 ? path[path.length - 2] : undefined;
  const emptyLabel = nextKind
    ? `Aucune ${getNodeKindLabel(nextKind, true).toLowerCase()} renseignée`
    : current
      ? "Cette unité d’enseignement est le dernier niveau de l’arborescence."
      : "Aucune structure renseignée.";

  return (
    <section className="mt-6 md:hidden">
      {current ? (
        <>
          <Link
            href={treeHref(path.slice(0, -1)) as Route}
            replace
            aria-label={`Retour à ${parent?.nom ?? "l’arborescence"}`}
            className="fixed left-2 top-1/2 z-20 flex size-10 -translate-y-1/2 items-center justify-center rounded-full border border-black-40 bg-white text-black shadow-md transition-colors hover:bg-black-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-40 md:hidden"
          >
            <ChevronLeft aria-hidden className="size-5" />
          </Link>

          <div className="mb-4 flex flex-wrap items-center gap-1">
            <Button variant="ghost" size="sm" onClick={() => onEdit(current)}>
              <Pencil aria-hidden className="size-4" />
              Modifier
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onDelete(current)}
              className="text-error"
            >
              <Trash2 aria-hidden className="size-4" />
              Supprimer
            </Button>
            {nextKind ? (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => onAdd(nextKind, current.id)}
              >
                <Plus aria-hidden className="size-4" />
                {NODE_KIND_ADD_LABELS[nextKind]}
              </Button>
            ) : null}
          </div>
        </>
      ) : null}

      {visibleItems.length ? (
        <div className="space-y-4">
          {visibleItems.map((item) => (
            <AcademicNodeCard
              key={nodeKey(item)}
              node={item}
              href={treeHref([...path, item])}
              count={getNodeCount(item)}
              className={
                itemsVisible
                  ? "translate-y-0 opacity-100"
                  : "translate-y-2 opacity-0"
              }
            />
          ))}
        </div>
      ) : (
        <div className="border border-black-10 bg-white px-5 py-8 text-center">
          <p className="text-sm text-black-60">{emptyLabel}</p>
        </div>
      )}

      {items.length > PAGE_SIZE ? (
        <SearchPagination
          page={activePage}
          total={items.length}
          pageSize={PAGE_SIZE}
          onPageChange={(nextPage) =>
            setPageState({ key: viewKey, page: nextPage })
          }
        />
      ) : null}
    </section>
  );
}
