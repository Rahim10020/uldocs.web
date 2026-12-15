import type {
  AdminStats,
  AdminStatsPeriod,
  AdminUserDetail,
  AdminUserListItem,
  AdminUserUpdatePayload,
  AuditAction,
  AuditEntry,
  AuditPeriod,
  DocumentListItem,
  Paginated,
  Role,
  StatutUtilisateur,
} from "shared";
import { conflict, forbidden, HttpError } from "../utils/http-error.js";
import {
  accountNotification,
  type NotificationDraft,
} from "../utils/notifications.js";
import * as store from "./admin-store.js";
import * as documents from "./documents-store.js";
import * as twoFactorStore from "./two-factor-store.js";

type Actor = { id: number; role: Role };

const userNotFound = () =>
  new HttpError(404, "NOT_FOUND", "Utilisateur introuvable.");

export function getStats(period: AdminStatsPeriod): Promise<AdminStats> {
  return store.getStats(period, new Date());
}

export async function listAudit(
  filters: { period: AuditPeriod; action?: AuditAction },
  page: number,
  pageSize: number,
): Promise<Paginated<AuditEntry>> {
  const { items, total } = await store.listAudit(
    filters,
    page,
    pageSize,
    new Date(),
  );
  return { data: items, total, page, pageSize };
}

export async function listUsers(
  filters: store.UserFilters,
  page: number,
  pageSize: number,
): Promise<Paginated<AdminUserListItem>> {
  const { items, total } = await store.listUsers(filters, page, pageSize);
  return { data: items, total, page, pageSize };
}

export async function getUser(
  id: number,
  viewerId: number,
): Promise<AdminUserDetail> {
  const user = await store.findUser(id);

  if (!user) {
    throw userNotFound();
  }

  const activity = await store.getUserActivity(id);
  const recent = await documents.hydrateDocuments(
    activity.documentIds,
    viewerId,
  );

  return {
    utilisateur: user,
    statistiques: {
      documents: user.nbDocumentsUploades,
      telechargements: activity.telechargements,
      signalementsRecus: activity.signalementsRecus,
    },
    historiqueModeration: activity.historique,
    documentsRecents: recent satisfies DocumentListItem[],
    deuxFacteursActive:
      (await twoFactorStore.findTwoFactor(id))?.enabled === true,
  };
}

/**
 * Retire la 2FA d'un autre administrateur (téléphone et codes de secours
 * perdus). Il se reconnecte avec son mot de passe et la réactive ensuite.
 */
export async function resetUserTwoFactor(
  id: number,
  actor: Actor,
  raison: string,
): Promise<void> {
  const target = await store.findUser(id);

  if (!target) {
    throw userNotFound();
  }

  if (target.id === actor.id) {
    throw forbidden(
      "Pour ton propre compte, désactive la double authentification depuis tes paramètres.",
    );
  }

  const reset = await store.resetTwoFactor({
    targetId: target.id,
    actorId: actor.id,
    details: `Double authentification réinitialisée. Motif : ${raison}`,
    notification: accountNotification(
      { type: "deux_facteurs_reinitialises" },
      target.id,
      raison,
    ),
    now: new Date(),
  });

  if (!reset) {
    throw conflict("La double authentification de ce compte n’est pas active.");
  }
}

const ROLE_LABELS: Record<Role, string> = {
  etudiant: "étudiant",
  moderateur: "modérateur",
  admin: "administrateur",
};

type PlannedChange = {
  data: { role?: Role; statut?: StatutUtilisateur };
  action: AuditAction;
  details: string;
  notification: NotificationDraft | null;
  closeSessions: boolean;
};

/**
 * Transition demandée sur un compte (déjà autorisé : ni soi-même ni un
 * admin). `409` si elle n'est pas permise depuis l'état courant.
 */
export function planUserChange(
  target: { id: number; role: Role; statut: StatutUtilisateur },
  payload: AdminUserUpdatePayload,
): PlannedChange {
  const raison = payload.raison;

  if (payload.role !== undefined) {
    const promote = payload.role === "moderateur";
    const expectedRole: Role = promote ? "etudiant" : "moderateur";

    if (target.role !== expectedRole || target.statut !== "actif") {
      throw conflict(
        promote
          ? "Seul un étudiant actif peut devenir modérateur."
          : "Seul un modérateur actif peut être rétrogradé.",
      );
    }

    return {
      data: { role: payload.role },
      action: "role_modifie",
      details: `Passage du rôle « ${ROLE_LABELS[target.role]} » à « ${ROLE_LABELS[payload.role]} ». Motif : ${raison}`,
      notification: accountNotification(
        { type: "role_modifie", role: payload.role },
        target.id,
        raison,
      ),
      closeSessions: false,
    };
  }

  switch (payload.statut) {
    case "suspendu":
      if (target.statut !== "actif") {
        throw conflict("Seul un compte actif peut être suspendu.");
      }
      return {
        data: { statut: "suspendu" },
        action: "utilisateur_suspendu",
        details: `Compte suspendu. Motif : ${raison}`,
        notification: accountNotification(
          { type: "compte_suspendu" },
          target.id,
          raison,
        ),
        closeSessions: true,
      };
    case "actif":
      if (target.statut !== "suspendu") {
        throw conflict("Seul un compte suspendu peut être réactivé.");
      }
      return {
        data: { statut: "actif" },
        action: "utilisateur_reactive",
        details: `Compte réactivé. Motif : ${raison}`,
        notification: accountNotification(
          { type: "compte_reactive" },
          target.id,
          raison,
        ),
        closeSessions: false,
      };
    default:
      if (target.statut === "supprime") {
        throw conflict("Ce compte est déjà banni.");
      }
      // Un compte banni ne peut plus se connecter : pas de notification.
      return {
        data: { statut: "supprime" },
        action: "utilisateur_banni",
        details: `Compte banni. Motif : ${raison}`,
        notification: null,
        closeSessions: true,
      };
  }
}

/** `PATCH /admin/users/:id` : une seule opération, raison obligatoire. */
export async function updateUser(
  id: number,
  actor: Actor,
  payload: AdminUserUpdatePayload,
): Promise<AdminUserListItem> {
  const target = await store.findUser(id);

  if (!target) {
    throw userNotFound();
  }

  if (target.id === actor.id) {
    throw forbidden("Tu ne peux pas modifier ton propre compte ici.");
  }

  if (target.role === "admin") {
    throw forbidden("Un compte administrateur ne peut pas être modifié.");
  }

  const plan = planUserChange(target, payload);
  const applied = await store.applyUserChange({
    targetId: target.id,
    actorId: actor.id,
    expected: { role: target.role, statut: target.statut },
    data: plan.data,
    audit: { action: plan.action, details: plan.details },
    notification: plan.notification,
    closeSessions: plan.closeSessions,
    now: new Date(),
  });

  if (!applied) {
    throw conflict("Ce compte vient d'être modifié. Recharge la page.");
  }

  const updated = await store.findUser(id);

  if (!updated) {
    throw userNotFound();
  }

  return updated;
}
