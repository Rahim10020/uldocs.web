"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { DocumentUpdatePayload } from "shared";
import { updateDocument } from "@/lib/api/documents";
import { queryKeys } from "@/lib/query-keys";

type UpdateDocumentVariables = {
  id: number;
  payload: DocumentUpdatePayload;
};

/** Met à jour les métadonnées d'un document et synchronise le cache. */
export function useUpdateDocument() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, payload }: UpdateDocumentVariables) =>
      updateDocument(id, payload),
    onSuccess: (updated) => {
      queryClient.setQueryData(queryKeys.documents.detail(updated.id), updated);
      void queryClient.invalidateQueries({ queryKey: queryKeys.documents.all });
    },
  });
}
