"use client";

import { Maximize2 } from "lucide-react";
import type { DocumentDetail } from "shared";
import { DocumentOwnerMenu } from "@/components/shared/document-owner-menu";
import { FavoriteButton } from "@/components/shared/favorite-button";
import { getPreviewKind } from "@/lib/document-detail";
import { cn } from "@/lib/utils";
import { DocumentDownloadButton } from "./document-download-button";
import { DocumentShareButton } from "./document-share-button";

export function DocumentActionBar({
  document,
  onShare,
  onFullscreen,
  onDelete,
  isCopied,
  isOwner = false,
  className,
}: {
  document: DocumentDetail;
  onShare: () => void;
  onFullscreen: () => void;
  onDelete: () => void;
  isCopied: boolean;
  isOwner?: boolean;
  className?: string;
}) {
  const isRemoved = document.statut === "retire";
  const canFullscreen =
    !isRemoved &&
    Boolean(document.fichierUrl) &&
    getPreviewKind(document.format) !== "unsupported";

  return (
    <div
      className={cn(
        "z-40 flex flex-wrap items-center gap-2 border-b border-black-10 bg-white/95 py-3 backdrop-blur lg:sticky lg:top-14",
        className,
      )}
    >
      <div className="flex min-w-0 flex-1 items-center gap-2 lg:gap-4">
        {isRemoved ? null : (
          <DocumentDownloadButton
            documentId={document.id}
            fileName={document.titre}
            className="h-10 rounded-sm lg:rounded-md min-w-0 flex-1 sm:min-w-42 sm:flex-none"
          />
        )}
        {isOwner ? null : (
          <FavoriteButton
            documentId={document.id}
            estFavori={document.estFavori}
            className="hidden size-10 lg:flex"
          />
        )}
        <DocumentShareButton
          onShare={onShare}
          isCopied={isCopied}
          className="hidden lg:flex"
        />
        {isOwner ? (
          <DocumentOwnerMenu
            document={document}
            orientation="horizontal"
            placement="down"
            onDelete={onDelete}
            className="hidden lg:block"
            triggerClassName="size-10"
          />
        ) : null}
      </div>

      <div className="ml-auto">
        {canFullscreen ? (
          <button
            type="button"
            onClick={onFullscreen}
            aria-label="Ouvrir l'aperçu en plein écran"
            title="Plein écran"
            className="flex size-10 cursor-pointer items-center justify-center rounded text-black-60 transition-colors bg-primary-5 hover:text-black-90 focus-visible:bg-black-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-40"
          >
            <Maximize2 aria-hidden className="size-6" />
          </button>
        ) : null}
      </div>
    </div>
  );
}
