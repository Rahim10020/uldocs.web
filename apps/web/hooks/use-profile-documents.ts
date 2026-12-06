"use client";

import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import type { DocumentListItem, Paginated } from "shared";
import { listFavoriteDocuments, listMyDocuments } from "@/lib/api/documents";
import { PROFILE_PAGE_SIZE } from "@/lib/profile";
import { queryKeys } from "@/lib/query-keys";
import { useFavoriteDocuments } from "./use-favorite-documents";
import { useMyDocuments } from "./use-my-documents";

const PROFILE_ALL_PAGE_SIZE = 50;

async function listAllPages(
  listPage: (
    page: number,
    pageSize: number,
  ) => Promise<Paginated<DocumentListItem>>,
): Promise<DocumentListItem[]> {
  const firstPage = await listPage(1, PROFILE_ALL_PAGE_SIZE);
  const pageCount = Math.ceil(firstPage.total / PROFILE_ALL_PAGE_SIZE);
  const remainingPages = await Promise.all(
    Array.from({ length: Math.max(0, pageCount - 1) }, (_, index) =>
      listPage(index + 2, PROFILE_ALL_PAGE_SIZE),
    ),
  );

  return [...firstPage.data, ...remainingPages.flatMap((page) => page.data)];
}

/** Récupère toutes les pages pour filtrer/sélectionner au-delà de la page visible. */
export function useAllProfileDocuments(
  kind: "mine" | "favorites",
  enabled: boolean,
) {
  const queryKey =
    kind === "mine"
      ? [...queryKeys.documents.mineRoot, "all"]
      : [...queryKeys.documents.favoritesRoot, "all"];

  return useQuery({
    queryKey,
    queryFn: () =>
      listAllPages(kind === "mine" ? listMyDocuments : listFavoriteDocuments),
    enabled,
    staleTime: 30_000,
  });
}

/** Listes « Mes documents » et « Enregistres » du profil, avec pagination. */
export function useProfileDocuments() {
  const [documentsPage, setDocumentsPage] = useState(1);
  const [favoritesPage, setFavoritesPage] = useState(1);

  const documents = useMyDocuments(documentsPage, PROFILE_PAGE_SIZE);
  const favorites = useFavoriteDocuments(favoritesPage, PROFILE_PAGE_SIZE);

  return {
    documents,
    favorites,
    documentsPage,
    setDocumentsPage,
    favoritesPage,
    setFavoritesPage,
  };
}
