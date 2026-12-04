"use client";

import { Check, Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

/** Menu desktop fixe : ajout racine et sélection/suppression groupée. */
export function AdminFloatingControls({
  selected,
  canDelete,
  canSelect,
  onAdd,
  onToggleSelection,
  onDeleteSelected,
}: {
  selected: boolean;
  canDelete: boolean;
  canSelect: boolean;
  onAdd: () => void;
  onToggleSelection: () => void;
  onDeleteSelected: () => void;
}) {
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-4 z-50 hidden justify-center px-4 md:flex">
      <div className="pointer-events-auto flex items-center gap-2 rounded border border-black bg-white p-2 shadow-md">
        <Button onClick={onAdd} className="h-9 px-4 text-sm">
          <Plus aria-hidden className="size-4" />
          Ajouter une structure
        </Button>

        <div
          className={cn(
            "flex items-center gap-2 border transition-[padding,border-color] duration-200 motion-reduce:transition-none",
            selected ? "border-black p-1" : "border-transparent p-0",
          )}
        >
          <label
            className={cn(
              "relative flex size-8 shrink-0 items-center justify-center",
              canSelect ? "cursor-pointer" : "cursor-not-allowed opacity-40",
            )}
          >
            <input
              type="checkbox"
              checked={selected}
              disabled={!canSelect}
              aria-label={
                selected
                  ? "Désélectionner toutes les structures affichées"
                  : "Sélectionner toutes les structures affichées"
              }
              onChange={onToggleSelection}
              className="peer absolute inset-0 size-full cursor-pointer opacity-0 disabled:cursor-not-allowed"
            />
            <span
              aria-hidden
              className="pointer-events-none flex size-8 items-center justify-center border border-black bg-white text-black transition-colors peer-focus-visible:ring-2 peer-focus-visible:ring-primary-40"
            >
              <Check
                aria-hidden
                className={cn(
                  "size-5 scale-75 opacity-0 transition-[opacity,transform] duration-150 ease-out motion-reduce:transition-none",
                  selected && "scale-100 opacity-100",
                )}
                strokeWidth={2.5}
              />
            </span>
          </label>

          <div
            aria-hidden={!selected}
            inert={!selected}
            className={cn(
              "overflow-hidden transition-[max-width,opacity,transform] duration-200 ease-out motion-reduce:transition-none",
              selected
                ? "max-w-40 translate-x-0 opacity-100"
                : "max-w-0 -translate-x-1 opacity-0",
            )}
          >
            <button
              type="button"
              onClick={onDeleteSelected}
              disabled={!selected || !canDelete}
              className="flex h-8 w-max cursor-pointer items-center gap-2 px-2 text-sm font-medium text-error transition-colors hover:bg-black-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-40 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Trash2 aria-hidden className="size-4" />
              Tout supprimer
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
