import type {
  AdminUserUpdatePayload,
  CategorieContribution,
  Role,
  StatutUtilisateur,
} from "shared";
import { z } from "zod";

export const ADMIN_USERS_PAGE_SIZE = 8;
export const ADMIN_USER_REASON_MIN_LENGTH = 10;
export const ADMIN_USER_REASON_MAX_LENGTH = 1000;

export type AdminUserActionKind =
  "promote" | "demote" | "suspend" | "reactivate" | "ban";

export const ADMIN_USER_ACTION_LABELS: Record<AdminUserActionKind, string> = {
  promote: "Promouvoir modérateur",
  demote: "Rétrograder en étudiant",
  suspend: "Suspendre",
  reactivate: "Réactiver",
  ban: "Bannir",
};

/** Actions possibles selon le rôle et le statut du compte ciblé. */
export function getAdminUserActions(
  role: Role,
  statut: StatutUtilisateur,
): AdminUserActionKind[] {
  if (statut === "actif") {
    return [
      ...(role === "etudiant" ? (["promote"] as const) : []),
      ...(role === "moderateur" ? (["demote"] as const) : []),
      "suspend",
      "ban",
    ];
  }

  if (statut === "suspendu") {
    return ["reactivate", "ban"];
  }

  return [];
}

/** Traduit une action admin en payload d'API. */
export function getAdminUserUpdatePayload(
  action: AdminUserActionKind,
  raison: string,
): AdminUserUpdatePayload {
  switch (action) {
    case "promote":
      return { role: "moderateur", raison };
    case "demote":
      return { role: "etudiant", raison };
    case "suspend":
      return { statut: "suspendu", raison };
    case "reactivate":
      return { statut: "actif", raison };
    case "ban":
      return { statut: "supprime", raison };
  }
}

export function getContributionCategory(
  nbDocumentsUploades: number,
): CategorieContribution {
  return nbDocumentsUploades > 0 ? "contributeur" : "utilisateur";
}

export const adminUserReasonSchema = z.object({
  raison: z
    .string()
    .trim()
    .min(
      ADMIN_USER_REASON_MIN_LENGTH,
      "La raison doit contenir au moins 10 caractères.",
    )
    .max(
      ADMIN_USER_REASON_MAX_LENGTH,
      "La raison ne peut pas dépasser 1000 caractères.",
    ),
});

export type AdminUserReasonValues = z.infer<typeof adminUserReasonSchema>;
