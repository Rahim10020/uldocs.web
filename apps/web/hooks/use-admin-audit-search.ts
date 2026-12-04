"use client";

import { useCallback, useMemo, useState } from "react";
import type { AuditAction, AuditPeriod, AuditSearchParams } from "shared";
import { ADMIN_AUDIT_PAGE_SIZE, DEFAULT_AUDIT_PERIOD } from "@/lib/audit";

/** État des filtres et de la pagination du journal d'audit. */
export function useAdminAuditSearch() {
  const [period, setPeriodState] = useState<AuditPeriod>(DEFAULT_AUDIT_PERIOD);
  const [action, setActionState] = useState<AuditAction | "">("");
  const [page, setPage] = useState(1);

  const setPeriod = useCallback((value: string) => {
    setPeriodState(value as AuditPeriod);
    setPage(1);
  }, []);

  const setAction = useCallback((value: string) => {
    setActionState(value as AuditAction | "");
    setPage(1);
  }, []);

  const params = useMemo<AuditSearchParams>(
    () => ({
      period,
      action: action || undefined,
      page,
      pageSize: ADMIN_AUDIT_PAGE_SIZE,
    }),
    [action, page, period],
  );

  return { period, action, page, params, setPeriod, setAction, setPage };
}
