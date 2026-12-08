"use client";

import { useQuery } from "@tanstack/react-query";
import { getAdminUser } from "@/lib/api/admin";
import { queryKeys } from "@/lib/query-keys";

/** Fiche privée d'un compte consultée depuis l'administration. */
export function useAdminUser(id: number) {
  return useQuery({
    queryKey: queryKeys.admin.user(id),
    queryFn: () => getAdminUser(id),
  });
}
