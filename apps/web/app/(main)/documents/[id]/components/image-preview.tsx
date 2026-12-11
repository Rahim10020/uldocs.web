"use client";

import { X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { type RefObject, useEffect, useRef, useState } from "react";
import type { DocumentDetail } from "shared";
import { Skeleton } from "@/components/ui/skeleton";
import { useBodyScrollLock } from "@/hooks/use-body-scroll-lock";
import { routes } from "@/lib/routes";
import { cn } from "@/lib/utils";
import { DocumentDownloadButton } from "./document-download-button";
import { PreviewFallback } from "./document-preview-fallback";

type ImageStatus = "loading" | "loaded" | "error";

/**
 * Aperçu intégré d'une image, avec un mode plein écran cohérent avec le
 * lecteur PDF (Échap, focus, blocage du scroll).
 */
export function ImagePreview({
  document: doc,
  fullscreen,
  onFullscreenChange,
}: {
  document: DocumentDetail;
  fullscreen: boolean;
  onFullscreenChange: (fullscreen: boolean) => void;
}) {
  const [status, setStatus] = useState<ImageStatus>("loading");
  const imageRef = useRef<HTMLImageElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useBodyScrollLock(fullscreen);

  // Une image en cache peut être déjà chargée avant l'hydratation.
  useEffect(() => {
    const image = imageRef.current;

    if (image?.complete) {
      setStatus(image.naturalWidth > 0 ? "loaded" : "error");
    }
  }, []);

  useEffect(() => {
    if (!fullscreen) {
      return;
    }

    const previousFocus = globalThis.document
      .activeElement as HTMLElement | null;
    const focusTimer = window.setTimeout(() => closeRef.current?.focus(), 0);

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        onFullscreenChange(false);
      }
    }

    globalThis.document.addEventListener("keydown", handleKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      globalThis.document.removeEventListener("keydown", handleKeyDown);
      previousFocus?.focus();
    };
  }, [fullscreen, onFullscreenChange]);

  return (
    <div
      className={cn(
        fullscreen
          ? "fixed inset-0 z-60 flex h-dvh flex-col overflow-hidden bg-white"
          : "rounded-md border border-black-10 bg-surface",
      )}
    >
      {fullscreen ? (
        <ImageFullscreenHeader
          document={doc}
          onClose={() => onFullscreenChange(false)}
          closeRef={closeRef}
        />
      ) : null}

      {status === "error" ? (
        <PreviewFallback document={doc} fullscreen={fullscreen} />
      ) : (
        <div
          className={cn(
            "flex min-h-0 flex-1 justify-center bg-surface",
            fullscreen
              ? "items-center p-3 pb-20 sm:p-4 lg:p-6"
              : "p-3 sm:p-4 lg:p-6",
          )}
        >
          <div
            className={cn(
              "relative mx-auto w-full max-w-225",
              fullscreen ? "h-full" : "h-[70dvh] min-h-105 max-h-225",
            )}
          >
            <Image
              key={doc.fichierUrl}
              ref={imageRef}
              src={doc.fichierUrl}
              alt={doc.titre}
              fill
              unoptimized
              sizes="(min-width: 1024px) 900px, 100vw"
              onLoad={() => setStatus("loaded")}
              onError={() => setStatus("error")}
              className={cn(
                "object-contain transition-opacity",
                status === "loading" ? "opacity-0" : "opacity-100",
              )}
            />

            {status === "loading" ? (
              <Skeleton className="absolute inset-0 rounded-sm" />
            ) : null}
          </div>
        </div>
      )}
    </div>
  );
}

function ImageFullscreenHeader({
  document: doc,
  onClose,
  closeRef,
}: {
  document: DocumentDetail;
  onClose: () => void;
  closeRef: RefObject<HTMLButtonElement | null>;
}) {
  return (
    <header className="flex h-14 shrink-0 items-center gap-3 border-b border-black-10 bg-white px-3 sm:px-5">
      <Link
        href={routes.home}
        aria-label="ulDocs — Accueil"
        className="shrink-0 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-40"
      >
        <Image
          src="/logo.svg"
          alt="ulDocs"
          width={92}
          height={25}
          unoptimized
          className="h-4 w-auto"
        />
      </Link>

      <span className="hidden min-w-0 truncate text-sm text-black-60 sm:block">
        {doc.titre}
      </span>

      <div className="ml-auto flex items-center gap-2">
        <DocumentDownloadButton
          documentId={doc.id}
          fileName={doc.titre}
          className="h-9 px-3 text-sm"
        />
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Fermer l'aperçu plein écran"
          title="Fermer"
          className="flex size-10 cursor-pointer items-center justify-center rounded bg-black-5 text-black-60 transition-colors hover:text-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-40"
        >
          <X aria-hidden className="size-6" />
        </button>
      </div>
    </header>
  );
}
