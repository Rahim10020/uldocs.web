"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { AdminSettingsUpdatePayload } from "shared";
import {
  getAdminSettings,
  updateAdminSettings,
} from "@/lib/api/admin-settings";

const ADMIN_SETTINGS_QUERY_KEY = ["admin", "settings"] as const;

export function useAdminSettings() {
  return useQuery({
    queryKey: ADMIN_SETTINGS_QUERY_KEY,
    queryFn: getAdminSettings,
  });
}

export function useUpdateAdminSettings() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: AdminSettingsUpdatePayload) =>
      updateAdminSettings(payload),
    onSuccess: (settings) => {
      queryClient.setQueryData(ADMIN_SETTINGS_QUERY_KEY, settings);
    },
  });
}
