"use client";

import { MoreHorizontal, MoreVertical, Pencil, Trash2, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import type { DocumentDetail, DocumentListItem } from "shared";
import { ConfirmDialog } from "@/components/shared/confirm-dialog";
import { useDeleteDocument } from "@/hooks/use-delete-document";
import { routes } from "@/lib/routes";
import { cn } from "@/lib/utils";

type DocumentOwnerMenuProps = {
  document: Pick<DocumentListItem | DocumentDetail, "id" | "titre">;
  /** Orientation de l'icône trois points. */
  orientation?: "horizontal" | "vertical";
  /** Direction d'ouverture du popover desktop. */
  placement?: "up" | "down";
  /** Callback externe de suppression (ex: fiche document). */
  onDelete?: () => void;
  className?: string;
  triggerClassName?: string;
};

/** Menu d'actions réservé à l'auteur du document (modifier, supprimer). */
export function DocumentOwnerMenu({
  document: doc,
  orientation = "horizontal",
  placement = "down",
  onDelete,
  className,
  triggerClassName,
}: DocumentOwnerMenuProps) {
  const [open, setOpen] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const menuId = useId();
  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const deleteMutation = useDeleteDocument();

  useEffect(() => {
    if (!open) {
      return;
    }

    function onPointerDown(event: PointerEvent) {
      if (!containerRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    }

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        setOpen(false);
        triggerRef.current?.focus();
      }
    }

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  function handleDeleteClick() {
    setOpen(false);
    if (onDelete) {
      onDelete();
      return;
    }
    deleteMutation.reset();
    setConfirmOpen(true);
  }

  function handleConfirmDelete() {
    deleteMutation.mutate(doc.id, {
      onSuccess: () => {
        setConfirmOpen(false);
      },
    });
  }

  const Icon = orientation === "vertical" ? MoreVertical : MoreHorizontal;

  return (
    <>
      <div ref={containerRef} className={cn("relative", className)}>
        <button
          ref={triggerRef}
          type="button"
          aria-expanded={open}
          aria-controls={menuId}
          aria-haspopup="menu"
          aria-label="Options du document"
          title="Options du document"
          onClick={() => setOpen((prev) => !prev)}
          className={cn(
            "flex size-8 shrink-0 cursor-pointer items-center justify-center rounded text-black-60 transition-colors hover:bg-black-5 hover:text-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-40",
            triggerClassName,
          )}
        >
          <Icon aria-hidden className="size-5" />
        </button>

        {open ? (
          <>
            <div
              id={menuId}
              role="menu"
              className={cn(
                "absolute right-0 z-50 hidden w-56 overflow-hidden rounded-md border border-black-10 bg-white py-1 shadow-lg sm:block",
                placement === "up" ? "bottom-full mb-1" : "top-full mt-1",
              )}
            >
              <Link
                href={routes.documentEdit(doc.id)}
                role="menuitem"
                onClick={() => setOpen(false)}
                className="flex items-center gap-2.5 px-3.5 py-2.5 text-sm font-medium text-black transition-colors hover:bg-black-5 focus-visible:bg-black-5 focus-visible:outline-none"
              >
                <Pencil aria-hidden className="size-4 text-black-60" />
                <span>Modifier ce document</span>
              </Link>
              <button
                type="button"
                role="menuitem"
                onClick={handleDeleteClick}
                className="flex w-full cursor-pointer items-center gap-2.5 px-3.5 py-2.5 text-left text-sm font-medium text-error transition-colors hover:bg-black-5 focus-visible:bg-black-5 focus-visible:outline-none"
              >
                <Trash2 aria-hidden className="size-4" />
                <span>Supprimer ce document</span>
              </button>
            </div>

            <div
              role="dialog"
              aria-modal="true"
              aria-label="Options du document"
              className="fixed inset-0 z-[80] flex items-end sm:hidden"
            >
              <button
                type="button"
                aria-label="Fermer les options"
                onClick={() => setOpen(false)}
                className="absolute inset-0 cursor-pointer bg-black-40"
              />
              <div className="relative w-full rounded-t-2xl bg-white pb-2">
                <div className="flex items-center justify-between border-b border-black-10 px-4 py-3">
                  <span className="text-md font-semibold text-black">
                    Options du document
                  </span>
                  <button
                    type="button"
                    onClick={() => setOpen(false)}
                    aria-label="Fermer les options"
                    className="flex size-9 cursor-pointer items-center justify-center rounded text-black-60 transition-colors hover:bg-black-5 hover:text-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-40"
                  >
                    <X aria-hidden className="size-5" />
                  </button>
                </div>
                <div className="divide-y divide-black-10">
                  <Link
                    href={routes.documentEdit(doc.id)}
                    onClick={() => setOpen(false)}
                    className="flex items-center gap-3 px-4 py-3.5 text-md font-medium text-black transition-colors hover:bg-black-5 focus-visible:bg-black-5 focus-visible:outline-none"
                  >
                    <Pencil aria-hidden className="size-5 text-black-60" />
                    <span>Modifier ce document</span>
                  </Link>
                  <button
                    type="button"
                    onClick={handleDeleteClick}
                    className="flex w-full cursor-pointer items-center gap-3 px-4 py-3.5 text-left text-md font-medium text-error transition-colors hover:bg-black-5 focus-visible:bg-black-5 focus-visible:outline-none"
                  >
                    <Trash2 aria-hidden className="size-5" />
                    <span>Supprimer ce document</span>
                  </button>
                </div>
              </div>
            </div>
          </>
        ) : null}
      </div>

      {onDelete ? null : (
        <ConfirmDialog
          open={confirmOpen}
          title="Supprimer ce document ?"
          description={`« ${doc.titre} » sera définitivement supprimé. Cette action est irréversible.`}
          confirmLabel="Supprimer"
          pendingLabel="Suppression…"
          tone="error"
          icon={Trash2}
          isPending={deleteMutation.isPending}
          errorMessage={
            deleteMutation.isError
              ? "Impossible de supprimer ce document."
              : null
          }
          onClose={() => setConfirmOpen(false)}
          onConfirm={handleConfirmDelete}
        />
      )}
    </>
  );
}
