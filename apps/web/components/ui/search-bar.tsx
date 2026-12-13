"use client";

import { FileText, Search } from "lucide-react";
import type { Route } from "next";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { type KeyboardEvent, useEffect, useRef, useState } from "react";
import { SearchInput } from "@/components/ui/search-input";
import {
  SEARCH_SUGGESTION_MIN_LENGTH,
  useSearchSuggestions,
} from "@/hooks/use-search-suggestions";
import { ANALYTICS_EVENTS, trackAnalyticsEvent } from "@/lib/analytics";
import { routes } from "@/lib/routes";
import { cn } from "@/lib/utils";

type SearchBarProps = {
  className?: string;
  placeholder?: string;
  variant?: "header" | "hero";
  defaultValue?: string;
  /** Page cible du formulaire (documents par défaut). */
  action?: Route;
  /** Libellé accessible du champ de recherche. */
  ariaLabel?: string;
  /** Filtres conservés lors d'une nouvelle recherche (page exclue). */
  hiddenParams?: Record<string, string>;
};

/** Recherche globale : redirige vers /documents?q=... avec suggestions. */
export function SearchBar({
  className,
  placeholder = "Recherche",
  variant = "header",
  defaultValue = "",
  action = routes.documents,
  ariaLabel = "Rechercher un document",
  hiddenParams,
}: SearchBarProps) {
  const router = useRouter();
  const containerRef = useRef<HTMLFormElement>(null);
  const [value, setValue] = useState(defaultValue);
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const isHero = variant === "hero";
  const suggestionsEnabled = action === routes.documents;
  const { suggestions, isPending } = useSearchSuggestions(
    value,
    suggestionsEnabled,
  );
  const trimmedValue = value.trim();
  const canSuggest =
    suggestionsEnabled && trimmedValue.length >= SEARCH_SUGGESTION_MIN_LENGTH;
  const showSuggestions = canSuggest && open;

  useEffect(() => {
    setValue(defaultValue);
  }, [defaultValue]);

  useEffect(() => {
    if (!open) {
      return;
    }

    const onPointerDown = (event: PointerEvent) => {
      if (!containerRef.current?.contains(event.target as Node)) {
        setOpen(false);
        setActiveIndex(-1);
      }
    };

    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [open]);

  function handleChange(nextValue: string) {
    setValue(nextValue);
    setActiveIndex(-1);

    if (suggestionsEnabled) {
      setOpen(true);
    }
  }

  function trackSearch() {
    if (action === routes.documents && trimmedValue) {
      trackAnalyticsEvent(ANALYTICS_EVENTS.documentSearch);
    }
  }

  function handleKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (!canSuggest) {
      return;
    }

    if (event.key === "ArrowDown") {
      event.preventDefault();
      setOpen(true);
      setActiveIndex((current) =>
        suggestions.length === 0 ? -1 : (current + 1) % suggestions.length,
      );
      return;
    }

    if (event.key === "ArrowUp") {
      event.preventDefault();
      setOpen(true);
      setActiveIndex((current) =>
        suggestions.length === 0
          ? -1
          : current <= 0
            ? suggestions.length - 1
            : current - 1,
      );
      return;
    }

    if (event.key === "Escape") {
      setOpen(false);
      setActiveIndex(-1);
      return;
    }

    if (event.key === "Enter" && activeIndex >= 0) {
      const suggestion = suggestions[activeIndex];

      if (suggestion) {
        event.preventDefault();
        setOpen(false);
        router.push(routes.document(suggestion.id));
      }
    }
  }

  return (
    <search className={cn("block w-full", className)}>
      <form
        ref={containerRef}
        action={action}
        method="get"
        onSubmit={trackSearch}
        className="relative w-full"
      >
        {Object.entries(hiddenParams ?? {}).map(([name, hiddenValue]) => (
          <input key={name} type="hidden" name={name} value={hiddenValue} />
        ))}

        <SearchInput
          value={value}
          onChange={handleChange}
          onFocus={() => {
            if (canSuggest) {
              setOpen(true);
            }
          }}
          onKeyDown={handleKeyDown}
          ariaLabel={ariaLabel}
          placeholder={placeholder}
          variant={variant}
          withTrailingAction
        />

        <button
          type="submit"
          aria-label="Rechercher"
          className={cn(
            "absolute right-1 top-1/2 flex -translate-y-1/2 cursor-pointer items-center justify-center rounded text-black-50 transition-colors hover:text-black-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black-90",
            isHero ? "size-12" : "size-8",
          )}
        >
          <Search aria-hidden className={isHero ? "size-6" : "size-5"} />
        </button>

        {showSuggestions ? (
          <div className="absolute inset-x-0 top-full z-50 mt-1 overflow-hidden rounded-md border border-black-10 bg-white shadow-lg">
            {isPending ? (
              <p className="px-4 py-3 text-sm text-black-60">
                Recherche en cours…
              </p>
            ) : suggestions.length === 0 ? (
              <p className="px-4 py-3 text-sm text-black-60">
                Aucun document trouvé.
              </p>
            ) : (
              <ul aria-label="Suggestions de recherche">
                {suggestions.map((suggestion, index) => (
                  <li key={suggestion.id}>
                    <Link
                      href={routes.document(suggestion.id)}
                      onClick={() => setOpen(false)}
                      onMouseEnter={() => setActiveIndex(index)}
                      className={cn(
                        "flex items-center gap-3 px-4 py-3 transition-colors",
                        index === activeIndex ? "bg-black-5" : "bg-white",
                      )}
                    >
                      <FileText
                        aria-hidden
                        className="size-4 shrink-0 text-primary"
                      />
                      <span className="min-w-0">
                        <span className="block truncate text-sm font-medium text-black">
                          {suggestion.titre}
                        </span>
                        <span className="block truncate text-xs text-black-60">
                          {suggestion.ue.nom} · {suggestion.faculte.code}
                        </span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            )}

            <Link
              href={
                `${routes.documents}?q=${encodeURIComponent(trimmedValue)}` as Route
              }
              onClick={() => {
                setOpen(false);
                trackSearch();
              }}
              className="block border-t border-black-10 px-4 py-2.5 text-sm font-semibold text-primary transition-colors hover:bg-black-5"
            >
              Voir tous les résultats
            </Link>
          </div>
        ) : null}
      </form>
    </search>
  );
}
