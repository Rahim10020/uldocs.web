"use client";

import { FileQuestion, RefreshCw, Trash2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { ConfirmDialog } from "@/components/shared/confirm-dialog";
import { CopyrightReportDialog } from "@/components/shared/copyright-report-dialog";
import { Button, ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { useDeleteDocument } from "@/hooks/use-delete-document";
import { useDocument } from "@/hooks/use-document";
import { useSession } from "@/hooks/use-session";
import { useShareDocument } from "@/hooks/use-share-document";
import { useSimilarDocuments } from "@/hooks/use-similar-documents";
import { ANALYTICS_EVENTS, trackAnalyticsEvent } from "@/lib/analytics";
import { ApiError } from "@/lib/api/client";
import { documentPageCount, isDocumentOwner } from "@/lib/document-detail";
import { withNextPath } from "@/lib/next-path";
import { profileTabHref } from "@/lib/profile";
import { routes } from "@/lib/routes";
import { DocumentActionBar } from "./document-action-bar";
import { DocumentDetailSkeleton } from "./document-detail-skeleton";
import { DocumentMobileBar } from "./document-mobile-bar";
import { DocumentOptionsSheet } from "./document-options-sheet";
import { DocumentPreview } from "./document-preview";
import { DocumentRemovedNotice } from "./document-removed-notice";
import { DocumentReportDialog } from "./document-report-dialog";
import { DocumentTop } from "./document-top";
import { SimilarDocuments } from "./similar-documents";

export function DocumentDetailPage({ documentId }: { documentId: number }) {
  const query = useDocument(documentId);
  const similar = useSimilarDocuments(query.data);
  const share = useShareDocument(query.data?.titre ?? "Document ulDocs");
  const router = useRouter();
  const { user, isAuthenticated } = useSession();
  const deleteMutation = useDeleteDocument();
  const [pdfPageCount, setPdfPageCount] = useState<number | null>(null);
  const [fullscreen, setFullscreen] = useState(false);
  const [optionsOpen, setOptionsOpen] = useState(false);
  const [reportOpen, setReportOpen] = useState(false);
  const [copyrightReportOpen, setCopyrightReportOpen] = useState(false);
  const [copyrightReportDocument, setCopyrightReportDocument] = useState<
    { title: string; url: string } | undefined
  >();
  const [deleteOpen, setDeleteOpen] = useState(false);
  const sentinelRef = useRef<HTMLDivElement>(null);
  const trackedDocumentIdRef = useRef<number | null>(null);

  useEffect(() => {
    const documentId = query.data?.id;

    if (
      documentId === undefined ||
      trackedDocumentIdRef.current === documentId
    ) {
      return;
    }

    trackedDocumentIdRef.current = documentId;
    trackAnalyticsEvent(ANALYTICS_EVENTS.documentViewed);
  }, [query.data?.id]);

  const closeOptions = useCallback(() => setOptionsOpen(false), []);
  const closeReport = useCallback(() => setReportOpen(false), []);
  const closeCopyrightReport = useCallback(
    () => setCopyrightReportOpen(false),
    [],
  );
  const closeDelete = useCallback(() => setDeleteOpen(false), []);
  const openReport = useCallback(() => {
    if (!isAuthenticated) {
      router.push(withNextPath(routes.login, routes.document(documentId)));
      return;
    }

    setOptionsOpen(false);
    setReportOpen(true);
  }, [isAuthenticated, router, documentId]);
  const openCopyrightReport = useCallback(() => {
    setReportOpen(false);
    setCopyrightReportDocument({
      title: query.data?.titre ?? "",
      url: new URL(
        routes.document(documentId),
        window.location.origin,
      ).toString(),
    });
    setCopyrightReportOpen(true);
  }, [documentId, query.data?.titre]);
  const openDelete = useCallback(() => {
    setOptionsOpen(false);
    deleteMutation.reset();
    setDeleteOpen(true);
  }, [deleteMutation]);

  if (query.isPending) {
    return <DocumentDetailSkeleton />;
  }

  if (query.isError || !query.data) {
    return (
      <DocumentDetailError
        error={query.error}
        onRetry={() => void query.refetch()}
      />
    );
  }

  const doc = query.data;
  const pageCount = documentPageCount(doc, pdfPageCount);
  const isOwner = isDocumentOwner(user, doc);
  // Le fichier d'un document retiré n'est plus servi : ni aperçu ni téléchargement.
  const isRemoved = doc.statut === "retire";

  return (
    <>
      <Container fluid className="pb-24 pt-5 sm:pt-6 lg:pb-8 lg:pt-4">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[minmax(0,1fr)_19rem] xl:grid-cols-[minmax(0,1fr)_20rem]">
          <div className="min-w-0">
            <DocumentTop
              document={doc}
              pageCount={pageCount}
              onReport={openReport}
              isOwner={isOwner}
            />

            <DocumentActionBar
              document={doc}
              onShare={share.share}
              onFullscreen={() => setFullscreen(true)}
              onDelete={openDelete}
              isCopied={share.isCopied}
              isOwner={isOwner}
              className="mt-4"
            />

            <div ref={sentinelRef} aria-hidden className="h-px w-full" />

            <div className="mt-4">
              {isRemoved ? (
                <DocumentRemovedNotice
                  raison={doc.retrait?.raison}
                  date={doc.retrait?.date}
                />
              ) : (
                <DocumentPreview
                  document={doc}
                  fullscreen={fullscreen}
                  onFullscreenChange={setFullscreen}
                  onPageCountChange={setPdfPageCount}
                />
              )}
            </div>
          </div>

          <SimilarDocuments
            documents={similar.documents}
            isPending={similar.isPending}
            isError={similar.isError}
          />
        </div>
      </Container>

      <DocumentMobileBar
        document={doc}
        sentinelRef={sentinelRef}
        onShare={share.share}
        onMore={() => setOptionsOpen(true)}
        isCopied={share.isCopied}
        isOwner={isOwner}
        alwaysVisible={fullscreen}
      />

      <DocumentOptionsSheet
        open={optionsOpen}
        onClose={closeOptions}
        document={doc}
        onShare={share.share}
        onReport={openReport}
        onDelete={openDelete}
        isCopied={share.isCopied}
        isOwner={isOwner}
      />

      <DocumentReportDialog
        open={reportOpen}
        documentId={doc.id}
        documentTitle={doc.titre}
        onClose={closeReport}
        onCopyrightReport={openCopyrightReport}
      />

      <CopyrightReportDialog
        open={copyrightReportOpen}
        onClose={closeCopyrightReport}
        initialDocument={copyrightReportDocument}
      />

      <ConfirmDialog
        open={deleteOpen}
        title="Supprimer ce document ?"
        description={`« ${doc.titre} » sera définitivement supprimé. Cette action est irréversible.`}
        confirmLabel="Supprimer"
        pendingLabel="Suppression…"
        tone="error"
        icon={Trash2}
        isPending={deleteMutation.isPending}
        errorMessage={
          deleteMutation.isError ? "Impossible de supprimer ce document." : null
        }
        onClose={closeDelete}
        onConfirm={() => {
          deleteMutation.mutate(doc.id, {
            onSuccess: () => {
              setDeleteOpen(false);
              router.replace(profileTabHref("documents"));
            },
          });
        }}
      />
    </>
  );
}

function DocumentDetailError({
  error,
  onRetry,
}: {
  error: Error | null;
  onRetry: () => void;
}) {
  const notFound = error instanceof ApiError && error.status === 404;

  return (
    <Container className="py-20">
      <div className="mx-auto flex max-w-md flex-col items-center text-center">
        <FileQuestion aria-hidden className="size-10 text-black-30" />
        <h1 className="mt-4 text-2xl font-bold text-black">
          {notFound
            ? "Document introuvable"
            : "Impossible de charger le document"}
        </h1>
        <p className="mt-2 text-sm text-black-60">
          {notFound
            ? "Ce document n'existe pas ou a été retiré de la plateforme."
            : "Une erreur est survenue pendant le chargement. Réessaie dans un instant."}
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
          <ButtonLink href={routes.documents}>
            Parcourir les documents
          </ButtonLink>
          {notFound ? null : (
            <Button type="button" variant="secondary" onClick={onRetry}>
              <RefreshCw aria-hidden className="size-4" />
              Réessayer
            </Button>
          )}
        </div>
      </div>
    </Container>
  );
}
