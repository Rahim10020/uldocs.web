import type { LucideIcon } from "lucide-react";
import {
  Ban,
  FileCheck,
  FilePen,
  FilePlus,
  FileX,
  KeyRound,
  ShieldCheck,
  Trash2,
  TriangleAlert,
  UserCheck,
  UserCog,
  UserX,
} from "lucide-react";
import type { Route } from "next";
import {
  ACTIONS_AUDIT,
  type AuditAction,
  type AuditEntry,
  type AuditPeriod,
  type AuditTargetType,
  PERIODES_STATS_ADMIN,
} from "shared";
import { routes } from "./routes";

export const ADMIN_AUDIT_PAGE_SIZE = 8;

/** Verbe affiché devant la cible dans le fil d'activité. */
export const AUDIT_ACTION_LABELS: Record<AuditAction, string> = {
  document_cree: "a importé",
  document_modifie: "a modifié",
  document_retire: "a retiré",
  document_valide: "a publié",
  document_supprime: "a supprimé",
  signalement_traite: "a traité",
  utilisateur_averti: "a averti",
  utilisateur_suspendu: "a suspendu",
  utilisateur_reactive: "a réactivé",
  utilisateur_banni: "a banni",
  role_modifie: "a changé le rôle de",
  deux_facteurs_reinitialises: "a réinitialisé la double authentification de",
};

export const AUDIT_ACTION_OPTIONS = ACTIONS_AUDIT.map((value) => ({
  value,
  label: AUDIT_ACTION_LABELS[value],
}));

const AUDIT_PERIOD_LABELS: Record<AuditPeriod, string> = {
  "7d": "7 derniers jours",
  "30d": "30 derniers jours",
};

export const AUDIT_PERIOD_OPTIONS = PERIODES_STATS_ADMIN.filter(
  (value): value is AuditPeriod => value !== "12m",
).map((value) => ({ value, label: AUDIT_PERIOD_LABELS[value] }));

export const DEFAULT_AUDIT_PERIOD: AuditPeriod = "30d";

/** Date et heure locales, ex. « 12/10/2026 à 14:30 ». */
export function formatAuditDate(value: string): string {
  const date = new Date(value);

  if (!Number.isFinite(date.getTime())) {
    return "";
  }

  const datePart = new Intl.DateTimeFormat("fr-FR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  }).format(date);
  const timePart = new Intl.DateTimeFormat("fr-FR", {
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).format(date);

  return `${datePart} à ${timePart}`;
}

export const AUDIT_ACTION_ICONS: Record<AuditAction, LucideIcon> = {
  document_cree: FilePlus,
  document_modifie: FilePen,
  document_retire: FileX,
  document_valide: FileCheck,
  document_supprime: Trash2,
  signalement_traite: ShieldCheck,
  utilisateur_averti: TriangleAlert,
  utilisateur_suspendu: UserX,
  utilisateur_reactive: UserCheck,
  utilisateur_banni: Ban,
  role_modifie: UserCog,
  deux_facteurs_reinitialises: KeyRound,
};

/** Libellés des types de cible du journal d'audit. */
export const AUDIT_TARGET_LABELS: Record<AuditTargetType, string> = {
  document: "Document",
  utilisateur: "Utilisateur",
  signalement: "Signalement",
  systeme: "Système",
};

/** Lien vers la cible d'une entrée d'audit, quand une page existe. */
export function getAuditTargetHref(entry: AuditEntry): Route | null {
  if (entry.cible.id === null) {
    return null;
  }

  switch (entry.cible.type) {
    case "document":
      return routes.document(entry.cible.id) as Route;
    case "utilisateur":
      return routes.profileById(entry.cible.id) as Route;
    case "signalement":
      return routes.adminModeration as Route;
    default:
      return null;
  }
}
