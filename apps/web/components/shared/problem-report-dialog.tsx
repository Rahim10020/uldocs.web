"use client";

import { useEffect, useState } from "react";
import { Modal } from "@/components/ui/modal";
import { ProblemReportForm } from "./problem-report-form";

/** Modale « Signaler un problème », ouverte depuis le footer ou le menu mobile. */
export function ProblemReportDialog({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!open) {
      setSubmitted(false);
    }
  }, [open]);

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={submitted ? "Message envoyé" : "Signaler un problème"}
      description={
        submitted
          ? undefined
          : "Un bug ? Un document illisible ? Tu ne trouves pas ce que tu cherches ? Écris-nous."
      }
      className="sm:max-w-lg sm:rounded-none sm:border sm:border-black-70 sm:shadow-none"
    >
      <ProblemReportForm onSubmittedChange={setSubmitted} onDone={onClose} />
    </Modal>
  );
}
