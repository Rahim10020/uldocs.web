"use client";

import { FileWarning, RotateCcw } from "lucide-react";
import type { DocumentDetail } from "shared";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { DocumentDownloadButton } from "./document-download-button";

/**
 * Repli affiché quand un aperçu intégré n'est pas disponible ou a échoué.
 * Propose toujours le téléchargement du document.
 */
export function PreviewFallback({
  document: doc,
  fullscreen,
  onRetry,
}: {
  document: DocumentDetail;
  fullscreen: boolean;
  onRetry?: () => void;
}) {
  return (
    <div
      className={cn(
        "flex flex-1 flex-col items-center justify-center px-6 py-16 text-center",
        !fullscreen && "min-h-105",
      )}
    >
      <FileWarning aria-hidden className="size-10 text-black-30" />
      <h2 className="mt-4 text-lg font-semibold text-black">
        Aperçu indisponible
      </h2>
      <p className="mt-2 max-w-sm text-sm text-black-60">
        {onRetry
          ? "L'aperçu n'a pas pu être chargé."
          : "Ce format n'a pas d'aperçu intégré, ou son aperçu n'est pas disponible."}{" "}
        Tu peux toujours le télécharger.
      </p>
      <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
        <DocumentDownloadButton documentId={doc.id} fileName={doc.titre} />
        {onRetry ? (
          <Button type="button" variant="secondary" onClick={onRetry}>
            <RotateCcw aria-hidden className="size-4" />
            Réessayer
          </Button>
        ) : null}
      </div>
    </div>
  );
}
