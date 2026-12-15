"use client";

import { Flag, Pencil, Trash2 } from "lucide-react";
import Link from "next/link";
import type { DocumentDetail } from "shared";
import { BottomSheet } from "@/components/ui/bottom-sheet";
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
  return (
    <BottomSheet
      open={open}
      onClose={onClose}
      title="Plus d'options"
      size="sm"
      className="max-h-[85dvh]"
      overlayClassName="z-80"
    >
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
        {doc.statut === "retire" ? null : (
          <DocumentDownloadButton
            documentId={doc.id}
            fileName={doc.titre}
            variant="row"
            onDownloaded={onClose}
          />
        )}
      </div>
    </BottomSheet>
  );
}
