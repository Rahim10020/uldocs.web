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
  "promote" | "demote" | "suspend" | "reactivate" | "ban" | "reset_2fa";

/** Actions qui modifient le rôle ou le statut (`PATCH /admin/users/:id`). */
export type AdminUserUpdateActionKind = Exclude<
  AdminUserActionKind,
  "reset_2fa"
>;

export const ADMIN_USER_ACTION_LABELS: Record<AdminUserActionKind, string> = {
  promote: "Promouvoir modérateur",
  demote: "Rétrograder en étudiant",
  suspend: "Suspendre",
  reactivate: "Réactiver",
  ban: "Bannir",
  reset_2fa: "Réinitialiser la 2FA",
};

/** Actions possibles selon le rôle et le statut du compte ciblé. */
export function getAdminUserActions(
  role: Role,
  statut: StatutUtilisateur,
): AdminUserUpdateActionKind[] {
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
  action: AdminUserUpdateActionKind,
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

/**
 * La 2FA d'un compte peut-elle être réinitialisée par l'administrateur
 * connecté ? Seulement celle d'un autre compte, quand elle est active.
 */
export function canResetTwoFactor(
  targetId: number,
  currentUserId: number | null | undefined,
  deuxFacteursActive: boolean,
): boolean {
  return deuxFacteursActive && targetId !== currentUserId;
}

/**
 * Une action est verrouillée sur un compte protégé (soi-même ou un
 * administrateur), sauf la réinitialisation de la 2FA, prévue pour les
 * administrateurs.
 */
export function isAdminUserActionLocked(
  action: AdminUserActionKind,
  protectedAccount: boolean,
): boolean {
  return protectedAccount && action !== "reset_2fa";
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
