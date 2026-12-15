import {
  ACTIONS_MODERATION,
  type ActionModeration,
  MOTIFS_SIGNALEMENT,
  type MotifSignalement,
  STATUTS_DEMANDE_RETRAIT,
  STATUTS_SIGNALEMENT,
  type StatutDemandeRetrait,
  type StatutSignalement,
} from "shared";
import { z } from "zod";
import { hasApiErrorCode, RATE_LIMITED_MESSAGE } from "./api/errors";

/** Libellés français des motifs de signalement (UI uniquement). */
export const MOTIF_SIGNALEMENT_LABELS: Record<MotifSignalement, string> = {
  contenu_illegal: "Contenu illégal",
  erreur: "Erreur dans le document",
  doublon: "Doublon",
  mal_classe: "Mal classé",
  qualite: "Qualité médiocre (illisible)",
  droit_auteur: "Droit d'auteur",
  autre: "Autre",
};

export const MOTIF_SIGNALEMENT_OPTIONS = MOTIFS_SIGNALEMENT.map((motif) => ({
  value: motif,
  label: MOTIF_SIGNALEMENT_LABELS[motif],
}));

/** Libellés français des statuts de signalement (UI uniquement). */
export const STATUT_SIGNALEMENT_LABELS: Record<StatutSignalement, string> = {
  ouvert: "Ouvert",
  en_cours: "En attente",
  traite: "Validé",
  rejete: "Rejeté",
};

/** Options de statut prêtes à l'emploi, dans l'ordre de `STATUTS_SIGNALEMENT`. */
export const STATUT_SIGNALEMENT_OPTIONS = STATUTS_SIGNALEMENT.map((statut) => ({
  value: statut,
  label: STATUT_SIGNALEMENT_LABELS[statut],
}));

/** Libellés français des statuts des demandes de retrait. */
export const STATUT_DEMANDE_RETRAIT_LABELS: Record<
  StatutDemandeRetrait,
  string
> = {
  en_attente: "En attente",
  retiree: "Document retiré",
  refusee: "Refusée",
};

export const STATUT_DEMANDE_RETRAIT_OPTIONS = STATUTS_DEMANDE_RETRAIT.map(
  (statut) => ({
    value: statut,
    label: STATUT_DEMANDE_RETRAIT_LABELS[statut],
  }),
);

export function readStatutDemandeRetrait(
  value: string | null,
): StatutDemandeRetrait | undefined {
  return value &&
    STATUTS_DEMANDE_RETRAIT.includes(value as StatutDemandeRetrait)
    ? (value as StatutDemandeRetrait)
    : undefined;
}

export function readMotifSignalement(
  value: string | null,
): MotifSignalement | undefined {
  return value && MOTIFS_SIGNALEMENT.includes(value as MotifSignalement)
    ? (value as MotifSignalement)
    : undefined;
}

export function readStatutSignalement(
  value: string | null,
): StatutSignalement | undefined {
  return value && STATUTS_SIGNALEMENT.includes(value as StatutSignalement)
    ? (value as StatutSignalement)
    : undefined;
}

/** Libellés des décisions de modération, dans le contexte d'un signalement. */
export const MODERATION_DECISION_LABELS: Record<ActionModeration, string> = {
  valider: "Rejeter le signalement",
  retirer: "Retirer le document",
  avertir: "Avertir l'uploader",
  suspendre: "Suspendre l'uploader",
  bannir: "Bannir l'uploader",
};

/**
 * Décisions proposées au modérateur : actions punitives dans l'ordre de
 * `ACTIONS_MODERATION`, puis `valider` (rejet) en dernier.
 */
export const MODERATION_DECISION_OPTIONS = [
  ...ACTIONS_MODERATION.filter((action) => action !== "valider"),
  ...ACTIONS_MODERATION.filter((action) => action === "valider"),
].map((action) => ({
  value: action,
  label: MODERATION_DECISION_LABELS[action],
}));

export const MODERATION_REASON_MIN_LENGTH = 10;
export const MODERATION_REASON_MAX_LENGTH = 1000;

/** Libellés et placeholder du champ texte de décision selon l'action choisie. */
export function getModerationReasonFieldCopy(
  action: ActionModeration | "" | undefined,
): { label: string; placeholder: string; summaryLabel: string } {
  if (action === "avertir") {
    return {
      label: "Message d'avertissement (obligatoire)",
      placeholder: "Message à envoyer à l'uploader…",
      summaryLabel: "Message d'avertissement",
    };
  }

  return {
    label: "Raison (obligatoire)",
    placeholder: "Explique ta décision…",
    summaryLabel: "Raison (obligatoire)",
  };
}

/** Schéma du formulaire de décision de modération. */
export const moderationDecisionSchema = z
  .object({
    action: z
      .enum(ACTIONS_MODERATION)
      .or(z.literal(""))
      .refine((value) => value !== "", {
        message: "Choisis une action à appliquer.",
      }),
    raison: z.string().trim(),
  })
  .superRefine((data, ctx) => {
    const isWarning = data.action === "avertir";

    if (data.raison.length < MODERATION_REASON_MIN_LENGTH) {
      ctx.addIssue({
        code: "custom",
        path: ["raison"],
        message: isWarning
          ? `Le message d'avertissement doit contenir au moins ${MODERATION_REASON_MIN_LENGTH} caractères.`
          : `La raison doit contenir au moins ${MODERATION_REASON_MIN_LENGTH} caractères.`,
      });
      return;
    }

    if (data.raison.length > MODERATION_REASON_MAX_LENGTH) {
      ctx.addIssue({
        code: "custom",
        path: ["raison"],
        message: isWarning
          ? `Le message d'avertissement ne peut pas dépasser ${MODERATION_REASON_MAX_LENGTH} caractères.`
          : `La raison ne peut pas dépasser ${MODERATION_REASON_MAX_LENGTH} caractères.`,
      });
    }
  });

export type ModerationDecisionFormValues = z.input<
  typeof moderationDecisionSchema
>;
export type ModerationDecisionFormOutput = z.output<
  typeof moderationDecisionSchema
>;

/** Schéma du formulaire de signalement d'un document. */
export const reportDocumentSchema = z.object({
  motif: z
    .enum(MOTIFS_SIGNALEMENT)
    .or(z.literal(""))
    .refine((value) => value !== "", {
      message: "Choisis un motif pour signaler ce document.",
    }),
  commentaire: z
    .string()
    .trim()
    .max(1000, "Les détails ne peuvent pas dépasser 1000 caractères."),
});

export type ReportDocumentFormValues = z.input<typeof reportDocumentSchema>;
export type ReportDocumentFormOutput = z.output<typeof reportDocumentSchema>;

/** Message affiché quand l'envoi d'un signalement échoue, selon le code d'API. */
export function reportErrorMessage(error: unknown): string {
  if (hasApiErrorCode(error, "CONFLICT")) {
    return "Tu as déjà signalé ce document. Il est en cours d'examen.";
  }

  if (hasApiErrorCode(error, "FORBIDDEN")) {
    return "Tu ne peux pas signaler ton propre document.";
  }

  if (hasApiErrorCode(error, "RATE_LIMITED")) {
    return RATE_LIMITED_MESSAGE;
  }

  if (hasApiErrorCode(error, "NOT_FOUND")) {
    return "Ce document n'est plus disponible.";
  }

  return "Impossible d'envoyer le signalement pour le moment.";
}

/** Message affiché quand une décision de modération échoue, selon le code d'API. */
export function moderationErrorMessage(error: unknown): string {
  if (hasApiErrorCode(error, "ALREADY_PROCESSED")) {
    return "Ce signalement a déjà été traité. Recharge la page pour voir la décision.";
  }

  if (hasApiErrorCode(error, "FORBIDDEN")) {
    return "Tu ne peux pas appliquer cette sanction à ce compte.";
  }

  if (hasApiErrorCode(error, "CONFLICT")) {
    return "Ce compte ne peut plus recevoir cette sanction : il est déjà suspendu ou supprimé.";
  }

  if (hasApiErrorCode(error, "NOT_FOUND")) {
    return "Ce signalement n'existe plus.";
  }

  if (hasApiErrorCode(error, "VALIDATION_ERROR")) {
    return "Vérifie l'action choisie et la raison.";
  }

  return "La décision n'a pas pu être appliquée.";
}

/** Message d'une décision sur un document en attente, d'après le code API. */
export function pendingDocumentErrorMessage(error: unknown): string {
  if (hasApiErrorCode(error, "ALREADY_PROCESSED")) {
    return "Ce document a déjà été traité par un autre membre de l'équipe.";
  }

  if (hasApiErrorCode(error, "FORBIDDEN")) {
    return "Un autre membre de l'équipe doit valider ton propre document.";
  }

  if (hasApiErrorCode(error, "NOT_FOUND")) {
    return "Ce document n'existe plus.";
  }

  if (hasApiErrorCode(error, "VALIDATION_ERROR")) {
    return `La raison doit contenir entre ${MODERATION_REASON_MIN_LENGTH} et ${MODERATION_REASON_MAX_LENGTH} caractères.`;
  }

  return "La décision n'a pas pu être enregistrée.";
}
