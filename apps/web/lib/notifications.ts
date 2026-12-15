import type { LucideIcon } from "lucide-react";
import {
  FileCheck,
  FileX,
  KeyRound,
  ShieldCheck,
  Trash2,
  TriangleAlert,
  UserCheck,
  UserX,
} from "lucide-react";
import type { Route } from "next";
import type { TypeNotification } from "shared";

export const NOTIFICATIONS_PAGE_SIZE = 20;

export const NOTIFICATION_ICONS: Record<TypeNotification, LucideIcon> = {
  document_publie: FileCheck,
  document_refuse: FileX,
  document_retire: FileX,
  document_supprime: Trash2,
  avertissement: TriangleAlert,
  compte_suspendu: UserX,
  compte_reactive: UserCheck,
  role_modifie: ShieldCheck,
  deux_facteurs_reinitialises: KeyRound,
};

/** Types dont le message est la raison donnée par l'équipe. */
export function notificationReasonLabel(type: TypeNotification): string {
  return type === "document_publie" ? "Note de l'équipe" : "Raison";
}

/**
 * Lien interne d'une notification. Seuls les chemins du site sont suivis :
 * une valeur inattendue (URL externe, `//hôte`) est ignorée.
 */
export function notificationHref(lien: string | null): Route | null {
  if (!lien || !lien.startsWith("/") || lien.startsWith("//")) {
    return null;
  }

  return lien as Route;
}

/** Texte accessible de la cloche. */
export function unreadNotificationsLabel(count: number): string {
  if (count === 0) {
    return "Notifications";
  }

  return `Notifications, ${count} non lue${count > 1 ? "s" : ""}`;
}
