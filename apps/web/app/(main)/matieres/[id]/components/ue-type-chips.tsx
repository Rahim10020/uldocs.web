"use client";

import { SlidersHorizontal } from "lucide-react";
import type { TypeDocument } from "shared";
import { ScrollArrowButton } from "@/components/ui/scroll-arrow-button";
import { useHorizontalScroll } from "@/hooks/use-horizontal-scroll";
import { TYPE_DOCUMENT_OPTIONS } from "@/lib/document-labels";
import { cn } from "@/lib/utils";

/** Chips de type + bouton d'ouverture des filtres, sur mobile. */
export function UeTypeChips({
  value,
  onChange,
  onOpenFilters,
  activeFilterCount,
}: {
  value?: TypeDocument;
  onChange: (value: string) => void;
  onOpenFilters: () => void;
  activeFilterCount: number;
}) {
  const { scrollRef, canScrollNext, scrollBy } = useHorizontalScroll();

  return (
    <div className="relative lg:hidden">
      <div
        ref={scrollRef}
        className="flex items-center gap-2 overflow-x-auto pb-1 pr-12 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        <button
          type="button"
          onClick={onOpenFilters}
          aria-label={
            activeFilterCount > 0
              ? `Filtres (${activeFilterCount} actifs)`
              : "Ouvrir les filtres"
          }
          className="relative flex size-10 shrink-0 cursor-pointer items-center justify-center rounded border border-black-40 bg-white text-black transition-colors hover:border-black-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-40"
        >
          <SlidersHorizontal aria-hidden className="size-5" />
          {activeFilterCount > 0 ? (
            <span className="absolute -right-1 -top-1 flex size-5 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-white">
              {activeFilterCount}
            </span>
          ) : null}
        </button>

        <TypeChip active={!value} onClick={() => onChange("")}>
          Tous
        </TypeChip>

        {TYPE_DOCUMENT_OPTIONS.map((option) => (
          <TypeChip
            key={option.value}
            active={value === option.value}
            onClick={() =>
              onChange(value === option.value ? "" : option.value)
            }
          >
            {option.label}
          </TypeChip>
        ))}
      </div>

      {canScrollNext ? (
        <ScrollArrowButton
          direction="next"
          onClick={() => scrollBy(1)}
          label="Afficher plus de types"
        />
      ) : null}
    </div>
  );
}

function TypeChip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: string;
}) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={cn(
        "h-10 shrink-0 cursor-pointer rounded-full border px-4 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-40",
        active
          ? "border-primary bg-primary text-white"
          : "border-black-40 bg-white text-black-70 hover:border-black-90 hover:text-black",
      )}
    >
      {children}
    </button>
  );
}
