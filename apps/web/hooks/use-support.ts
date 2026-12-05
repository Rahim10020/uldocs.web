"use client";

import { useMutation } from "@tanstack/react-query";
import { submitProblemReport } from "@/lib/api/support";

/** Envoie un signalement libre depuis le formulaire de support. */
export function useSubmitProblemReport() {
  return useMutation({
    mutationFn: submitProblemReport,
  });
}
