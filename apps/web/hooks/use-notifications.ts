"use client";

import {
  keepPreviousData,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import {
  getUnreadNotificationsCount,
  listNotifications,
  markAllNotificationsRead,
  markNotificationRead,
} from "@/lib/api/notifications";
import { queryKeys } from "@/lib/query-keys";

/** Rafraîchissement du compteur : une action de l'équipe peut arriver à tout moment. */
const UNREAD_REFRESH_MS = 60_000;

/** Notifications paginées du compte connecté. */
export function useNotifications(
  page: number,
  pageSize: number,
  enabled = true,
) {
  return useQuery({
    queryKey: queryKeys.notifications.list(page, pageSize),
    queryFn: () => listNotifications(page, pageSize),
    placeholderData: keepPreviousData,
    enabled,
  });
}

/** Nombre de notifications non lues (cloche de l'en-tête). */
export function useUnreadNotificationsCount(enabled = true) {
  return useQuery({
    queryKey: queryKeys.notifications.unreadCount,
    queryFn: async () => (await getUnreadNotificationsCount()).count,
    enabled,
    refetchInterval: enabled ? UNREAD_REFRESH_MS : false,
    refetchOnWindowFocus: true,
  });
}

function useInvalidateNotifications() {
  const queryClient = useQueryClient();
  return () =>
    queryClient.invalidateQueries({ queryKey: queryKeys.notifications.all });
}

export function useMarkNotificationRead() {
  const invalidate = useInvalidateNotifications();

  return useMutation({
    mutationFn: (id: number) => markNotificationRead(id),
    onSettled: invalidate,
  });
}

export function useMarkAllNotificationsRead() {
  const invalidate = useInvalidateNotifications();

  return useMutation({
    mutationFn: markAllNotificationsRead,
    onSettled: invalidate,
  });
}
