import {
  type ProblemReportPayload,
  SUJETS_PROBLEME_SUPPORT,
  type SujetProblemeSupport,
} from "shared";
import { z } from "zod";
import { hasApiErrorCode, RATE_LIMITED_MESSAGE } from "./api/errors";

/** Libellés français des sujets du formulaire de support (UI uniquement). */
export const SUJET_PROBLEME_LABELS: Record<SujetProblemeSupport, string> = {
  bug: "Bug technique",
  document: "Problème avec un document",
  compte: "Problème de compte",
  autre: "Autre",
};

export const SUJET_PROBLEME_OPTIONS = SUJETS_PROBLEME_SUPPORT.map((sujet) => ({
  value: sujet,
  label: SUJET_PROBLEME_LABELS[sujet],
}));

export const PROBLEM_DETAILS_MIN_LENGTH = 20;
export const PROBLEM_DETAILS_MAX_LENGTH = 2000;
export const PROBLEM_EMAIL_MAX_LENGTH = 254;
export const PROBLEM_DOCUMENT_URL_MAX_LENGTH = 500;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Formulaire « Signaler un problème » : validation côté client. */
export const problemReportSchema = z
  .object({
    sujet: z.enum(SUJETS_PROBLEME_SUPPORT).or(z.literal("")),
    details: z
      .string()
      .trim()
      .min(
        PROBLEM_DETAILS_MIN_LENGTH,
        `Les détails doivent contenir au moins ${PROBLEM_DETAILS_MIN_LENGTH} caractères.`,
      )
      .max(
        PROBLEM_DETAILS_MAX_LENGTH,
        `Les détails ne peuvent pas dépasser ${PROBLEM_DETAILS_MAX_LENGTH} caractères.`,
      ),
    email: z
      .string()
      .trim()
      .max(
        PROBLEM_EMAIL_MAX_LENGTH,
        `L'email ne peut pas dépasser ${PROBLEM_EMAIL_MAX_LENGTH} caractères.`,
      )
      .refine((value) => value === "" || EMAIL_PATTERN.test(value), {
        message: "Saisis une adresse email valide.",
      }),
    documentUrl: z
      .string()
      .trim()
      .max(
        PROBLEM_DOCUMENT_URL_MAX_LENGTH,
        `Le lien ne peut pas dépasser ${PROBLEM_DOCUMENT_URL_MAX_LENGTH} caractères.`,
      ),
  })
  .superRefine((data, ctx) => {
    if (!data.sujet) {
      ctx.addIssue({
        code: "custom",
        path: ["sujet"],
        message: "Choisis un sujet.",
      });
    }

    if (data.sujet === "document" && !data.documentUrl) {
      ctx.addIssue({
        code: "custom",
        path: ["documentUrl"],
        message: "Indique le lien du document concerné.",
      });
    }
  });

export type ProblemReportFormValues = z.input<typeof problemReportSchema>;
export type ProblemReportFormOutput = z.output<typeof problemReportSchema>;

/** Convertit les valeurs du formulaire en payload API. */
export function toProblemReportPayload(
  values: ProblemReportFormOutput,
  isAuthenticated: boolean,
): ProblemReportPayload {
  return {
    sujet: values.sujet as SujetProblemeSupport,
    details: values.details,
    email: isAuthenticated || !values.email ? undefined : values.email,
    documentUrl: values.sujet === "document" ? values.documentUrl : undefined,
  };
}

/** Message d'erreur de `POST /support/problem-reports`, selon le code. */
export function problemReportErrorMessage(error: unknown): string {
  if (hasApiErrorCode(error, "RATE_LIMITED")) return RATE_LIMITED_MESSAGE;
  if (hasApiErrorCode(error, "VALIDATION_ERROR")) {
    return "Certaines informations sont invalides. Vérifie le formulaire.";
  }
  return "Impossible d’envoyer le signalement pour le moment.";
}
