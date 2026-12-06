"use client";

import { useEffect, useState } from "react";
import { Modal } from "@/components/ui/modal";
import {
  CopyrightReportFlow,
  type CopyrightReportStep,
} from "./copyright-report-flow";

const TITLE = "Demande de retrait pour atteinte au droit d’auteur";

/** Modale de demande de retrait pour atteinte au droit d'auteur. */
export function CopyrightReportDialog({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [step, setStep] = useState<CopyrightReportStep>(1);

  useEffect(() => {
    if (!open) {
      setStep(1);
    }
  }, [open]);

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={step === "success" ? "Demande envoyée" : TITLE}
      className="sm:max-w-lg"
      onBack={step === 2 ? () => setStep(1) : undefined}
    >
      <CopyrightReportFlow
        step={step}
        onStepChange={setStep}
        onDone={onClose}
        onCancel={onClose}
      />
    </Modal>
  );
}
