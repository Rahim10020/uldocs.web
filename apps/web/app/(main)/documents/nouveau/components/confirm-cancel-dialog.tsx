"use client";

import { ConfirmDialog } from "@/components/shared/confirm-dialog";

/** Confirmation avant d'abandonner un import en cours. */
export function ConfirmCancelDialog({
  open,
  onClose,
  onConfirm,
}: {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
}) {
  return (
    <ConfirmDialog
      open={open}
      title="Annuler l’import ?"
      description="Les fichiers sélectionnés et les informations saisies seront perdus."
      cancelLabel="Continuer l’import"
      confirmLabel="Annuler l’import"
      tone="warning"
      onClose={onClose}
      onConfirm={onConfirm}
    />
  );
}
