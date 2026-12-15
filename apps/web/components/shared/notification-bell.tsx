"use client";

import { Bell } from "lucide-react";
import Link from "next/link";
import { useUnreadNotificationsCount } from "@/hooks/use-notifications";
import { useSession } from "@/hooks/use-session";
import { unreadNotificationsLabel } from "@/lib/notifications";
import { routes } from "@/lib/routes";
import { cn } from "@/lib/utils";

/** Cloche de l'en-tête : notifications non lues du compte connecté. */
export function NotificationBell({ className }: { className?: string }) {
  const { isAuthenticated } = useSession();
  const { data: count = 0 } = useUnreadNotificationsCount(isAuthenticated);

  if (!isAuthenticated) {
    return null;
  }

  return (
    <Link
      href={routes.notifications}
      aria-label={unreadNotificationsLabel(count)}
      className={cn(
        "relative flex size-10 shrink-0 items-center justify-center rounded-md text-black-80 transition-colors hover:bg-black-5 hover:text-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-40",
        className,
      )}
    >
      <Bell aria-hidden className="size-5" />
      {count > 0 ? (
        <span
          aria-hidden
          className="absolute right-1 top-1 flex min-w-4 items-center justify-center rounded-full bg-error px-1 text-[10px] font-bold leading-4 text-white"
        >
          {count > 9 ? "9+" : count}
        </span>
      ) : null}
    </Link>
  );
}
