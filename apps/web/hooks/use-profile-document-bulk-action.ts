"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteDocument, removeFavorite } from "@/lib/api/documents";
import { queryKeys } from "@/lib/query-keys";

type BulkAction = "delete" | "remove-favorite";

/** Applique une action existante à plusieurs documents du profil. */
export function useProfileDocumentBulkAction() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      ids,
      action,
    }: {
      ids: number[];
      action: BulkAction;
    }) => {
      const applyAction = action === "delete" ? deleteDocument : removeFavorite;

      for (let index = 0; index < ids.length; index += 5) {
        await Promise.all(
          ids.slice(index, index + 5).map((id) => applyAction(id)),
        );
      }
    },
    onSettled: () =>
      queryClient.invalidateQueries({ queryKey: queryKeys.documents.all }),
  });
}
