"use client";

import { Search, Trash2 } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Breadcrumb } from "@/components/shared/breadcrumb";
import { ConfirmDialog } from "@/components/shared/confirm-dialog";
import { DocumentCard } from "@/components/shared/document-card";
import { ResetFiltersButton } from "@/components/shared/reset-filters-button";
import { SearchPagination } from "@/components/shared/search-pagination";
import { Button } from "@/components/ui/button";
import { SelectionCheckbox } from "@/components/ui/selection-checkbox";
import { useAdminDocumentBulkDelete } from "@/hooks/use-admin-document-bulk-delete";
import { useAdminDocumentsSearch } from "@/hooks/use-admin-documents-search";
import { useAdminDocuments } from "@/hooks/use-admin-search";
import { ADMIN_DOCUMENTS_PAGE_SIZE } from "@/lib/admin-documents";
import type { SearchView } from "@/lib/document-search";
import { formatNumber } from "@/lib/format";
import { routes } from "@/lib/routes";
import { AdminDocumentMenu } from "./admin-document-menu";
import { AdminDocumentsFilters } from "./admin-documents-filters";
import { AdminDocumentsSkeleton } from "./admin-documents-skeleton";
import { AdminDocumentsToolbar } from "./admin-documents-toolbar";

/** Liste complète des documents de la plateforme, tous statuts confondus. */
export function AdminDocumentsContent() {
  const search = useAdminDocumentsSearch();
  const documentsQuery = useAdminDocuments(search.params, { enabled: true });
  const bulkDelete = useAdminDocumentBulkDelete();
  const [view, setView] = useState<SearchView>("grid");
  const [selectedIds, setSelectedIds] = useState<Set<number>>(() => new Set());
  const [confirmOpen, setConfirmOpen] = useState(false);
  const previousParamsRef = useRef(search.params);

  const data = documentsQuery.data;
  const documents = data?.data ?? [];
  const total = data?.total ?? 0;
  const selectedCount = selectedIds.size;
  const allSelected =
    documents.length > 0 &&
    documents.every((document) => selectedIds.has(document.id));
  const someSelected = selectedCount > 0 && !allSelected;

  useEffect(() => {
    if (previousParamsRef.current === search.params) {
      return;
    }

    previousParamsRef.current = search.params;
    setSelectedIds(new Set());
  }, [search.params]);

  useEffect(() => {
    if (!data) {
      return;
    }

    const visibleIds = new Set(data.data.map((document) => document.id));

    setSelectedIds((current) => {
      if (current.size === 0) {
        return current;
      }

      const next = new Set([...current].filter((id) => visibleIds.has(id)));

      return next.size === current.size ? current : next;
    });
  }, [data]);

  function handleToggleAll(checked: boolean) {
    setSelectedIds(
      checked ? new Set(documents.map((document) => document.id)) : new Set(),
    );
  }

  function toggleDocument(id: number) {
    setSelectedIds((current) => {
      const next = new Set(current);

      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }

      return next;
    });
  }

  function openDeleteConfirmation() {
    bulkDelete.reset();
    setConfirmOpen(true);
  }

  function handleConfirmDelete() {
    const ids = [...selectedIds];

    bulkDelete.mutate(ids, {
      onSuccess: () => {
        setConfirmOpen(false);
        setSelectedIds(new Set());

        if (ids.length === documents.length) {
          search.setPage(1);
        }
      },
    });
  }

  return (
    <section className="mx-auto w-full max-w-[90rem]">
      <div className="flex flex-col gap-2">
        <Breadcrumb
          items={[
            { label: "Admin", href: routes.admin },
            { label: "Documents" },
          ]}
          className="xl:hidden"
        />
        <h1 className="text-2xl font-semibold text-black lg:text-3xl">
          Documents
          {data ? ` (${formatNumber(total)})` : null}
        </h1>
        <p className="text-sm text-black-60">
          Tous les documents de la plateforme
        </p>
      </div>

      <AdminDocumentsFilters search={search} />

      <AdminDocumentsToolbar
        search={search}
        total={total}
        selectedCount={selectedCount}
        allSelected={allSelected}
        someSelected={someSelected}
        view={view}
        onToggleAll={handleToggleAll}
        onDelete={openDeleteConfirmation}
        onViewChange={setView}
      />

      {documentsQuery.isError ? (
        <div
          role="alert"
          className="mt-6 rounded-xl border border-black-10 bg-white p-8 text-center"
        >
          <p className="text-sm text-black-70">
            Impossible de charger les documents pour le moment.
          </p>
          <Button
            variant="secondary"
            className="mt-4"
            onClick={() => void documentsQuery.refetch()}
          >
            Réessayer
          </Button>
        </div>
      ) : documentsQuery.isPending ? (
        <AdminDocumentsSkeleton />
      ) : total === 0 ? (
        <div className="mt-6 rounded-md bg-surface p-8 text-center">
          <Search aria-hidden className="mx-auto size-8 text-black-40" />
          <h2 className="mt-3 text-lg font-semibold text-black">
            Aucun document trouvé
          </h2>
          <p className="mt-2 text-sm text-black-60">
            {search.hasFilters
              ? "Essaie une autre recherche ou modifie les filtres."
              : "Aucun document n'a encore été publié."}
          </p>
          {search.hasFilters ? (
            <ResetFiltersButton
              onClick={search.resetFilters}
              className="mt-4"
            />
          ) : null}
        </div>
      ) : (
        <>
          <div
            className={
              view === "list"
                ? "mt-5 space-y-4"
                : "mt-5 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 md:gap-6 lg:grid-cols-5 xl:grid-cols-6"
            }
          >
            {documents.map((document) => (
              <div key={document.id} className="relative">
                <DocumentCard
                  document={document}
                  variant={view === "list" ? "search-list" : "search-grid"}
                  meta="downloads"
                  showAcademicContext={false}
                  showStatus
                  action={
                    <AdminDocumentMenu
                      document={document}
                      onDeleted={(id) =>
                        setSelectedIds((current) => {
                          if (!current.has(id)) {
                            return current;
                          }

                          const next = new Set(current);
                          next.delete(id);
                          return next;
                        })
                      }
                    />
                  }
                />
                {selectedCount > 0 ? (
                  <SelectionCheckbox
                    checked={selectedIds.has(document.id)}
                    onChange={() => toggleDocument(document.id)}
                    label={`Sélectionner ${document.titre}`}
                    className="absolute left-2 top-2 z-20 size-12 bg-white shadow-sm"
                    inputClassName="size-5"
                  />
                ) : null}
              </div>
            ))}
          </div>

          <SearchPagination
            page={search.page}
            total={total}
            pageSize={ADMIN_DOCUMENTS_PAGE_SIZE}
            onPageChange={search.setPage}
          />
        </>
      )}

      <ConfirmDialog
        open={confirmOpen}
        title={`Supprimer ${selectedCount} document${selectedCount === 1 ? "" : "s"} ?`}
        description={`${selectedCount} document${selectedCount === 1 ? " sera définitivement supprimé" : "s seront définitivement supprimés"}. Cette action est irréversible.`}
        confirmLabel="Supprimer"
        pendingLabel="Suppression…"
        tone="error"
        icon={Trash2}
        isPending={bulkDelete.isPending}
        errorMessage={
          bulkDelete.isError
            ? "Impossible de supprimer ces documents. Réessaie."
            : null
        }
        onClose={() => setConfirmOpen(false)}
        onConfirm={handleConfirmDelete}
      />
    </section>
  );
}
