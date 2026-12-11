"use client";

import { Bell } from "lucide-react";
import Link from "next/link";
import { usePendingAdminCopyrightReports } from "@/hooks/use-admin-copyright-reports";
import { useAdminSettings } from "@/hooks/use-admin-settings";
import { useOpenReportsCount } from "@/hooks/use-open-reports-count";
import { routes } from "@/lib/routes";

/** Cloche admin : signalements classiques et demandes de retrait en attente. */
export function AdminNotifications() {
  const { data } = useOpenReportsCount();
  const copyrightReports = usePendingAdminCopyrightReports();
  const settings = useAdminSettings();
  const reportCount = settings.data?.adminNotifications.newReports
    ? (data ?? 0)
    : 0;
  const copyrightCount = copyrightReports.data?.total ?? 0;
  const count = reportCount + copyrightCount;
  const hasPending = count > 0;
  const notificationSummary = [
    reportCount > 0
      ? `${reportCount} signalement${reportCount > 1 ? "s" : ""} classique${reportCount > 1 ? "s" : ""}`
      : null,
    copyrightCount > 0
      ? `${copyrightCount} demande${copyrightCount > 1 ? "s" : ""} de retrait`
      : null,
  ]
    .filter(Boolean)
    .join(" et ");

  return (
    <Link
      href={
        copyrightCount > 0
          ? routes.adminCopyrightReports
          : routes.adminModeration
      }
      aria-label={
        hasPending
          ? `${notificationSummary} en attente`
          : "Aucun signalement en attente"
      }
      className="relative flex size-9 items-center justify-center rounded-md text-black-70 transition-colors hover:bg-black-5 hover:text-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-40"
    >
      <Bell aria-hidden className="size-5" />
      {hasPending ? (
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
