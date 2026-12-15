"use client";

import { useId, useState } from "react";
import { Button } from "@/components/ui/button";
import { TEXT_FIELD_FOCUS_CLASS } from "@/components/ui/form-field";
import { Modal } from "@/components/ui/modal";
import {
  MODERATION_REASON_MAX_LENGTH,
  MODERATION_REASON_MIN_LENGTH,
} from "@/lib/reports";

/** Raison obligatoire avant de refuser un document en attente. */
export function RefuseDocumentDialog({
  open,
  documentTitle,
  isPending,
  errorMessage,
  onClose,
  onConfirm,
}: {
  open: boolean;
  documentTitle: string;
  isPending: boolean;
  errorMessage: string | null;
  onClose: () => void;
  onConfirm: (raison: string) => void;
}) {
  const fieldId = useId();
  const errorId = useId();
  const [raison, setRaison] = useState("");
  const [localError, setLocalError] = useState<string | null>(null);
  const shownError = localError ?? errorMessage;

  function close() {
    if (isPending) {
      return;
    }

    setRaison("");
    setLocalError(null);
    onClose();
  }

  return (
    <Modal
      open={open}
      onClose={close}
      title="Refuser le document"
      description={`« ${documentTitle} » ne sera pas publié. La raison est conservée dans l'historique de modération.`}
      dismissible={!isPending}
    >
      <form
        noValidate
        onSubmit={(event) => {
          event.preventDefault();
          const trimmed = raison.trim();

          if (trimmed.length < MODERATION_REASON_MIN_LENGTH) {
            setLocalError(
              `La raison doit contenir au moins ${MODERATION_REASON_MIN_LENGTH} caractères.`,
            );
            return;
          }

          setLocalError(null);
          onConfirm(trimmed);
        }}
      >
        <label htmlFor={fieldId} className="text-sm font-semibold text-black">
          Raison du refus
        </label>
        <textarea
          id={fieldId}
          rows={4}
          value={raison}
          maxLength={MODERATION_REASON_MAX_LENGTH}
          placeholder="Ex. : fichier illisible, document sans rapport avec la matière…"
          aria-invalid={shownError ? true : undefined}
          aria-describedby={shownError ? errorId : undefined}
          onChange={(event) => {
            setRaison(event.target.value);
            setLocalError(null);
          }}
          className={`mt-2 w-full resize-y rounded border border-black-40 bg-white px-4 py-3 text-sm text-black placeholder:text-black-50 ${TEXT_FIELD_FOCUS_CLASS}`}
        />
        <div className="mt-1 flex items-start justify-between gap-4">
          <div>
            {shownError ? (
              <p id={errorId} role="alert" className="text-sm text-error">
                {shownError}
              </p>
            ) : null}
          </div>
          <p className="shrink-0 text-xs text-black-50">
            {raison.length}/{MODERATION_REASON_MAX_LENGTH}
          </p>
        </div>

        <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
          <Button
            variant="secondary"
            className="w-full sm:w-auto"
            disabled={isPending}
            onClick={close}
          >
            Annuler
          </Button>
          <Button
            type="submit"
            className="w-full bg-error hover:bg-error hover:opacity-90 sm:w-auto"
            disabled={isPending}
          >
            {isPending ? "Refus…" : "Refuser le document"}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
