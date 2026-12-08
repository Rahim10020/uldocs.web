import type { AdminUserDetail } from "shared";
import { formatNumber } from "@/lib/format";

export function AdminUserDetailStatistics({
  statistics,
}: {
  statistics: AdminUserDetail["statistiques"];
}) {
  return (
    <section aria-labelledby="user-stats-title" className="mt-8">
      <h2 id="user-stats-title" className="font-semibold">
        Statistiques
      </h2>
      <ul className="mt-1 space-y-1 text-sm">
        <li>- {formatNumber(statistics.documents)} documents</li>
        <li>- {formatNumber(statistics.telechargements)} téléchargements</li>
        <li>
          - {formatNumber(statistics.signalementsRecus)} signalements reçus
        </li>
      </ul>
    </section>
  );
}
