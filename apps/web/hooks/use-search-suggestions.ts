"use client";

import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import { listDocuments } from "@/lib/api/documents";
import { queryKeys } from "@/lib/query-keys";

export const SEARCH_SUGGESTION_MIN_LENGTH = 2;
export const SEARCH_SUGGESTION_LIMIT = 5;
const SEARCH_SUGGESTION_DEBOUNCE_MS = 250;

/** Suggestions de documents affichées sous la barre de recherche. */
export function useSearchSuggestions(query: string, enabled = true) {
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const trimmedQuery = query.trim();

  useEffect(() => {
    if (trimmedQuery.length < SEARCH_SUGGESTION_MIN_LENGTH) {
      setDebouncedQuery("");
      return;
    }

    const timer = setTimeout(
      () => setDebouncedQuery(trimmedQuery),
      SEARCH_SUGGESTION_DEBOUNCE_MS,
    );

    return () => clearTimeout(timer);
  }, [trimmedQuery]);

  const params = {
    q: debouncedQuery,
    pageSize: SEARCH_SUGGESTION_LIMIT,
    tri: "pertinence" as const,
  };
  const isActive =
    enabled && debouncedQuery.length >= SEARCH_SUGGESTION_MIN_LENGTH;
  const result = useQuery({
    queryKey: queryKeys.documents.list(params),
    queryFn: () => listDocuments(params),
    enabled: isActive,
    placeholderData: keepPreviousData,
    staleTime: 30_000,
  });

  return {
    suggestions: isActive ? (result.data?.data ?? []) : [],
    isPending: isActive && result.isPending,
  };
}
