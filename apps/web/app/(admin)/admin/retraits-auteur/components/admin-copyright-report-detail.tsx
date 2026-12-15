"use client";

import { ArrowLeft, ExternalLink } from "lucide-react";
import { useState } from "react";
import type { ActionDemandeRetrait } from "shared";
import { Button, ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { FormField, formControlClass } from "@/components/ui/form-field";
import { Skeleton } from "@/components/ui/skeleton";
import {
  useAdminCopyrightReport,
  useDecideAdminCopyrightReport,
} from "@/hooks/use-admin-copyright-reports";
import { copyrightDecisionErrorMessage } from "@/lib/copyright";
import {
  MODERATION_REASON_MAX_LENGTH,
  MODERATION_REASON_MIN_LENGTH,
  STATUT_DEMANDE_RETRAIT_LABELS,
} from "@/lib/reports";
import { routes } from "@/lib/routes";

/** Détail et traitement admin d'une demande de retrait. */
export function AdminCopyrightReportDetail({ reportId }: { reportId: number }) {
  const query = useAdminCopyrightReport(reportId);
  const decisionMutation = useDecideAdminCopyrightReport(reportId);
  const [reason, setReason] = useState("");
  const [validationError, setValidationError] = useState<string | null>(null);

  async function decide(decision: ActionDemandeRetrait) {
    const trimmedReason = reason.trim();

    if (
      trimmedReason.length < MODERATION_REASON_MIN_LENGTH ||
      trimmedReason.length > MODERATION_REASON_MAX_LENGTH
    ) {
      setValidationError(
        `La raison doit contenir entre ${MODERATION_REASON_MIN_LENGTH} et ${MODERATION_REASON_MAX_LENGTH} caractères.`,
      );
      return;
    }

    setValidationError(null);
    try {
      await decisionMutation.mutateAsync({ decision, raison: trimmedReason });
    } catch {
      // Le message de l'erreur est rendu sous le formulaire.
    }
  }

  if (query.isPending) {
    return (
      <Container className="max-w-3xl py-8 lg:py-12">
        <Skeleton className="h-8 w-72" />
        <Skeleton className="mt-8 h-72 w-full" />
      </Container>
    );
  }

  if (query.isError || !query.data) {
    return (
      <Container className="max-w-3xl py-8 lg:py-12">
        <h1 className="text-2xl font-semibold text-black">
          Demande indisponible
        </h1>
        <p role="alert" className="mt-3 text-sm text-black-60">
          Impossible de charger cette demande. Elle n’existe peut-être plus ou
          ton compte n’a pas les droits d’accès.
        </p>
        <div className="mt-5 flex gap-3">
          <Button
            variant="secondary"
            onClick={() => void query.refetch()}
            disabled={query.isFetching}
          >
            Réessayer
          </Button>
          <ButtonLink href={routes.adminCopyrightReports} variant="ghost">
            Retour à la file
          </ButtonLink>
        </div>
      </Container>
    );
  }

  const report = query.data;
  const isPending = report.statut === "en_attente";

  return (
    <Container className="max-w-3xl py-8 lg:py-12">
      <ButtonLink
        href={routes.adminCopyrightReports}
        variant="ghost"
        size="sm"
        className="mb-6"
      >
        <ArrowLeft aria-hidden className="size-4" />
        Retour à la file
      </ButtonLink>

      <article>
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="text-sm font-medium text-black-50">
              Demande de retrait #{report.id}
            </p>
            <h1 className="mt-1 text-2xl font-semibold text-black lg:text-3xl">
              {report.titreDocument}
            </h1>
          </div>
          <span className="rounded-full bg-black-5 px-3 py-1.5 text-sm font-medium text-black-70">
            {STATUT_DEMANDE_RETRAIT_LABELS[report.statut]}
          </span>
        </div>

        <section className="mt-8 rounded-md border border-black-10 p-5">
          <h2 className="font-semibold text-black">Demandeur</h2>
          <dl className="mt-3 grid gap-3 text-sm sm:grid-cols-2">
            <div>
              <dt className="text-black-50">Nom</dt>
              <dd className="mt-0.5 text-black">{report.nomComplet}</dd>
            </div>
            <div>
              <dt className="text-black-50">Email</dt>
              <dd className="mt-0.5 break-all text-black">{report.email}</dd>
            </div>
            <div>
              <dt className="text-black-50">Reçue le</dt>
              <dd className="mt-0.5 text-black">
                {new Intl.DateTimeFormat("fr-FR", {
                  dateStyle: "full",
                  timeStyle: "short",
                }).format(new Date(report.dateSoumission))}
              </dd>
            </div>
            <div>
              <dt className="text-black-50">Preuve jointe</dt>
              <dd className="mt-0.5 text-black">
                {report.preuveUrl && report.preuveNom ? (
                  <a
                    href={report.preuveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="underline underline-offset-2"
                  >
                    {report.preuveNom}
                  </a>
                ) : (
                  (report.preuveNom ?? "Aucune")
                )}
              </dd>
            </div>
          </dl>
        </section>

        <section className="mt-8">
          <h2 className="font-semibold text-black">Document concerné</h2>
          <a
            href={report.documentUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-2 inline-flex max-w-full items-start gap-2 break-all text-sm text-primary underline underline-offset-2"
          >
            {report.documentUrl}
            <ExternalLink aria-hidden className="mt-0.5 size-4 shrink-0" />
          </a>
        </section>

        <section className="mt-8">
          <h2 className="font-semibold text-black">Motif de la demande</h2>
          <p className="mt-2 whitespace-pre-wrap text-sm leading-relaxed text-black-70">
            {report.message}
          </p>
          <p className="mt-3 text-xs text-black-50">
            Le demandeur certifie être l’auteur de l’œuvre ou son représentant
            légal.
          </p>
        </section>

        {report.decision ? (
          <section className="mt-8 rounded-md border border-black-10 p-5">
            <h2 className="font-semibold text-black">
              Décision :{" "}
              {report.decision === "retirer"
                ? "Document retiré"
                : "Demande refusée"}
            </h2>
            <p className="mt-2 text-sm text-black-70">
              {report.raisonDecision}
            </p>
            <p className="mt-3 text-xs text-black-50">
              Traité par {report.traitePar?.nom ?? "un administrateur"}
              {report.dateTraitement
                ? ` · ${new Intl.DateTimeFormat("fr-FR", {
                    dateStyle: "medium",
                    timeStyle: "short",
                  }).format(new Date(report.dateTraitement))}`
                : ""}
            </p>
          </section>
        ) : null}

        {isPending ? (
          <section className="mt-8 border-t border-black-10 pt-6">
            <h2 className="text-lg font-semibold text-black">
              Traiter la demande
            </h2>
            <p className="mt-1 text-sm text-black-60">
              Une décision entraîne le retrait du document ou le refus de la
              demande. Elle ne pourra plus être modifiée ensuite.
            </p>
            <FormField
              id="copyright-decision-reason"
              label="Raison de la décision"
              required
              error={validationError ?? undefined}
            >
              <textarea
                id="copyright-decision-reason"
                value={reason}
                onChange={(event) => setReason(event.target.value)}
                maxLength={MODERATION_REASON_MAX_LENGTH}
                rows={4}
                disabled={decisionMutation.isPending}
                className={formControlClass}
                placeholder="Explique les éléments vérifiés et la décision prise…"
              />
            </FormField>
            <p className="mt-1 text-right text-xs text-black-50">
              {reason.trim().length}/{MODERATION_REASON_MAX_LENGTH}
            </p>
            {decisionMutation.isError ? (
              <p role="alert" className="mt-3 text-sm text-error">
                {copyrightDecisionErrorMessage(decisionMutation.error)}
              </p>
            ) : null}
            <div className="mt-4 flex flex-col gap-3 sm:flex-row">
              <Button
                onClick={() => void decide("retirer")}
                disabled={decisionMutation.isPending}
              >
                {decisionMutation.isPending
                  ? "Enregistrement…"
                  : "Retirer le document"}
              </Button>
              <Button
                variant="secondary"
                onClick={() => void decide("refuser")}
                disabled={decisionMutation.isPending}
              >
                Refuser la demande
              </Button>
            </div>
          </section>
        ) : null}
      </article>
    </Container>
  );
}
