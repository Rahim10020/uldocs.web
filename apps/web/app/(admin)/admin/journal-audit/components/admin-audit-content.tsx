"use client";

import Link from "next/link";
import type { AuditEntry } from "shared";
import { Breadcrumb } from "@/components/shared/breadcrumb";
import { SearchPagination } from "@/components/shared/search-pagination";
import { Button } from "@/components/ui/button";
import { SearchSelect } from "@/components/ui/search-select";
import { UserAvatar } from "@/components/ui/user-avatar";
import { useAdminAudit } from "@/hooks/use-admin-audit";
import { useAdminAuditSearch } from "@/hooks/use-admin-audit-search";
import {
  ADMIN_AUDIT_PAGE_SIZE,
  AUDIT_ACTION_ICONS,
  AUDIT_ACTION_LABELS,
  AUDIT_ACTION_OPTIONS,
  AUDIT_PERIOD_OPTIONS,
  formatAuditDate,
  getAuditTargetHref,
} from "@/lib/audit";
import { formatNumber } from "@/lib/format";
import { routes } from "@/lib/routes";

const SKELETON_ROWS = Array.from(
  { length: ADMIN_AUDIT_PAGE_SIZE },
  (_, index) => `audit-skeleton-${index}`,
);
const AUDIT_SKELETON_COLUMNS = ["date", "actor", "action", "target", "details"];

/** Liste globale des actions sensibles, adaptée au desktop et au mobile. */
export function AdminAuditContent() {
  const search = useAdminAuditSearch();
  const auditQuery = useAdminAudit(search.params);
  const entries = auditQuery.data?.data ?? [];
  const total = auditQuery.data?.total ?? 0;

  return (
    <section className="mx-auto w-full max-w-360">
      <div className="flex flex-col gap-2">
        <Breadcrumb
          items={[
            { label: "Admin", href: routes.admin },
            { label: "Journal d'audit" },
          ]}
          className="xl:hidden"
        />
        <h1 className="text-2xl font-semibold text-black lg:text-3xl">
          Journal d'audit
        </h1>
        <p className="max-w-2xl text-sm text-black-60 lg:text-base">
          Historique de toutes les actions sensibles effectuées sur la
          plateforme.
        </p>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-3 sm:flex sm:justify-end">
        <SearchSelect
          label="Période"
          value={search.period}
          options={AUDIT_PERIOD_OPTIONS}
          onChange={search.setPeriod}
          showAllOption={false}
          className="min-w-0 sm:w-52"
        />
        <SearchSelect
          label="Action"
          value={search.action}
          options={AUDIT_ACTION_OPTIONS}
          onChange={search.setAction}
          allLabel="Toutes les actions"
          className="min-w-0 sm:w-56"
        />
      </div>

      <p className="mt-4 text-sm text-black-60" aria-live="polite">
        {auditQuery.isPending
          ? "Chargement du journal…"
          : `${formatNumber(total)} action${total === 1 ? "" : "s"}${auditQuery.isFetching ? " — mise à jour…" : ""}`}
      </p>

      {auditQuery.isError ? (
        <div
          role="alert"
          className="mt-4 rounded-xl border border-black-10 bg-white p-8 text-center"
        >
          <p className="text-sm text-black-70">
            Impossible de charger le journal d'audit pour le moment.
          </p>
          <Button
            variant="secondary"
            size="sm"
            className="mt-3"
            onClick={() => void auditQuery.refetch()}
          >
            Réessayer
          </Button>
        </div>
      ) : auditQuery.isPending ? (
        <div role="status" className="mt-4">
          <span className="sr-only">Chargement du journal d'audit</span>
          <div className="hidden divide-y divide-black-30 border-b border-black-30 lg:block">
            {SKELETON_ROWS.map((key) => (
              <div key={key} className="grid grid-cols-5 gap-4 py-5">
                {AUDIT_SKELETON_COLUMNS.map((column) => (
                  <div
                    key={`${key}-${column}`}
                    className="h-5 animate-pulse rounded bg-black-5 motion-reduce:animate-none"
                  />
                ))}
              </div>
            ))}
          </div>
          <div className="space-y-4 lg:hidden">
            {SKELETON_ROWS.slice(0, 4).map((key) => (
              <div
                key={key}
                className="h-32 animate-pulse rounded-md border border-black-20 bg-black-5 motion-reduce:animate-none"
              />
            ))}
          </div>
        </div>
      ) : entries.length === 0 ? (
        <div className="mt-4 rounded-xl border border-black-10 bg-white p-8 text-center">
          <p className="text-sm text-black-60">
            Aucune action ne correspond à ces filtres.
          </p>
        </div>
      ) : (
        <>
          <div className="mt-4 hidden overflow-x-auto lg:block">
            <table className="w-full min-w-360 table-fixed border-collapse text-left">
              <colgroup>
                <col className="w-[18%]" />
                <col className="w-[21%]" />
                <col className="w-[20%]" />
                <col className="w-[23%]" />
                <col className="w-[18%]" />
              </colgroup>
              <thead>
                <tr className="border-b-2 border-black-80 text-base font-semibold text-black">
                  <th scope="col" className="px-2 py-3">
                    Date et heure
                  </th>
                  <th scope="col" className="px-2 py-3">
                    Acteur
                  </th>
                  <th scope="col" className="px-2 py-3">
                    Action
                  </th>
                  <th scope="col" className="px-2 py-3">
                    Cible
                  </th>
                  <th scope="col" className="px-2 py-3">
                    Détails / Raison
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y-2 divide-black-80">
                {entries.map((entry) => (
                  <AuditTableRow key={entry.id} entry={entry} />
                ))}
              </tbody>
            </table>
          </div>

          <ul className="mt-4 space-y-4 lg:hidden">
            {entries.map((entry) => (
              <AuditCard key={entry.id} entry={entry} />
            ))}
          </ul>

          <SearchPagination
            page={search.page}
            total={total}
            pageSize={ADMIN_AUDIT_PAGE_SIZE}
            onPageChange={search.setPage}
          />
        </>
      )}
    </section>
  );
}

function AuditActor({ entry }: { entry: AuditEntry }) {
  if (!entry.acteur) {
    return <span className="font-medium text-black-70">Système</span>;
  }

  return (
    <Link
      href={routes.profileById(entry.acteur.id)}
      className="inline-flex min-w-0 items-center gap-2 font-medium text-black hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-40"
    >
      <UserAvatar nom={entry.acteur.nom} className="size-7 text-xs" />
      <span className="truncate">{entry.acteur.nom}</span>
    </Link>
  );
}

function AuditTableRow({ entry }: { entry: AuditEntry }) {
  const Icon = AUDIT_ACTION_ICONS[entry.action];
  const targetHref = getAuditTargetHref(entry);
  const targetLabel = entry.cible.libelle ?? "Élément supprimé ou indisponible";

  return (
    <tr>
      <td className="px-2 py-4 text-sm text-black-80">
        {formatAuditDate(entry.dateAction)}
      </td>
      <td className="px-2 py-4">
        <AuditActor entry={entry} />
      </td>
      <td className="px-2 py-4">
        <span className="inline-flex items-center gap-2 text-sm text-black-80">
          <Icon aria-hidden className="size-4 shrink-0 text-black-60" />
          {AUDIT_ACTION_LABELS[entry.action]}
        </span>
      </td>
      <td className="px-2 py-4 text-sm">
        <AuditTarget entry={entry} href={targetHref} label={targetLabel} />
      </td>
      <td className="wrap-break-words px-2 py-4 text-sm text-black-70">
        {entry.details ?? "—"}
      </td>
    </tr>
  );
}

function AuditCard({ entry }: { entry: AuditEntry }) {
  const Icon = AUDIT_ACTION_ICONS[entry.action];
  const targetHref = getAuditTargetHref(entry);
  const targetLabel = entry.cible.libelle ?? "Élément supprimé ou indisponible";

  return (
    <li className="rounded-md border-2 border-black-80 bg-white p-3">
      <div className="flex items-center justify-between gap-3">
        <AuditActor entry={entry} />
        <time
          dateTime={entry.dateAction}
          className="shrink-0 text-right text-sm text-black-80"
        >
          {formatAuditDate(entry.dateAction)}
        </time>
      </div>
      <p className="mt-3 inline-flex items-center gap-2 text-sm font-medium text-black">
        <Icon aria-hidden className="size-4 shrink-0 text-black-60" />
        {AUDIT_ACTION_LABELS[entry.action]}
      </p>
      <p className="mt-1 wrap-break-words text-sm">
        <AuditTarget entry={entry} href={targetHref} label={targetLabel} />
      </p>
      <p className="mt-3 text-sm text-black-70">
        <span className="font-medium">Détails / Raison : </span>
        {entry.details ?? "—"}
      </p>
    </li>
  );
}

function AuditTarget({
  entry,
  href,
  label,
}: {
  entry: AuditEntry;
  href: ReturnType<typeof getAuditTargetHref>;
  label: string;
}) {
  const Icon = entry.cible.type === "utilisateur" ? UserAvatar : null;

  if (!href) {
    return <span className="text-black-80">{label}</span>;
  }

  return (
    <Link
      href={href}
      className="inline-flex max-w-full items-center gap-2 text-black-80 underline decoration-black-30 underline-offset-2 hover:text-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-40"
    >
      {Icon && entry.cible.libelle ? (
        <Icon nom={entry.cible.libelle} className="size-6 text-[10px]" />
      ) : null}
      <span className="wrap-break-words">{label}</span>
    </Link>
  );
}
