"use client";

import { Bookmark } from "lucide-react";
import { useFavoriteToggle } from "@/hooks/use-favorite-document";
import { cn } from "@/lib/utils";

/** Bouton favori autonome : gère l'appel API et l'état optimiste. */
export function FavoriteButton({
  documentId,
  estFavori,
  className,
}: {
  documentId: number;
  estFavori: boolean;
  className?: string;
}) {
  const { toggle, isPending } = useFavoriteToggle(documentId, estFavori);
  const label = estFavori
    ? "Retirer des documents enregistrés"
    : "Enregistrer le document";

  return (
    <button
      type="button"
      aria-label={label}
      aria-pressed={estFavori}
      title={label}
      disabled={isPending}
      onClick={toggle}
      className={cn(
        "flex size-8 shrink-0 cursor-pointer items-center justify-center rounded transition-[color,transform] duration-150 ease-out active:scale-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-40 disabled:cursor-wait disabled:opacity-60 motion-reduce:transition-none",
        estFavori ? "text-black-80" : "text-black-60 hover:text-black-60",
        className,
      )}
    >
      <Bookmark
        aria-hidden
        className={cn("size-6", estFavori && "fill-current")}
      />
    </button>
  );
}
