"use client";

import type { ReactNode } from "react";
import { useState } from "react";
import type { CopyrightReportSearchParams } from "shared";
import { SearchPagination } from "@/components/shared/search-pagination";
import { Button, ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Skeleton } from "@/components/ui/skeleton";
import { useAdminCopyrightReports } from "@/hooks/use-admin-copyright-reports";
import {
  STATUT_DEMANDE_RETRAIT_LABELS,
  STATUT_DEMANDE_RETRAIT_OPTIONS,
} from "@/lib/reports";
import { routes } from "@/lib/routes";
import { cn } from "@/lib/utils";

const PAGE_SIZE = 10;

/** File de demandes de retrait réservée à l'espace admin. */
export function AdminCopyrightReportsContent() {
  const [statut, setStatut] = useState<CopyrightReportSearchParams["statut"]>();
  const [page, setPage] = useState(1);
  const query = useAdminCopyrightReports({ statut, page, pageSize: PAGE_SIZE });
  const reports = query.data?.data ?? [];
  const total = query.data?.total ?? 0;

  function changeStatus(nextStatus?: CopyrightReportSearchParams["statut"]) {
    setStatut(nextStatus);
    setPage(1);
  }

  return (
    <Container className="max-w-360 py-8 lg:py-12">
      <h1 className="text-2xl font-semibold text-black lg:text-3xl">
        Demandes de retrait pour droit d’auteur
      </h1>
      <p className="mt-2 max-w-2xl text-sm leading-relaxed text-black-60">
        Cette file est réservée aux administrateurs. Les modérateurs ne peuvent
        pas consulter ni traiter ces demandes.
      </p>

      <fieldset className="mt-6 flex flex-wrap gap-2">
        <legend className="sr-only">Filtrer par statut</legend>
        <StatusFilterButton
          active={statut === undefined}
          onClick={() => changeStatus()}
        >
          Toutes
        </StatusFilterButton>
        {STATUT_DEMANDE_RETRAIT_OPTIONS.map((option) => (
          <StatusFilterButton
            key={option.value}
            active={statut === option.value}
            onClick={() => changeStatus(option.value)}
          >
            {option.label}
          </StatusFilterButton>
        ))}
      </fieldset>

      {query.isError ? (
        <div className="mt-8 text-center">
          <p role="alert" className="text-sm text-black-70">
            Impossible de charger les demandes de retrait.
          </p>
          <Button
            variant="secondary"
            size="sm"
            className="mt-3"
            onClick={() => void query.refetch()}
            disabled={query.isFetching}
          >
            Réessayer
          </Button>
        </div>
      ) : query.isPending ? (
        <div
          role="status"
          aria-label="Chargement des demandes"
          className="mt-6 space-y-4"
        >
          <Skeleton className="h-36 w-full" />
          <Skeleton className="h-36 w-full" />
        </div>
      ) : reports.length === 0 ? (
        <div className="mt-8 rounded-md border border-black-10 p-8 text-center">
          <h2 className="font-semibold text-black">
            Aucune demande de retrait
          </h2>
          <p className="mt-2 text-sm text-black-60">
            {statut
              ? `Aucune demande avec le statut « ${STATUT_DEMANDE_RETRAIT_LABELS[statut]} ».`
              : "Les nouvelles demandes apparaîtront ici."}
          </p>
        </div>
      ) : (
        <>
          <p className="mt-6 text-sm text-black-60" aria-live="polite">
            {total} demande{total > 1 ? "s" : ""}
            {statut ? ` · ${STATUT_DEMANDE_RETRAIT_LABELS[statut]}` : ""}
          </p>
          <div className="mt-4 space-y-4">
            {reports.map((report) => (
              <article
                key={report.id}
                className="rounded-md border border-black-20 bg-white p-5 lg:p-6"
              >
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <h2 className="text-lg font-semibold leading-snug text-black">
                      {report.titreDocument}
                    </h2>
                    <p className="mt-2 text-sm text-black-70">
                      Demande de {report.nomComplet} · {report.email}
                    </p>
                  </div>
                  <span className="shrink-0 text-sm font-medium text-black-60">
                    {STATUT_DEMANDE_RETRAIT_LABELS[report.statut]}
                  </span>
                </div>
                <p className="mt-3 break-all text-sm text-black-60">
                  Document :{" "}
                  <a
                    href={report.documentUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="underline underline-offset-2"
                  >
                    {report.documentUrl}
                  </a>
                </p>
                <p className="mt-2 text-xs text-black-50">
                  Reçue le{" "}
                  {new Intl.DateTimeFormat("fr-FR", {
                    dateStyle: "medium",
                    timeStyle: "short",
                  }).format(new Date(report.dateSoumission))}
                  {report.preuveNom ? ` · Preuve : ${report.preuveNom}` : ""}
                </p>
                <div className="mt-4">
                  <ButtonLink
                    href={routes.adminCopyrightReport(report.id)}
                    variant="secondary"
                    size="sm"
                  >
                    Examiner
                  </ButtonLink>
                </div>
              </article>
            ))}
          </div>
          <SearchPagination
            page={page}
            total={total}
            pageSize={PAGE_SIZE}
            onPageChange={setPage}
          />
        </>
      )}
    </Container>
  );
}

function StatusFilterButton({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={cn(
        "cursor-pointer rounded-full border px-3 py-1.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-40",
        active
          ? "border-primary bg-primary-5 text-primary"
          : "border-black-20 text-black-70 hover:bg-black-5",
      )}
    >
      {children}
    </button>
  );
}
