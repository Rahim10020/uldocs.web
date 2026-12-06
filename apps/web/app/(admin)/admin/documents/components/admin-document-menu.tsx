"use client";

import { Pencil, Trash2, User } from "lucide-react";
import { useState } from "react";
import type { DocumentListItem } from "shared";
import { ConfirmDialog } from "@/components/shared/confirm-dialog";
import { ActionMenu, type ActionMenuItem } from "@/components/ui/action-menu";
import { useDeleteDocument } from "@/hooks/use-delete-document";
import { routes } from "@/lib/routes";

/** Menu d'actions d'un document dans l'administration. */
export function AdminDocumentMenu({
  document,
  onDeleted,
}: {
  document: DocumentListItem;
  onDeleted?: (id: number) => void;
}) {
  const [confirmOpen, setConfirmOpen] = useState(false);
  const deleteMutation = useDeleteDocument();

  function openConfirm() {
    deleteMutation.reset();
    setConfirmOpen(true);
  }

  function handleConfirmDelete() {
    deleteMutation.mutate(document.id, {
      onSuccess: () => {
        setConfirmOpen(false);
        onDeleted?.(document.id);
      },
    });
  }

  const items: ActionMenuItem[] = [
    {
      key: "edit",
      label: "Modifier le document",
      icon: Pencil,
      href: routes.adminDocumentEdit(document.id),
    },
    {
      key: "uploader",
      label: "Voir l'uploadeur",
      icon: User,
      href: routes.profileById(document.uploader.id),
    },
    {
      key: "delete",
      label: "Supprimer le document",
      icon: Trash2,
      onSelect: openConfirm,
      tone: "error",
    },
  ];

  return (
    <>
      <ActionMenu
        items={items}
        orientation="vertical"
        placement="up"
        triggerLabel="Options du document"
        sheetTitle="Options du document"
        sheetDescription={document.titre}
      />

      <ConfirmDialog
        open={confirmOpen}
        title="Supprimer ce document ?"
        description={`« ${document.titre} » sera définitivement supprimé. Cette action est irréversible.`}
        confirmLabel="Supprimer"
        pendingLabel="Suppression…"
        tone="error"
        icon={Trash2}
        isPending={deleteMutation.isPending}
        errorMessage={
          deleteMutation.isError ? "Impossible de supprimer ce document." : null
        }
        onClose={() => setConfirmOpen(false)}
        onConfirm={handleConfirmDelete}
      />
    </>
  );
}
