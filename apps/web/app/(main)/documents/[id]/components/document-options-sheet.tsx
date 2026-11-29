"use client";

import { Flag, Pencil, Trash2, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef } from "react";
import type { DocumentDetail } from "shared";
import { useBodyScrollLock } from "@/hooks/use-body-scroll-lock";
import { routes } from "@/lib/routes";
import { DocumentDownloadButton } from "./document-download-button";
import { DocumentFavoriteRow } from "./document-favorite-row";
import { DocumentReaction } from "./document-reaction";
import { DocumentShareButton } from "./document-share-button";

export function DocumentOptionsSheet({
  open,
  onClose,
  document: doc,
  onShare,
  onReport,
  onDelete,
  isCopied,
  isOwner = false,
}: {
  open: boolean;
  onClose: () => void;
  document: DocumentDetail;
  onShare: () => void;
  onReport: () => void;
  onDelete: () => void;
  isCopied: boolean;
  isOwner?: boolean;
}) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const titleId = "document-options-title";

  useBodyScrollLock(open);

  useEffect(() => {
    if (!open) {
      return;
    }

    const previousFocus = globalThis.document
      .activeElement as HTMLElement | null;
    const focusTimer = window.setTimeout(() => closeRef.current?.focus(), 0);

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
      }
    }

    globalThis.document.addEventListener("keydown", handleKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      globalThis.document.removeEventListener("keydown", handleKeyDown);
      previousFocus?.focus();
    };
  }, [open, onClose]);

  if (!open) {
    return null;
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      className="fixed inset-0 z-80 flex items-end lg:hidden"
    >
      <button
        type="button"
        aria-label="Fermer les options"
        onClick={onClose}
        className="absolute inset-0 cursor-pointer bg-black-40"
      />

      <div className="relative max-h-[85dvh] w-full overflow-y-auto rounded-t-2xl bg-white">
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-black-10 bg-white px-4 py-3">
          <h2 id={titleId} className="text-md font-semibold text-black">
            Plus d'options
          </h2>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Fermer les options"
            className="flex size-9 cursor-pointer items-center justify-center rounded text-black-60 transition-colors hover:bg-black-5 hover:text-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-40"
          >
            <X aria-hidden className="size-5" />
          </button>
        </div>

        <DocumentReaction document={doc} variant="sheet" />

        {isOwner ? (
          <div className="divide-y divide-black-10 border-t border-black-10">
            <Link
              href={routes.documentEdit(doc.id)}
              onClick={onClose}
              className="flex w-full items-center gap-3 px-4 py-3 text-left text-md font-medium text-black transition-colors hover:bg-black-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-40"
            >
              <Pencil aria-hidden className="size-5 text-black-60" />
              <span>Modifier ce document</span>
            </Link>
            <button
              type="button"
              onClick={onDelete}
              className="flex w-full cursor-pointer items-center gap-3 px-4 py-3 text-left text-md font-medium text-error transition-colors hover:bg-black-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-40"
            >
              <Trash2 aria-hidden className="size-5" />
              <span>Supprimer ce document</span>
            </button>
          </div>
        ) : (
          <div className="border-t border-black-10">
            <button
              type="button"
              onClick={onReport}
              aria-label="Signaler ce document"
              className="flex w-full cursor-pointer items-center gap-3 px-4 py-3 text-left text-md font-medium text-black transition-colors hover:bg-black-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-40"
            >
              <Flag aria-hidden className="size-5" />
              <span>Signaler ce document</span>
            </button>
          </div>
        )}

        <div className="divide-y divide-black-10 border-t border-black-10">
          <DocumentShareButton
            onShare={onShare}
            isCopied={isCopied}
            variant="row"
          />
          {isOwner ? null : (
            <DocumentFavoriteRow
              documentId={doc.id}
              estFavori={doc.estFavori}
              onRequireAuth={onClose}
            />
          )}
          <DocumentDownloadButton
            documentId={doc.id}
            fileName={doc.titre}
            variant="row"
            onDownloaded={onClose}
          />
        </div>
      </div>
    </div>
  );
}
