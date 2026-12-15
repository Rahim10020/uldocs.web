"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { AdminUserUpdatePayload } from "shared";
import { resetAdminUserTwoFactor, updateAdminUser } from "@/lib/api/admin";
import { queryKeys } from "@/lib/query-keys";

type UpdateAdminUserVariables = {
  id: number;
  payload: AdminUserUpdatePayload;
};

function useInvalidateAdminUsers() {
  const queryClient = useQueryClient();

  return async () => {
    await Promise.all([
      queryClient.invalidateQueries({
        queryKey: queryKeys.admin.usersRoot,
      }),
      queryClient.invalidateQueries({
        queryKey: queryKeys.admin.all,
      }),
      queryClient.invalidateQueries({
        queryKey: queryKeys.admin.auditRoot,
      }),
      queryClient.invalidateQueries({
        queryKey: queryKeys.admin.statsRoot,
      }),
    ]);
  };
}

/** Mutation de rôle ou de statut d'un compte depuis le dashboard admin. */
export function useAdminUserUpdate() {
  const invalidate = useInvalidateAdminUsers();

  return useMutation({
    mutationFn: ({ id, payload }: UpdateAdminUserVariables) =>
      updateAdminUser(id, payload),
    onSuccess: invalidate,
  });
}

/** Réinitialisation de la 2FA d'un autre administrateur. */
export function useAdminUserTwoFactorReset() {
  const invalidate = useInvalidateAdminUsers();

  return useMutation({
    mutationFn: ({ id, raison }: { id: number; raison: string }) =>
      resetAdminUserTwoFactor(id, { raison }),
    onSuccess: invalidate,
  });
}
