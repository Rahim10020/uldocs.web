"use client";

import { FileCheck } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import type { DocumentListItem } from "shared";
import { SearchPagination } from "@/components/shared/search-pagination";
import { Button, ButtonLink } from "@/components/ui/button";
import { FormatBadge } from "@/components/ui/format-badge";
import { Skeleton } from "@/components/ui/skeleton";
import { usePendingDocumentDecision } from "@/hooks/use-pending-document-decision";
import { usePendingDocuments } from "@/hooks/use-pending-documents";
import { useSession } from "@/hooks/use-session";
import { TYPE_DOCUMENT_LABELS } from "@/lib/document-labels";
import { formatRelativeTime } from "@/lib/format";
import { MODERATION_PAGE_SIZE } from "@/lib/moderation";
import { pendingDocumentErrorMessage } from "@/lib/reports";
import { routes } from "@/lib/routes";
import { ModerationCardsSkeleton } from "./moderation-skeleton";
import { RefuseDocumentDialog } from "./refuse-document-dialog";

/** File des documents en attente de validation, du plus ancien au plus récent. */
export function PendingDocumentsQueue({
  page,
  onPageChange,
}: {
  page: number;
  onPageChange: (page: number) => void;
}) {
  const query = usePendingDocuments(page, MODERATION_PAGE_SIZE);
  const { user } = useSession();
  const [status, setStatus] = useState("");
  const documents = query.data?.data ?? [];
  const total = query.data?.total ?? 0;
  const lastPage = Math.max(1, Math.ceil(total / MODERATION_PAGE_SIZE));

  // La dernière carte d'une page vient d'être traitée : revenir à une page
  // qui existe encore.
  useEffect(() => {
    if (!query.isPlaceholderData && query.isSuccess && page > lastPage) {
      onPageChange(lastPage);
    }
  }, [lastPage, onPageChange, page, query.isPlaceholderData, query.isSuccess]);

  return (
    <>
      <div className="mt-6 lg:mt-10">
        <PendingCount
          count={query.data?.total}
          isPending={query.isPending}
          isError={query.isError}
        />
      </div>

      <p className="sr-only" aria-live="polite">
        {status}
      </p>

      {query.isError ? (
        <div className="mt-6 p-8 text-center">
          <p className="text-sm text-black-70">
            Impossible de charger les documents en attente pour le moment.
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
        <ModerationCardsSkeleton />
      ) : total === 0 ? (
        <div className="mt-6 p-8 text-center sm:p-10">
          <span className="mx-auto flex size-12 items-center justify-center rounded-full text-black-50">
            <FileCheck aria-hidden className="size-6" />
          </span>
          <h2 className="mt-4 text-lg font-semibold text-black">
            Aucun document en attente
          </h2>
          <p className="mt-2 text-sm text-black-60">
            Tous les documents importés ont été traités.
          </p>
        </div>
      ) : (
        <>
          <div className="mt-6 space-y-4">
            {documents.map((document) => (
              <PendingDocumentCard
                key={document.id}
                document={document}
                canDecide={
                  user?.role === "admin" || document.uploader.id !== user?.id
                }
                onDecided={setStatus}
              />
            ))}
          </div>

          <SearchPagination
            page={page}
            total={total}
            pageSize={MODERATION_PAGE_SIZE}
            onPageChange={onPageChange}
          />
        </>
      )}
    </>
  );
}

function PendingCount({
  count,
  isPending,
  isError,
}: {
  count: number | undefined;
  isPending: boolean;
  isError: boolean;
}) {
  if (isPending) {
    return <Skeleton className="h-5 w-52" />;
  }

  if (isError || count === undefined) {
    return (
      <p className="text-sm font-medium text-black-60">
        Documents en attente de validation
      </p>
    );
  }

  return (
    <p className="text-sm font-medium text-black">
      {count} document{count > 1 ? "s" : ""} en attente de validation
    </p>
  );
}

const LINK_CLASS =
  "font-medium text-black-80 lg:text-black-70 underline decoration-black-60 lg:decoration-black-50 underline-offset-2 transition-colors hover:text-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-40";

/** Carte d'un document en attente : consulter, publier ou refuser. */
export function PendingDocumentCard({
  document,
  canDecide,
  onDecided,
}: {
  document: DocumentListItem;
  canDecide: boolean;
  onDecided: (message: string) => void;
}) {
  const mutation = usePendingDocumentDecision();
  const [refusing, setRefusing] = useState(false);
  const pendingDecision = mutation.isPending
    ? mutation.variables?.payload.decision
    : undefined;
  const errorMessage = mutation.isError
    ? pendingDocumentErrorMessage(mutation.error)
    : null;

  function publish() {
    mutation.mutate(
      { documentId: document.id, payload: { decision: "publier" } },
      { onSuccess: () => onDecided(`« ${document.titre} » est publié.`) },
    );
  }

  function refuse(raison: string) {
    mutation.mutate(
      { documentId: document.id, payload: { decision: "refuser", raison } },
      {
        onSuccess: () => {
          setRefusing(false);
          onDecided(`« ${document.titre} » est refusé.`);
        },
      },
    );
  }

  return (
    <article className="rounded-md border border-black-20 bg-white p-5 lg:p-6">
      <div className="flex items-start gap-3">
        <FormatBadge format={document.format} className="mt-0.5" />
        <h2 className="text-lg font-semibold leading-snug text-black">
          {document.titre}
        </h2>
      </div>

      <dl className="mt-4 space-y-1.5 text-sm text-black-70">
        <div>
          <dt className="inline">Matière : </dt>
          <dd className="inline">
            {document.ue.nom} · {document.niveau} · {document.filiere.nom}
          </dd>
        </div>
        <div>
          <dt className="inline">Type : </dt>
          <dd className="inline">
            {TYPE_DOCUMENT_LABELS[document.type]} {document.anneeAcademique}
          </dd>
        </div>
        <div>
          <dt className="inline">Importé par : </dt>
          <dd className="inline">
            <Link
              href={routes.profileById(document.uploader.id)}
              className={LINK_CLASS}
            >
              {document.uploader.nom}
            </Link>{" "}
            · {formatRelativeTime(document.dateUpload)}
          </dd>
        </div>
      </dl>

      {errorMessage && !refusing ? (
        <p role="alert" className="mt-4 text-sm text-error">
          {errorMessage}
        </p>
      ) : null}

      <div className="mt-4 flex flex-wrap justify-end gap-2 lg:justify-start">
        <ButtonLink
          href={routes.document(document.id)}
          variant="secondary"
          size="sm"
          className="min-w-24"
        >
          Consulter
        </ButtonLink>
        {canDecide ? (
          <>
            <Button
              variant="secondary"
              size="sm"
              className="min-w-24"
              disabled={mutation.isPending}
              onClick={() => {
                mutation.reset();
                setRefusing(true);
              }}
            >
              Refuser
            </Button>
            <Button
              size="sm"
              className="min-w-24"
              disabled={mutation.isPending}
              onClick={publish}
            >
              {pendingDecision === "publier" ? "Publication…" : "Publier"}
            </Button>
          </>
        ) : null}
      </div>

      {canDecide ? null : (
        <p className="mt-3 text-xs text-black-60">
          Un autre membre de l&apos;équipe doit valider ton document.
        </p>
      )}

      <RefuseDocumentDialog
        open={refusing}
        documentTitle={document.titre}
        isPending={pendingDecision === "refuser"}
        errorMessage={refusing ? errorMessage : null}
        onClose={() => {
          setRefusing(false);
          mutation.reset();
        }}
        onConfirm={refuse}
      />
    </article>
  );
}
