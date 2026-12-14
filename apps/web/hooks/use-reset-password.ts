"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { resetPassword } from "@/lib/api/auth";
import { queryKeys } from "@/lib/query-keys";

export function useResetPassword() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: { token: string; motDePasse: string }) =>
      resetPassword(payload),
    onSuccess: () => {
      // Le serveur a fermé toutes les sessions du compte.
      queryClient.setQueryData(queryKeys.auth.me, null);
    },
  });
}
