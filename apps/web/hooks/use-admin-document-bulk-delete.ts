"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteDocument } from "@/lib/api/documents";
import { queryKeys } from "@/lib/query-keys";

/** Supprime plusieurs documents et rafraîchit les caches admin. */
export function useAdminDocumentBulkDelete() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (ids: number[]) => {
      for (let index = 0; index < ids.length; index += 5) {
        await Promise.all(
          ids.slice(index, index + 5).map((id) => deleteDocument(id)),
        );
      }
    },
    onSettled: () =>
      Promise.all([
        queryClient.invalidateQueries({
          queryKey: queryKeys.admin.documentsRoot,
        }),
        queryClient.invalidateQueries({ queryKey: queryKeys.documents.all }),
        queryClient.invalidateQueries({ queryKey: queryKeys.admin.statsRoot }),
        queryClient.invalidateQueries({ queryKey: queryKeys.admin.auditRoot }),
      ]),
  });
}
