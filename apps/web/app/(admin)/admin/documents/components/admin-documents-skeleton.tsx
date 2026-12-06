import { DocumentCardSkeleton } from "@/components/shared/document-card";

const SKELETON_KEYS = Array.from(
  { length: 18 },
  (_, index) => `admin-document-skeleton-${index}`,
);

/** Chargement fidèle de la grille de documents. */
export function AdminDocumentsSkeleton() {
  return (
    <div role="status" className="mt-5">
      <span className="sr-only">Chargement des documents</span>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 md:gap-6 lg:grid-cols-5 xl:grid-cols-6">
        {SKELETON_KEYS.map((key) => (
          <DocumentCardSkeleton key={key} variant="search-grid" />
        ))}
      </div>
    </div>
  );
}
