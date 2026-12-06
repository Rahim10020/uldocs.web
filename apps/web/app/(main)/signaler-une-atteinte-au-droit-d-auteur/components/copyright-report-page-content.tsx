"use client";

import { ChevronLeft } from "lucide-react";
import { useState } from "react";
import {
  CopyrightReportFlow,
  type CopyrightReportStep,
} from "@/components/shared/copyright-report-flow";
import { Container } from "@/components/ui/container";

/** Accès direct au formulaire de retrait, hors modale. */
export function CopyrightReportPageContent() {
  const [step, setStep] = useState<CopyrightReportStep>(1);

  return (
    <Container className="max-w-2xl py-12">
      <h1 className="text-2xl font-bold text-black">
        {step === "success"
          ? "Demande envoyée"
          : "Demande de retrait pour atteinte au droit d’auteur"}
      </h1>

      {step === 2 ? (
        <button
          type="button"
          onClick={() => setStep(1)}
          className="mt-3 inline-flex cursor-pointer items-center gap-1 text-sm font-semibold text-primary transition-colors hover:text-primary-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-40"
        >
          <ChevronLeft aria-hidden className="size-4" />
          Retour
        </button>
      ) : null}

      <div className="mt-6 rounded-2xl border border-black-10 bg-white p-5 sm:p-7">
        <CopyrightReportFlow step={step} onStepChange={setStep} />
      </div>
    </Container>
  );
}
