"use client";

import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { listPendingDocuments } from "@/lib/api/reports";
import { queryKeys } from "@/lib/query-keys";

/** File paginée des documents en attente de validation. */
export function usePendingDocuments(
  page: number,
  pageSize: number,
  enabled = true,
) {
  return useQuery({
    queryKey: queryKeys.documents.pending(page, pageSize),
    queryFn: () => listPendingDocuments({ page, pageSize }),
    placeholderData: keepPreviousData,
    enabled,
  });
}
