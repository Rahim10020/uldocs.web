"use client";

import { Bell } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import type { Notification } from "shared";
import { ProfileLocked } from "@/components/shared/profile-locked";
import { SearchPagination } from "@/components/shared/search-pagination";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Skeleton } from "@/components/ui/skeleton";
import {
  useMarkAllNotificationsRead,
  useMarkNotificationRead,
  useNotifications,
  useUnreadNotificationsCount,
} from "@/hooks/use-notifications";
import { useSession } from "@/hooks/use-session";
import { formatRelativeTime } from "@/lib/format";
import {
  NOTIFICATION_ICONS,
  NOTIFICATIONS_PAGE_SIZE,
  notificationHref,
  notificationReasonLabel,
} from "@/lib/notifications";
import { routes } from "@/lib/routes";
import { cn } from "@/lib/utils";

export function NotificationsContent() {
  const { isAuthenticated, isLoading } = useSession();

  return (
    <Container className="max-w-3xl py-8 sm:py-12">
      {isLoading ? (
        <NotificationsSkeleton />
      ) : isAuthenticated ? (
        <NotificationsInbox />
      ) : (
        <ProfileLocked
          nextPath={routes.notifications}
          title="Connecte-toi pour voir tes notifications"
          description="Tu y retrouves les décisions de l'équipe sur ton compte et tes documents."
        />
      )}
    </Container>
  );
}

function NotificationsInbox() {
  const [page, setPage] = useState(1);
  const query = useNotifications(page, NOTIFICATIONS_PAGE_SIZE);
  const unread = useUnreadNotificationsCount();
  const markAll = useMarkAllNotificationsRead();
  const notifications = query.data?.data ?? [];
  const total = query.data?.total ?? 0;
  const unreadCount = unread.data ?? 0;

  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-black sm:text-4xl">
            Notifications
          </h1>
          <p className="mt-2 text-sm text-black-60 sm:text-base">
            Les décisions de l&apos;équipe sur ton compte et tes documents.
          </p>
        </div>
        <Button
          variant="secondary"
          size="sm"
          disabled={unreadCount === 0 || markAll.isPending}
          onClick={() => markAll.mutate()}
        >
          Tout marquer comme lu
        </Button>
      </div>

      {markAll.isError ? (
        <p role="alert" className="mt-4 text-sm text-error">
          Impossible de marquer les notifications comme lues pour le moment.
        </p>
      ) : null}

      {query.isError ? (
        <div className="mt-8 p-8 text-center">
          <p className="text-sm text-black-70">
            Impossible de charger tes notifications pour le moment.
          </p>
          <Button
            variant="secondary"
            className="mt-4"
            onClick={() => void query.refetch()}
          >
            Réessayer
          </Button>
        </div>
      ) : query.isPending ? (
        <NotificationsSkeleton withTitle={false} />
      ) : total === 0 ? (
        <div className="mt-10 p-8 text-center">
          <span className="mx-auto flex size-12 items-center justify-center text-black-40">
            <Bell aria-hidden className="size-6" />
          </span>
          <h2 className="mt-4 text-lg font-semibold text-black">
            Aucune notification
          </h2>
          <p className="mt-2 text-sm text-black-60">
            Tu seras prévenu ici quand l&apos;équipe prendra une décision sur
            tes documents.
          </p>
        </div>
      ) : (
        <>
          <ul className="mt-8 divide-y divide-black-10 border-y border-black-10">
            {notifications.map((notification) => (
              <NotificationItem
                key={notification.id}
                notification={notification}
              />
            ))}
          </ul>
          <SearchPagination
            page={page}
            total={total}
            pageSize={NOTIFICATIONS_PAGE_SIZE}
            onPageChange={setPage}
          />
        </>
      )}
    </>
  );
}

export function NotificationItem({
  notification,
}: {
  notification: Notification;
}) {
  const markRead = useMarkNotificationRead();
  const Icon = NOTIFICATION_ICONS[notification.type];
  const href = notificationHref(notification.lien);
  const markAsRead = () => {
    if (!notification.lue) {
      markRead.mutate(notification.id);
    }
  };

  return (
    <li
      className={cn(
        "flex gap-4 py-5",
        notification.lue ? "" : "bg-primary-5/40 -mx-3 px-3 sm:-mx-4 sm:px-4",
      )}
    >
      <span
        className={cn(
          "mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-full ring-1",
          notification.lue
            ? "text-black-50 ring-black-20"
            : "text-primary ring-primary",
        )}
      >
        <Icon aria-hidden className="size-4" />
      </span>

      <div className="min-w-0 flex-1">
        <p
          className={cn(
            "text-sm leading-snug text-black sm:text-base",
            notification.lue ? "font-medium" : "font-semibold",
          )}
        >
          {notification.lue ? null : (
            <span className="sr-only">Non lue : </span>
          )}
          {notification.titre}
        </p>

        {notification.message ? (
          <div className="mt-2 rounded border-l-2 border-black-20 bg-white py-1 pl-3 text-sm text-black-70">
            <span className="font-medium text-black-80">
              {notificationReasonLabel(notification.type)} :
            </span>{" "}
            <span className="whitespace-pre-line wrap-break-word">
              {notification.message}
            </span>
          </div>
        ) : null}

        <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-black-60">
          <time dateTime={notification.dateCreation}>
            {formatRelativeTime(notification.dateCreation)}
          </time>
          {href ? (
            <Link
              href={href}
              onClick={markAsRead}
              className="font-medium text-black-80 underline underline-offset-2 hover:text-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-40"
            >
              {href.startsWith("/documents/")
                ? "Voir le document"
                : "Voir mon profil"}
            </Link>
          ) : null}
          {notification.lue ? null : (
            <button
              type="button"
              onClick={markAsRead}
              disabled={markRead.isPending}
              className="cursor-pointer font-medium text-black-80 underline underline-offset-2 hover:text-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-40 disabled:opacity-50"
            >
              Marquer comme lue
            </button>
          )}
        </div>
      </div>
    </li>
  );
}

function NotificationsSkeleton({ withTitle = true }: { withTitle?: boolean }) {
  return (
    <div role="status" aria-label="Chargement des notifications">
      {withTitle ? <Skeleton className="h-10 w-56" /> : null}
      <div className="mt-8 space-y-6">
        {["a", "b", "c"].map((key) => (
          <div key={key} className="flex gap-4">
            <Skeleton className="size-9 rounded-full" />
            <div className="flex-1 space-y-2">
              <Skeleton className="h-4 w-3/4" />
              <Skeleton className="h-4 w-1/2" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
