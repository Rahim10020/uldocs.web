import type { AdminUserListItem } from "shared";
import { formatAuditDate } from "@/lib/audit";
import { getFullRoleLabel } from "@/lib/user";

export function AdminUserPrivateInformation({
  user,
}: {
  user: AdminUserListItem;
}) {
  return (
    <section aria-labelledby="user-private-title" className="mt-8">
      <h2 id="user-private-title" className="font-semibold">
        Informations privées et sécurité
      </h2>
      <ul className="mt-1 space-y-1 text-sm">
        <li>Rôle actuel : {getFullRoleLabel(user.role)}</li>
        <li>Inscrit le : {formatAuditDate(user.dateInscription)}</li>
        <li>
          Dernière connexion :{" "}
          {user.derniereConnexion
            ? formatAuditDate(user.derniereConnexion)
            : "Jamais connecté"}
        </li>
        <li>Email vérifié : {user.emailVerifie ? "Oui" : "Non"}</li>
      </ul>
    </section>
  );
}
