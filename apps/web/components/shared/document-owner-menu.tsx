"use client";

import { Pencil, Trash2 } from "lucide-react";
import { useState } from "react";
import type { DocumentDetail, DocumentListItem } from "shared";
import { ConfirmDialog } from "@/components/shared/confirm-dialog";
import { ActionMenu, type ActionMenuItem } from "@/components/ui/action-menu";
import { useDeleteDocument } from "@/hooks/use-delete-document";
import { routes } from "@/lib/routes";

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
  const [confirmOpen, setConfirmOpen] = useState(false);
  const deleteMutation = useDeleteDocument();

  function handleDeleteClick() {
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

  const items: ActionMenuItem[] = [
    {
      key: "edit",
      label: "Modifier ce document",
      icon: Pencil,
      href: routes.documentEdit(doc.id),
    },
    {
      key: "delete",
      label: "Supprimer ce document",
      icon: Trash2,
      onSelect: handleDeleteClick,
      tone: "error",
    },
  ];

  return (
    <>
      <ActionMenu
        items={items}
        orientation={orientation}
        placement={placement}
        triggerLabel="Options du document"
        sheetTitle="Options du document"
        sheetDescription={doc.titre}
        className={className}
        triggerClassName={triggerClassName}
      />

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
