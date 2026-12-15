import { Ban } from "lucide-react";
import { formatDate } from "@/lib/format";

/**
 * Bandeau affiché à la place de l'aperçu d'un document retiré : seuls son
 * auteur, les modérateurs et les administrateurs peuvent encore l'ouvrir, et
 * son fichier n'est plus servi.
 */
export function DocumentRemovedNotice({
  raison = null,
  date = null,
}: {
  raison?: string | null;
  date?: string | null;
}) {
  return (
    <section
      aria-labelledby="document-removed-title"
      className="rounded-md border border-black-20 bg-surface px-4 py-4 sm:px-5"
    >
      <div className="flex items-start gap-3">
        <Ban aria-hidden className="mt-0.5 size-5 shrink-0 text-black-60" />
        <div className="min-w-0">
          <h2
            id="document-removed-title"
            className="text-md font-semibold text-black"
          >
            Document retiré
          </h2>
          <p className="mt-1 text-sm text-black-60">
            {date ? `Retiré de la plateforme le ${formatDate(date)}. ` : null}
            Il n'est plus visible par les autres utilisateurs et ne peut plus
            être consulté ni téléchargé.
          </p>
          {raison ? (
            <p className="mt-3 whitespace-pre-line text-sm text-black-80">
              <span className="font-medium text-black">Raison : </span>
              {raison}
            </p>
          ) : null}
        </div>
      </div>
    </section>
  );
}
