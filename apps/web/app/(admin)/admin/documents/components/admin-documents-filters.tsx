"use client";

import { useCallback, useMemo, useState } from "react";
import { FilterButton } from "@/components/shared/filter-button";
import { FilterField, FilterSheet } from "@/components/shared/filter-sheet";
import { ResetFiltersButton } from "@/components/shared/reset-filters-button";
import { Button } from "@/components/ui/button";
import { SearchInput } from "@/components/ui/search-input";
import { SearchSelect } from "@/components/ui/search-select";
import { useAcademicTree } from "@/hooks/use-academic-tree";
import type { useAdminDocumentsSearch } from "@/hooks/use-admin-documents-search";
import {
  TRI_DOCUMENT_OPTIONS,
  TYPE_DOCUMENT_OPTIONS,
} from "@/lib/document-labels";
import { getAcademicYears } from "@/lib/document-search";

type AdminDocumentsSearch = ReturnType<typeof useAdminDocumentsSearch>;

function useAdminDocumentFilterOptions() {
  const academicTree = useAcademicTree();
  const faculties = useMemo(
    () =>
      (academicTree.data ?? []).map((faculty) => ({
        value: String(faculty.id),
        label: faculty.nom,
      })),
    [academicTree.data],
  );
  const years = useMemo(() => getAcademicYears(), []);
  const yearOptions = useMemo(
    () => years.map((year) => ({ value: year, label: year })),
    [years],
  );

  return { faculties, yearOptions };
}

/** Recherche et filtres mobiles de la liste admin des documents. */
export function AdminDocumentsFilters({
  search,
}: {
  search: AdminDocumentsSearch;
}) {
  const [sheetOpen, setSheetOpen] = useState(false);
  const closeSheet = useCallback(() => setSheetOpen(false), []);
  const openSheet = () => setSheetOpen(true);
  const { faculties, yearOptions } = useAdminDocumentFilterOptions();

  return (
    <div className="mt-6">
      <div className="flex items-center gap-3">
        <FilterButton
          activeCount={search.activeFilterCount}
          onClick={openSheet}
          className="size-10 shrink-0 xl:hidden"
        />
        <span aria-hidden className="h-6 w-px shrink-0 bg-black-20 xl:hidden" />
        <SearchInput
          value={search.query}
          onChange={search.setQuery}
          ariaLabel="Rechercher un document par titre, UE ou uploadeur"
          placeholder="Recherche tes documents…"
          withLeadingIcon
          className="min-w-0 flex-1"
        />
      </div>

      <FilterSheet
        open={sheetOpen}
        onClose={closeSheet}
        title="Filtres"
        breakpoint="xl"
        footer={
          <>
            <Button
              variant="secondary"
              onClick={search.resetFilters}
              className="flex-1"
            >
              Réinitialiser
            </Button>
            <Button onClick={closeSheet} className="flex-2">
              Voir les résultats
            </Button>
          </>
        }
      >
        <FilterField label="Faculté">
          <SearchSelect
            label="Faculté"
            allLabel="Faculté"
            value={search.faculteId ? String(search.faculteId) : ""}
            options={faculties}
            onChange={search.setFaculteId}
            inline
          />
        </FilterField>

        <FilterField label="Type">
          <SearchSelect
            label="Type"
            allLabel="Type"
            value={search.type}
            options={TYPE_DOCUMENT_OPTIONS}
            onChange={search.setType}
            inline
          />
        </FilterField>

        <FilterField label="Année">
          <SearchSelect
            label="Année"
            allLabel="Année"
            value={search.anneeAcademique}
            options={yearOptions}
            onChange={search.setAnneeAcademique}
            inline
          />
        </FilterField>

        <FilterField label="Tri">
          <SearchSelect
            label="Tri"
            value={search.tri}
            options={TRI_DOCUMENT_OPTIONS}
            onChange={search.setTri}
            showAllOption={false}
            inline
          />
        </FilterField>

        {search.hasFilters ? (
          <ResetFiltersButton onClick={search.resetFilters} />
        ) : null}
      </FilterSheet>
    </div>
  );
}

/** Filtres desktop alignés avec la case de sélection et la bascule d'affichage. */
export function AdminDocumentsFilterSelects({
  search,
}: {
  search: AdminDocumentsSearch;
}) {
  const { faculties, yearOptions } = useAdminDocumentFilterOptions();

  return (
    <div className="hidden items-center gap-2 xl:flex">
      <SearchSelect
        label="Faculté"
        allLabel="Faculté"
        value={search.faculteId ? String(search.faculteId) : ""}
        options={faculties}
        onChange={search.setFaculteId}
        className="w-36"
      />
      <SearchSelect
        label="Type"
        allLabel="Type"
        value={search.type}
        options={TYPE_DOCUMENT_OPTIONS}
        onChange={search.setType}
        className="w-32"
      />
      <SearchSelect
        label="Année"
        allLabel="Année"
        value={search.anneeAcademique}
        options={yearOptions}
        onChange={search.setAnneeAcademique}
        className="w-32"
      />
      <SearchSelect
        label="Tri"
        value={search.tri}
        options={TRI_DOCUMENT_OPTIONS}
        onChange={search.setTri}
        showAllOption={false}
        className="w-40"
      />
      <span aria-hidden className="mx-1 h-6 w-px bg-black-20" />
      <ResetFiltersButton
        disabled={!search.hasFilters}
        onClick={search.resetFilters}
      />
    </div>
  );
}
