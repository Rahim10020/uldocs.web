import type { Notification, Paginated, UnreadNotificationsCount } from "shared";
import { apiFetch, apiFetchPaginated } from "./client";
import { endpoints } from "./endpoints";

/** GET /notifications */
export function listNotifications(
  page = 1,
  pageSize = 20,
): Promise<Paginated<Notification>> {
  const query = new URLSearchParams({
    page: String(page),
    pageSize: String(pageSize),
  });

  return apiFetchPaginated<Notification>(
    `${endpoints.notifications.list}?${query.toString()}`,
  );
}

/** GET /notifications/unread-count */
export function getUnreadNotificationsCount(): Promise<UnreadNotificationsCount> {
  return apiFetch<UnreadNotificationsCount>(
    endpoints.notifications.unreadCount,
  );
}

/** POST /notifications/:id/read */
export function markNotificationRead(id: number): Promise<void> {
  return apiFetch<void>(endpoints.notifications.read(id), { method: "POST" });
}

/** POST /notifications/read-all */
export function markAllNotificationsRead(): Promise<void> {
  return apiFetch<void>(endpoints.notifications.readAll, { method: "POST" });
}
