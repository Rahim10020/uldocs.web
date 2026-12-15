import type { CopyrightReportPayload } from "shared";
import { z } from "zod";
import { hasApiErrorCode, RATE_LIMITED_MESSAGE } from "./api/errors";
import { getDocumentFormat } from "./document-upload";

export const COPYRIGHT_NAME_MIN_LENGTH = 2;
export const COPYRIGHT_NAME_MAX_LENGTH = 100;
export const COPYRIGHT_EMAIL_MAX_LENGTH = 254;
export const COPYRIGHT_URL_MAX_LENGTH = 500;
export const COPYRIGHT_TITLE_MIN_LENGTH = 2;
export const COPYRIGHT_TITLE_MAX_LENGTH = 200;
export const COPYRIGHT_MESSAGE_MIN_LENGTH = 20;
export const COPYRIGHT_MESSAGE_MAX_LENGTH = 2000;

export const COPYRIGHT_PROOF_MAX_BYTES = 10 * 1024 * 1024;
export const COPYRIGHT_PROOF_MAX_LABEL = "10 Mo";
export const COPYRIGHT_PROOF_ACCEPT =
  ".pdf,.jpg,.jpeg,.png,application/pdf,image/jpeg,image/png";

/** Vrai si la valeur est une URL HTTP ou HTTPS valide. */
export function isHttpUrl(value: string): boolean {
  try {
    const url = new URL(value);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}

/** Formulaire de demande de retrait : validation côté client. */
export const copyrightReportSchema = z.object({
  nomComplet: z
    .string()
    .trim()
    .min(
      COPYRIGHT_NAME_MIN_LENGTH,
      `Le nom complet doit contenir au moins ${COPYRIGHT_NAME_MIN_LENGTH} caractères.`,
    )
    .max(
      COPYRIGHT_NAME_MAX_LENGTH,
      `Le nom complet ne peut pas dépasser ${COPYRIGHT_NAME_MAX_LENGTH} caractères.`,
    ),
  email: z
    .string()
    .trim()
    .min(1, "L’adresse email est requise.")
    .max(
      COPYRIGHT_EMAIL_MAX_LENGTH,
      `L'email ne peut pas dépasser ${COPYRIGHT_EMAIL_MAX_LENGTH} caractères.`,
    )
    .email("Adresse email invalide."),
  documentUrl: z
    .string()
    .trim()
    .min(1, "Le lien du document est requis.")
    .max(
      COPYRIGHT_URL_MAX_LENGTH,
      `Le lien ne peut pas dépasser ${COPYRIGHT_URL_MAX_LENGTH} caractères.`,
    )
    .refine(
      isHttpUrl,
      "Entre une URL valide commençant par http:// ou https://.",
    ),
  titreDocument: z
    .string()
    .trim()
    .min(
      COPYRIGHT_TITLE_MIN_LENGTH,
      `Le titre doit contenir au moins ${COPYRIGHT_TITLE_MIN_LENGTH} caractères.`,
    )
    .max(
      COPYRIGHT_TITLE_MAX_LENGTH,
      `Le titre ne peut pas dépasser ${COPYRIGHT_TITLE_MAX_LENGTH} caractères.`,
    ),
  message: z
    .string()
    .trim()
    .min(
      COPYRIGHT_MESSAGE_MIN_LENGTH,
      `Le message doit contenir au moins ${COPYRIGHT_MESSAGE_MIN_LENGTH} caractères.`,
    )
    .max(
      COPYRIGHT_MESSAGE_MAX_LENGTH,
      `Le message ne peut pas dépasser ${COPYRIGHT_MESSAGE_MAX_LENGTH} caractères.`,
    ),
  certification: z
    .boolean()
    .refine(
      (value) => value,
      "Tu dois certifier être l’auteur ou le représentant légal de cette œuvre.",
    ),
});

export type CopyrightReportFormValues = z.input<typeof copyrightReportSchema>;
export type CopyrightReportFormOutput = z.output<typeof copyrightReportSchema>;

/** Valide la preuve de propriété facultative. */
export function validateCopyrightProof(file: File): string | null {
  if (file.size <= 0) {
    return "Le fichier est vide.";
  }

  if (file.size > COPYRIGHT_PROOF_MAX_BYTES) {
    return `La preuve ne peut pas dépasser ${COPYRIGHT_PROOF_MAX_LABEL}.`;
  }

  const format = getDocumentFormat(file);

  if (format !== "pdf" && format !== "image") {
    return "Formats acceptés : PDF, JPG, PNG.";
  }

  return null;
}

/** Construit le `FormData` attendu par `POST /support/copyright-reports`. */
export function buildCopyrightReportFormData(
  values: CopyrightReportFormOutput,
  proof: File | null,
): FormData {
  const formData = new FormData();

  formData.set("nomComplet", values.nomComplet);
  formData.set("email", values.email);
  formData.set("documentUrl", values.documentUrl);
  formData.set("titreDocument", values.titreDocument);
  formData.set("message", values.message);
  formData.set("certification", "true");

  if (proof) {
    formData.set("preuve", proof);
  }

  return formData;
}

/** Payload texte d'une demande valide (hors fichier). */
export function toCopyrightReportPayload(
  values: CopyrightReportFormOutput,
): CopyrightReportPayload {
  return {
    nomComplet: values.nomComplet,
    email: values.email,
    documentUrl: values.documentUrl,
    titreDocument: values.titreDocument,
    message: values.message,
    certification: true,
  };
}

/** Message d'erreur de `POST /support/copyright-reports`, selon le code. */
export function copyrightReportErrorMessage(error: unknown): string {
  if (hasApiErrorCode(error, "RATE_LIMITED")) return RATE_LIMITED_MESSAGE;
  if (hasApiErrorCode(error, "PAYLOAD_TOO_LARGE")) {
    return `La preuve ne peut pas dépasser ${COPYRIGHT_PROOF_MAX_LABEL}.`;
  }
  if (hasApiErrorCode(error, "VALIDATION_ERROR")) {
    return "Certaines informations sont invalides. Vérifie le formulaire et le format de la preuve (PDF, JPG ou PNG).";
  }
  return "Impossible d’envoyer la demande pour le moment.";
}

/** Message d'erreur de la décision admin sur une demande, selon le code. */
export function copyrightDecisionErrorMessage(error: unknown): string {
  if (hasApiErrorCode(error, "ALREADY_PROCESSED")) {
    return "Cette demande a déjà été traitée. Recharge la page.";
  }
  if (hasApiErrorCode(error, "NOT_FOUND")) {
    return "Le document visé n’existe pas sur UL Docs. Tu peux refuser la demande.";
  }
  if (hasApiErrorCode(error, "VALIDATION_ERROR")) {
    return "La raison doit contenir entre 10 et 1000 caractères.";
  }
  return "Impossible d’enregistrer la décision pour le moment.";
}
