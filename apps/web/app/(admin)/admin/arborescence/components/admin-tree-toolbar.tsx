"use client";

import { Plus } from "lucide-react";
import type { CategorieFaculte } from "shared";
import { Button } from "@/components/ui/button";
import { SearchInput } from "@/components/ui/search-input";
import { SearchSelect } from "@/components/ui/search-select";
import { CATEGORIE_FACULTE_OPTIONS } from "@/lib/academic-labels";

/** Recherche globale et filtre de catégorie de l'arborescence. */
export function AdminTreeToolbar({
  query,
  onQueryChange,
  category,
  onCategoryChange,
  onAdd,
  showAdd,
}: {
  query: string;
  onQueryChange: (value: string) => void;
  category: CategorieFaculte | "";
  onCategoryChange: (value: CategorieFaculte | "") => void;
  onAdd: () => void;
  /** Affiche le bouton carré d'ajout à côté de la recherche sur mobile. */
  showAdd: boolean;
}) {
  return (
    <div className="mt-6 flex items-center gap-3">
      <SearchInput
        value={query}
        onChange={onQueryChange}
        ariaLabel="Rechercher une faculté, une filière, un niveau, un semestre ou une UE"
        placeholder="Rechercher faculté, filières…"
        withLeadingIcon
        size="lg"
        className="min-w-0 flex-1"
      />

      <div className="hidden w-36 shrink-0 md:block">
        <SearchSelect
          label="Filtrer par type de structure"
          allLabel="Toutes les structures"
          value={category}
          options={CATEGORIE_FACULTE_OPTIONS}
          onChange={(value) => onCategoryChange(value as CategorieFaculte | "")}
          size="lg"
        />
      </div>

      {showAdd ? (
        <Button
          onClick={onAdd}
          aria-label="Ajouter une structure"
          className="size-12 shrink-0 px-0 md:hidden"
        >
          <Plus aria-hidden className="size-5" />
        </Button>
      ) : null}
    </div>
  );
}
