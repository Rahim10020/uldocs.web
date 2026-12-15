"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { DocumentDecisionPayload } from "shared";
import { decidePendingDocument } from "@/lib/api/reports";
import { queryKeys } from "@/lib/query-keys";

type PendingDocumentDecisionInput = {
  documentId: number;
  payload: DocumentDecisionPayload;
};

/** Publie ou refuse un document en attente, puis rafraîchit la file. */
export function usePendingDocumentDecision() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ documentId, payload }: PendingDocumentDecisionInput) =>
      decidePendingDocument(documentId, payload),
    onSettled: async () => {
      // Après un succès comme après un `409` (déjà traité), la file
      // affichée n'est plus à jour.
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: queryKeys.documents.all }),
        queryClient.invalidateQueries({ queryKey: queryKeys.admin.all }),
      ]);
    },
  });
}
