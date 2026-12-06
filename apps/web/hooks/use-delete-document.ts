"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteDocument } from "@/lib/api/documents";
import { queryKeys } from "@/lib/query-keys";

/** Supprime un document et nettoie les caches associés. */
export function useDeleteDocument() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: number) => deleteDocument(id),
    onSuccess: (_data, id) => {
      queryClient.removeQueries({ queryKey: queryKeys.documents.detail(id) });
      void queryClient.invalidateQueries({ queryKey: queryKeys.documents.all });
      void queryClient.invalidateQueries({
        queryKey: queryKeys.admin.documentsRoot,
      });
      void queryClient.invalidateQueries({
        queryKey: queryKeys.admin.statsRoot,
      });
    },
  });
}
