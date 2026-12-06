"use client";

import { Trash2 } from "lucide-react";
import { SelectionCheckbox } from "@/components/ui/selection-checkbox";
import { ViewToggle } from "@/components/ui/view-toggle";
import type { useAdminDocumentsSearch } from "@/hooks/use-admin-documents-search";
import type { SearchView } from "@/lib/document-search";
import { AdminDocumentsFilterSelects } from "./admin-documents-filters";

/** Sélection de la page, suppression groupée, filtres desktop et bascule. */
export function AdminDocumentsToolbar({
  search,
  total,
  selectedCount,
  allSelected,
  someSelected,
  view,
  onToggleAll,
  onDelete,
  onViewChange,
}: {
  search: ReturnType<typeof useAdminDocumentsSearch>;
  total: number;
  selectedCount: number;
  allSelected: boolean;
  someSelected: boolean;
  view: SearchView;
  onToggleAll: (checked: boolean) => void;
  onDelete: () => void;
  onViewChange: (view: SearchView) => void;
}) {
  return (
    <div className="mt-5 flex min-h-10 items-center justify-between gap-3">
      <div className="flex min-w-0 items-center gap-2">
        <SelectionCheckbox
          checked={allSelected}
          indeterminate={someSelected}
          disabled={total === 0}
          onChange={onToggleAll}
          label={
            allSelected
              ? "Désélectionner tous les documents de la page"
              : "Sélectionner tous les documents de la page"
          }
        />
        {selectedCount > 0 ? (
          <>
            <span className="truncate text-sm text-black-60" aria-live="polite">
              {selectedCount} sélectionné{selectedCount > 1 ? "s" : ""}
            </span>
            <button
              type="button"
              onClick={onDelete}
              aria-label={`Supprimer ${selectedCount} document${selectedCount > 1 ? "s" : ""}`}
              className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-md px-2 py-2 text-sm font-semibold text-error transition-colors hover:bg-black-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-40"
            >
              <Trash2 aria-hidden className="size-4" />
              Supprimer
            </button>
          </>
        ) : null}
      </div>

      <div className="flex shrink-0 items-center gap-3">
        <AdminDocumentsFilterSelects search={search} />
        <ViewToggle view={view} onViewChange={onViewChange} />
      </div>
    </div>
  );
}
