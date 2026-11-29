"use client";

import type { UseQueryResult } from "@tanstack/react-query";
import type { LucideIcon } from "lucide-react";
import { Check, RefreshCw, Search, Trash2 } from "lucide-react";
import type { Route } from "next";
import { useEffect, useMemo, useRef, useState } from "react";
import type { DocumentListItem, Paginated } from "shared";
import { ConfirmDialog } from "@/components/shared/confirm-dialog";
import {
  DocumentCard,
  DocumentCardSkeleton,
} from "@/components/shared/document-card";
import { SearchPagination } from "@/components/shared/search-pagination";
import { SearchResultsHeader } from "@/components/shared/search-results-header";
import { Button, ButtonLink } from "@/components/ui/button";
import { SearchInput } from "@/components/ui/search-input";
import { useProfileDocumentBulkAction } from "@/hooks/use-profile-document-bulk-action";
import { useAllProfileDocuments } from "@/hooks/use-profile-documents";
import type { SearchView } from "@/lib/document-search";
import { filterProfileDocuments, PROFILE_PAGE_SIZE } from "@/lib/profile";

const PROFILE_GRID_SKELETON_KEYS = ["one", "two", "three", "four"] as const;

export type DocumentsQuery = UseQueryResult<Paginated<DocumentListItem>>;

export type ProfileEmptyState = {
  icon?: LucideIcon;
  title: string;
  description: string;
  action?: {
    label: string;
    href: Route;
  };
};

/** Grille paginée de documents utilisée par le profil privé et public. */
export function ProfileDocumentGrid({
  query,
  page,
  onPageChange,
  emptyState,
  onlyFavorites = false,
  manageDocuments = false,
}: {
  query: DocumentsQuery;
  page: number;
  onPageChange: (page: number) => void;
  emptyState: ProfileEmptyState;
  onlyFavorites?: boolean;
  manageDocuments?: boolean;
}) {
  const [search, setSearch] = useState("");
  const [selectionMode, setSelectionMode] = useState(false);
  const [excludedIds, setExcludedIds] = useState<Set<number>>(() => new Set());
  const [deleteConfirmationOpen, setDeleteConfirmationOpen] = useState(false);
  const [view, setView] = useState<SearchView>("grid");
  const masterCheckboxRef = useRef<HTMLInputElement>(null);
  const bulkAction = useProfileDocumentBulkAction();
  const needsAllDocuments =
    manageDocuments && (Boolean(search.trim()) || selectionMode);
  const allDocumentsQuery = useAllProfileDocuments(
    onlyFavorites ? "favorites" : "mine",
    needsAllDocuments,
  );

  const sourceDocuments = needsAllDocuments
    ? (allDocumentsQuery.data ?? [])
    : (query.data?.data ?? []);
  const matchingDocuments = useMemo(
    () => filterProfileDocuments(sourceDocuments, search),
    [sourceDocuments, search],
  );
  const total = needsAllDocuments
    ? matchingDocuments.length
    : (query.data?.total ?? 0);
  const documents = needsAllDocuments
    ? matchingDocuments.slice(
        (page - 1) * PROFILE_PAGE_SIZE,
        page * PROFILE_PAGE_SIZE,
      )
    : matchingDocuments;
  const selectedIds = selectionMode
    ? matchingDocuments
        .filter((document) => !excludedIds.has(document.id))
        .map((document) => document.id)
    : [];
  const selectedCount = selectedIds.length;
  const allSelected = total > 0 && selectedCount === total;
  const allDocumentsError = needsAllDocuments && allDocumentsQuery.isError;
  const isLoading =
    query.isPending || (needsAllDocuments && allDocumentsQuery.isPending);

  useEffect(() => {
    if (masterCheckboxRef.current) {
      masterCheckboxRef.current.indeterminate =
        selectionMode && selectedCount > 0 && selectedCount < total;
    }
  }, [selectionMode, selectedCount, total]);

  function handleSearchChange(value: string) {
    setSearch(value);
    setSelectionMode(false);
    setExcludedIds(new Set());
    onPageChange(1);
  }

  function handleMasterSelection() {
    if (allSelected) {
      setSelectionMode(false);
      setExcludedIds(new Set());
      return;
    }

    setSelectionMode(true);
    setExcludedIds(new Set());
  }

  function toggleDocumentSelection(id: number) {
    setSelectionMode(true);
    setExcludedIds((current) => {
      const next = new Set(current);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  }

  function handleBulkAction() {
    bulkAction.mutate(
      {
        ids: selectedIds,
        action: onlyFavorites ? "remove-favorite" : "delete",
      },
      {
        onSuccess: () => {
          setDeleteConfirmationOpen(false);
          setSelectionMode(false);
          setExcludedIds(new Set());
        },
      },
    );
  }

  if (query.isError || allDocumentsError) {
    return (
      <div className="rounded-md border border-black-10 bg-surface p-8 text-center">
        <p className="text-sm text-black-70">
          Impossible de charger ces documents pour le moment.
        </p>
        <Button
          variant="secondary"
          className="mt-4"
          onClick={() =>
            void (allDocumentsError
              ? allDocumentsQuery.refetch()
              : query.refetch())
          }
        >
          <RefreshCw aria-hidden className="size-4" />
          Réessayer
        </Button>
      </div>
    );
  }

  if (isLoading) {
    return <ProfileGridSkeleton />;
  }

  return (
    <>
      {manageDocuments ? (
        <div className="mt-5">
          <SearchInput
            value={search}
            onChange={handleSearchChange}
            ariaLabel="Rechercher dans mes documents"
            placeholder="Recherche tes documents..."
            withLeadingIcon
          />
        </div>
      ) : null}

      {manageDocuments && total > 0 ? (
        <SearchResultsHeader
          total={total}
          query={search}
          view={view}
          onViewChange={setView}
          itemLabel="document"
        />
      ) : null}

      {manageDocuments ? (
        <div className="mt-5 flex min-h-10 items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3">
            <label className="flex size-11 shrink-0 cursor-pointer items-center justify-center">
              <input
                ref={masterCheckboxRef}
                type="checkbox"
                checked={allSelected}
                disabled={total === 0}
                onChange={handleMasterSelection}
                aria-label={
                  allSelected
                    ? "Désélectionner tous les résultats"
                    : "Sélectionner tous les résultats"
                }
                className="size-6 cursor-pointer accent-black disabled:cursor-not-allowed"
              />
            </label>
            {selectionMode ? (
              <span
                className="truncate text-sm text-black-60"
                aria-live="polite"
              >
                {selectedCount} sélectionné{selectedCount > 1 ? "s" : ""}
              </span>
            ) : null}
          </div>
          {selectionMode && selectedCount > 0 ? (
            <button
              type="button"
              onClick={() => {
                bulkAction.reset();
                setDeleteConfirmationOpen(true);
              }}
              className="inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-md px-2 py-2 text-sm font-semibold text-error hover:bg-black-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-40"
            >
              <Trash2 aria-hidden className="size-4" />
              {onlyFavorites ? "Tout retirer" : "Tout supprimer"}
            </button>
          ) : null}
        </div>
      ) : null}

      {matchingDocuments.length === 0 ? (
        search.trim() ? (
          <div className="mt-6 rounded-md border border-black-10 bg-surface p-8 text-center">
            <Search aria-hidden className="mx-auto size-8 text-black-40" />
            <p className="mt-3 text-sm text-black-60">
              Aucun document ne correspond à « {search.trim()} ».
            </p>
          </div>
        ) : (
          <ProfileEmpty {...emptyState} />
        )
      ) : (
        <div
          className={
            view === "list"
              ? "mt-4 space-y-4"
              : manageDocuments
                ? "mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3 md:gap-6 lg:grid-cols-4"
                : "grid grid-cols-2 gap-4 sm:grid-cols-3 md:gap-6 lg:grid-cols-4"
          }
        >
          {documents.map((document) => (
            <div key={document.id} className="relative">
              <DocumentCard
                document={document}
                variant={view === "list" ? "search-list" : "search-grid"}
                preferFavoriteAction={onlyFavorites}
              />
              {manageDocuments && selectionMode ? (
                <label className="absolute left-2 top-2 z-20 flex size-12 cursor-pointer items-center justify-center  bg-white shadow-sm">
                  <input
                    type="checkbox"
                    checked={!excludedIds.has(document.id)}
                    onChange={() => toggleDocumentSelection(document.id)}
                    aria-label={`Sélectionner ${document.titre}`}
                    className="size-5 cursor-pointer accent-black"
                  />
                </label>
              ) : null}
            </div>
          ))}
        </div>
      )}

      {matchingDocuments.length > 0 && total > PROFILE_PAGE_SIZE ? (
        <SearchPagination
          page={page}
          total={total}
          pageSize={PROFILE_PAGE_SIZE}
          onPageChange={onPageChange}
        />
      ) : null}

      <ConfirmDialog
        open={deleteConfirmationOpen}
        title={
          onlyFavorites
            ? "Retirer ces documents des enregistrés ?"
            : `Supprimer ${selectedCount} document${selectedCount === 1 ? "" : "s"} ?`
        }
        description={
          onlyFavorites
            ? `${selectedCount} document${selectedCount === 1 ? "" : "s"} ${selectedCount === 1 ? "sera retiré" : "seront retirés"} de tes documents enregistrés.`
            : `${selectedCount} document${selectedCount === 1 ? "" : "s"} publié${selectedCount === 1 ? "" : "s"} ${selectedCount === 1 ? "sera définitivement supprimé" : "seront définitivement supprimés"}. Cette action est irréversible.`
        }
        confirmLabel={onlyFavorites ? "Tout retirer" : "Tout supprimer"}
        pendingLabel={
          onlyFavorites ? "Retrait en cours…" : "Suppression en cours…"
        }
        tone={onlyFavorites ? "warning" : "error"}
        icon={onlyFavorites ? Check : Trash2}
        isPending={bulkAction.isPending}
        errorMessage={
          bulkAction.isError
            ? onlyFavorites
              ? "Impossible de retirer tous ces documents des enregistrés."
              : "Impossible de supprimer tous ces documents."
            : null
        }
        onClose={() => setDeleteConfirmationOpen(false)}
        onConfirm={handleBulkAction}
      />
    </>
  );
}

function ProfileEmpty({
  icon: Icon,
  title,
  description,
  action,
}: ProfileEmptyState) {
  return (
    <div className="mx-auto max-w-lg rounded-md border border-black-10 bg-surface p-8 text-center">
      {Icon ? (
        <span className="mx-auto flex size-14 items-center justify-center rounded-full bg-white text-black-40">
          <Icon aria-hidden className="size-7" />
        </span>
      ) : null}
      <h2 className="mt-5 text-xl font-semibold text-black">{title}</h2>
      <p className="mt-2 text-sm text-black-60">{description}</p>
      {action ? (
        <ButtonLink href={action.href} className="mt-6">
          {action.label}
        </ButtonLink>
      ) : null}
    </div>
  );
}

function ProfileGridSkeleton() {
  return (
    <div
      role="status"
      aria-label="Chargement des documents"
      className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:gap-6 lg:grid-cols-4"
    >
      {PROFILE_GRID_SKELETON_KEYS.map((key) => (
        <DocumentCardSkeleton key={key} variant="search-grid" />
      ))}
    </div>
  );
}
