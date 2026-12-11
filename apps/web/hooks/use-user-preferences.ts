"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { UpdateUserPreferencesPayload, UserPreferences } from "shared";
import { getMyPreferences, updateMyPreferences } from "@/lib/api/preferences";
import { queryKeys } from "@/lib/query-keys";

/** Préférences du compte connecté. */
export function useUserPreferences(userId: number | undefined) {
  return useQuery({
    queryKey: queryKeys.users.preferences(userId ?? 0),
    queryFn: getMyPreferences,
    enabled: userId !== undefined,
    staleTime: 60_000,
  });
}

/** Enregistre les préférences et met à jour le cache du compte. */
export function useUpdateUserPreferences(userId: number | undefined) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: UpdateUserPreferencesPayload) =>
      updateMyPreferences(payload),
    onSuccess: (preferences: UserPreferences) => {
      if (userId !== undefined) {
        queryClient.setQueryData(
          queryKeys.users.preferences(userId),
          preferences,
        );
      }
    },
  });
}
