"use client";

import type { DocumentListItem } from "shared";
import { useSession } from "@/hooks/use-session";
import { isDocumentOwner } from "@/lib/document-detail";
import { DocumentOwnerMenu } from "./document-owner-menu";
import { FavoriteButton } from "./favorite-button";

/** Action de carte : menu auteur pour ses propres documents, sinon favori. */
export function DocumentCardAction({
  document,
  placement,
  preferFavorite = false,
}: {
  document: DocumentListItem;
  placement: "up" | "down";
  preferFavorite?: boolean;
}) {
  const { user } = useSession();

  if (!preferFavorite && isDocumentOwner(user, document)) {
    return (
      <DocumentOwnerMenu
        document={document}
        orientation="vertical"
        placement={placement}
      />
    );
  }

  return (
    <FavoriteButton documentId={document.id} estFavori={document.estFavori} />
  );
}
