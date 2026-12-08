import { CircleUserRound } from "lucide-react";
import type { AdminUserListItem } from "shared";
import { STATUT_UTILISATEUR_LABELS } from "@/lib/user";

export function AdminUserDetailIdentity({
  user,
  facultyName,
  filiereName,
}: {
  user: AdminUserListItem;
  facultyName: string | null;
  filiereName: string | null;
}) {
  return (
    <section aria-labelledby="user-detail-name" className="text-black">
      <h1
        id="user-detail-name"
        className="flex items-center gap-2 text-xl font-semibold"
      >
        <CircleUserRound aria-hidden className="size-7 shrink-0" />
        <span>{user.nom}</span>
      </h1>

      <p className="mt-8 text-sm">
        Statut : {STATUT_UTILISATEUR_LABELS[user.statut]}
      </p>

      <div className="mt-8 space-y-1 text-sm">
        <p>{user.email}</p>
        <p>{facultyName ?? "Faculté non renseignée"}</p>
        <p>{filiereName ?? "Filière non renseignée"}</p>
      </div>
    </section>
  );
}
