"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { AdminTwoFactorDisablePayload } from "shared";
import {
  cancelAdminTwoFactorSetup,
  createAdminTwoFactorSetup,
  disableAdminTwoFactor,
  getAdminTwoFactorStatus,
  verifyAdminTwoFactorSetup,
} from "@/lib/api/two-factor";

const TWO_FACTOR_STATUS_KEY = ["auth", "two-factor-status"] as const;

export function useAdminTwoFactorStatus() {
  return useQuery({
    queryKey: TWO_FACTOR_STATUS_KEY,
    queryFn: getAdminTwoFactorStatus,
  });
}

export function useAdminTwoFactorMutations() {
  const queryClient = useQueryClient();

  const setup = useMutation({
    mutationFn: createAdminTwoFactorSetup,
  });
  const verify = useMutation({
    mutationFn: verifyAdminTwoFactorSetup,
    onSuccess: (result) => {
      queryClient.setQueryData(TWO_FACTOR_STATUS_KEY, {
        enabled: result.enabled,
        recoveryCodesRemaining: result.recoveryCodes.length,
      });
    },
  });
  const cancel = useMutation({
    mutationFn: cancelAdminTwoFactorSetup,
  });
  const disable = useMutation({
    mutationFn: (payload: AdminTwoFactorDisablePayload) =>
      disableAdminTwoFactor(payload),
    onSuccess: () => {
      queryClient.setQueryData(TWO_FACTOR_STATUS_KEY, {
        enabled: false,
        recoveryCodesRemaining: 0,
      });
    },
  });

  return { setup, verify, cancel, disable };
}
