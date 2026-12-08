import { ShieldAlert } from "lucide-react";
import type { AuditEntry } from "shared";
import { AUDIT_ACTION_LABELS, formatAuditDate } from "@/lib/audit";

export function AdminUserModerationHistory({
  entries,
}: {
  entries: AuditEntry[];
}) {
  return (
    <section aria-labelledby="user-moderation-title" className="mt-8">
      <h2
        id="user-moderation-title"
        className="flex items-center gap-2 font-semibold"
      >
        <ShieldAlert aria-hidden className="size-4" />
        Historique de modération
      </h2>
      {entries.length ? (
        <ul className="mt-1 space-y-1 text-sm">
          {entries.map((entry) => (
            <li key={entry.id}>
              - {formatAuditDate(entry.dateAction)} :{" "}
              {entry.details || AUDIT_ACTION_LABELS[entry.action]}
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-1 text-sm">Aucun historique de modération.</p>
      )}
    </section>
  );
}
