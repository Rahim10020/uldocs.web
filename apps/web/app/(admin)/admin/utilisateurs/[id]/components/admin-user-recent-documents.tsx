import Link from "next/link";
import type { DocumentListItem } from "shared";
import {
  STATUT_DOCUMENT_LABELS,
  TYPE_DOCUMENT_LABELS,
} from "@/lib/document-labels";
import { routes } from "@/lib/routes";

export function AdminUserRecentDocuments({
  documents,
}: {
  documents: DocumentListItem[];
}) {
  return (
    <section aria-labelledby="user-documents-title" className="mt-8">
      <h2 id="user-documents-title" className="font-semibold">
        Documents récents
      </h2>
      {documents.length ? (
        <ul className="mt-1 space-y-1 text-sm">
          {documents.map((document) => (
            <li key={document.id}>
              -{" "}
              <Link
                href={routes.document(document.id)}
                className="underline underline-offset-2"
              >
                {document.titre} ({TYPE_DOCUMENT_LABELS[document.type]} ·{" "}
                {STATUT_DOCUMENT_LABELS[document.statut]})
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-1 text-sm">Aucun document récent.</p>
      )}
    </section>
  );
}
