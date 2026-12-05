"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  cancelAdminTwoFactorSetup,
  createAdminTwoFactorSetup,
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
      });
    },
  });
  const cancel = useMutation({
    mutationFn: cancelAdminTwoFactorSetup,
  });

  return { setup, verify, cancel };
}
