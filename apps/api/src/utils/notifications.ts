/**
 * Contenu des notifications envoyées à l'auteur d'un document ou au compte
 * visé par une action de l'équipe. Les textes sont construits ici pour rester
 * identiques quel que soit l'endroit qui déclenche l'action.
 */
import type {
  ActionModeration,
  Notification,
  Role,
  TypeNotification,
} from "shared";

export type NotificationDraft = {
  utilisateurId: number;
  type: TypeNotification;
  titre: string;
  message: string | null;
  lien: string | null;
};

type DocumentRef = { id: number; titre: string; uploaderId: number };

type DocumentNotificationType = Extract<
  TypeNotification,
  | "document_publie"
  | "document_refuse"
  | "document_retire"
  | "document_supprime"
  | "avertissement"
>;

const DOCUMENT_TITLES: Record<
  DocumentNotificationType,
  (titre: string) => string
> = {
  document_publie: (titre) => `Ton document « ${titre} » est publié`,
  document_refuse: (titre) => `Ton document « ${titre} » n'a pas été publié`,
  document_retire: (titre) => `Ton document « ${titre} » a été retiré`,
  document_supprime: (titre) =>
    `Ton document « ${titre} » a été supprimé par l'équipe`,
  avertissement: (titre) => `Tu as reçu un avertissement pour « ${titre} »`,
};

/** Page où un administrateur réactive sa 2FA. */
const ADMIN_SETTINGS_PATH = "/admin/parametres";
const PROFILE_PATH = "/profil";

/** Notification liée à un document, adressée à son auteur. */
export function documentNotification(
  type: DocumentNotificationType,
  document: DocumentRef,
  raison: string | null,
): NotificationDraft {
  return {
    utilisateurId: document.uploaderId,
    type,
    titre: DOCUMENT_TITLES[type](document.titre),
    message: raison,
    // Un document supprimé n'est plus consultable, même par son auteur.
    lien: type === "document_supprime" ? null : `/documents/${document.id}`,
  };
}

/** Notification d'un changement sur le compte lui-même. */
export function accountNotification(
  change:
    | {
        type:
          "compte_suspendu" | "compte_reactive" | "deux_facteurs_reinitialises";
      }
    | { type: "role_modifie"; role: Role },
  utilisateurId: number,
  raison: string | null,
): NotificationDraft {
  let titre: string;

  switch (change.type) {
    case "compte_suspendu":
      titre = "Ton compte a été suspendu";
      break;
    case "compte_reactive":
      titre = "Ton compte a été réactivé";
      break;
    case "role_modifie":
      titre =
        change.role === "moderateur"
          ? "Tu fais maintenant partie de l'équipe de modération"
          : "Tu ne fais plus partie de l'équipe de modération";
      break;
    case "deux_facteurs_reinitialises":
      titre =
        "Ta double authentification a été réinitialisée par un administrateur";
      break;
  }

  return {
    utilisateurId,
    type: change.type,
    titre,
    message: raison,
    lien:
      change.type === "deux_facteurs_reinitialises"
        ? ADMIN_SETTINGS_PATH
        : PROFILE_PATH,
  };
}

/** Personne n'est notifié d'une action qu'il a faite lui-même. */
export function withoutSelf(
  drafts: NotificationDraft[],
  actorId: number,
): NotificationDraft[] {
  return drafts.filter((draft) => draft.utilisateurId !== actorId);
}

export function toNotification(row: {
  id: number;
  type: string;
  titre: string;
  message: string | null;
  lien: string | null;
  lue: boolean;
  dateCreation: Date;
}): Notification {
  return {
    id: row.id,
    type: row.type as TypeNotification,
    titre: row.titre,
    message: row.message,
    lien: row.lien,
    lue: row.lue,
    dateCreation: row.dateCreation.toISOString(),
  };
}

/**
 * Notifications d'une décision sur un signalement. Le rejet ne concerne pas
 * l'auteur (rien ne change pour lui) ; un compte banni ne peut plus les lire.
 */
export function reportDecisionNotifications(
  action: ActionModeration,
  document: DocumentRef,
  raison: string,
): NotificationDraft[] {
  switch (action) {
    case "retirer":
      return [documentNotification("document_retire", document, raison)];
    case "avertir":
      return [documentNotification("avertissement", document, raison)];
    case "suspendre":
      return [
        documentNotification("document_retire", document, raison),
        accountNotification(
          { type: "compte_suspendu" },
          document.uploaderId,
          raison,
        ),
      ];
    default:
      return [];
  }
}
