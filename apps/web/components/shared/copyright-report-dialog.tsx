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
  initialDocument,
}: {
  open: boolean;
  onClose: () => void;
  initialDocument?: {
    title: string;
    url: string;
  };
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
      className="sm:max-w-2xl"
      onBack={step === 2 ? () => setStep(1) : undefined}
    >
      <CopyrightReportFlow
        key={`${open}-${initialDocument?.url ?? ""}-${initialDocument?.title ?? ""}`}
        step={step}
        onStepChange={setStep}
        initialDocument={initialDocument}
        onDone={onClose}
        onCancel={onClose}
      />
    </Modal>
  );
}
