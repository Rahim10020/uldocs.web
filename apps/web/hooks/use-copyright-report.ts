"use client";

import { useMutation } from "@tanstack/react-query";
import { submitCopyrightReport } from "@/lib/api/support";

/** Envoie une demande de retrait pour atteinte au droit d'auteur. */
export function useSubmitCopyrightReport() {
  return useMutation({
    mutationFn: submitCopyrightReport,
  });
}
