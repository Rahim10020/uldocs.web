"use client";

import {
  keepPreviousData,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import type {
  CopyrightReportSearchParams,
  DecideCopyrightReportPayload,
} from "shared";
import {
  decideAdminCopyrightReport,
  getAdminCopyrightReport,
  listAdminCopyrightReports,
} from "@/lib/api/admin-copyright-reports";
import { queryKeys } from "@/lib/query-keys";

/** File paginée des demandes de retrait, réservée à l'espace admin. */
export function useAdminCopyrightReports(params: CopyrightReportSearchParams) {
  return useQuery({
    queryKey: queryKeys.admin.copyrightReports(params),
    queryFn: () => listAdminCopyrightReports(params),
    placeholderData: keepPreviousData,
  });
}

/** Détail d'une demande de retrait. */
export function useAdminCopyrightReport(id: number) {
  return useQuery({
    queryKey: queryKeys.admin.copyrightReport(id),
    queryFn: () => getAdminCopyrightReport(id),
  });
}

/** Traite une demande puis invalide la liste et le détail concernés. */
export function useDecideAdminCopyrightReport(id: number) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: DecideCopyrightReportPayload) =>
      decideAdminCopyrightReport(id, payload),
    onSuccess: (report, payload) => {
      queryClient.setQueryData(queryKeys.admin.copyrightReport(id), report);
      void queryClient.invalidateQueries({
        queryKey: queryKeys.admin.copyrightReportsRoot,
      });
      void queryClient.invalidateQueries({
        queryKey: queryKeys.admin.statsRoot,
      });
      void queryClient.invalidateQueries({
        queryKey: queryKeys.admin.auditRoot,
      });
      if (payload.decision === "retirer") {
        void queryClient.invalidateQueries({
          queryKey: queryKeys.documents.all,
        });
      }
    },
  });
}

/** Compteur des demandes en attente pour la cloche admin. */
export function usePendingAdminCopyrightReports(enabled = true) {
  return useQuery({
    queryKey: queryKeys.admin.copyrightReports({
      statut: "en_attente",
      page: 1,
      pageSize: 1,
    }),
    queryFn: () =>
      listAdminCopyrightReports({
        statut: "en_attente",
        page: 1,
        pageSize: 1,
      }),
    enabled,
    staleTime: 60_000,
  });
}
