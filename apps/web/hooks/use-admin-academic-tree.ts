"use client";

import { useQuery } from "@tanstack/react-query";
import { getAdminAcademicTree } from "@/lib/api/admin-academic";
import { queryKeys } from "@/lib/query-keys";

/** Arbre administratif complet, avec compteurs par nœud. */
export function useAdminAcademicTree() {
  return useQuery({
    queryKey: queryKeys.admin.academicTree,
    queryFn: getAdminAcademicTree,
  });
}
