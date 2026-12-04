"use client";

import { ViewToggle } from "@/components/ui/view-toggle";
import type { SearchView } from "@/lib/document-search";

/** Nombre de résultats + bascule grille/liste. */
export function SearchResultsHeader({
  total,
  query,
  view,
  onViewChange,
  itemLabel = "résultat",
}: {
  total: number;
  query: string;
  view: SearchView;
  onViewChange: (view: SearchView) => void;
  itemLabel?: "résultat" | "document";
}) {
  const count = new Intl.NumberFormat("fr-FR").format(total);
  const trimmedQuery = query.trim();
  const label = total > 1 ? `${itemLabel}s` : itemLabel;

  return (
    <div className="mt-8 flex items-center justify-between gap-4">
      <p className="text-sm text-black-70" aria-live="polite">
        {count} {label}
        {trimmedQuery ? ` pour « ${trimmedQuery} »` : null}
      </p>

      <ViewToggle view={view} onViewChange={onViewChange} />
    </div>
  );
}
