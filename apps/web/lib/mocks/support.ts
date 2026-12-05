import { type ProblemReportPayload, SUJETS_PROBLEME_SUPPORT } from "shared";
import { ApiError } from "../api/errors";
import {
  PROBLEM_DETAILS_MAX_LENGTH,
  PROBLEM_DETAILS_MIN_LENGTH,
  PROBLEM_DOCUMENT_URL_MAX_LENGTH,
  PROBLEM_EMAIL_MAX_LENGTH,
} from "../support";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

let problemReports: ProblemReportPayload[] = [];

/** Remet à zéro les signalements de support (tests). */
export function resetMockProblemReports(): void {
  problemReports = [];
}

/** Signalements de support enregistrés depuis le dernier reset (tests). */
export function getMockProblemReports(): ProblemReportPayload[] {
  return [...problemReports];
}

export function submitMockProblemReport(payload: ProblemReportPayload): void {
  if (!SUJETS_PROBLEME_SUPPORT.includes(payload.sujet)) {
    throw new ApiError("Sujet invalide.", 400, "VALIDATION_ERROR");
  }

  const details = payload.details?.trim() ?? "";

  if (
    details.length < PROBLEM_DETAILS_MIN_LENGTH ||
    details.length > PROBLEM_DETAILS_MAX_LENGTH
  ) {
    throw new ApiError(
      `Les détails doivent contenir entre ${PROBLEM_DETAILS_MIN_LENGTH} et ${PROBLEM_DETAILS_MAX_LENGTH} caractères.`,
      400,
      "VALIDATION_ERROR",
    );
  }

  const email = payload.email?.trim() ?? "";

  if (
    email.length > PROBLEM_EMAIL_MAX_LENGTH ||
    (email !== "" && !EMAIL_PATTERN.test(email))
  ) {
    throw new ApiError(
      "L'adresse email est invalide.",
      400,
      "VALIDATION_ERROR",
    );
  }

  const documentUrl = payload.documentUrl?.trim() ?? "";

  if (
    payload.sujet === "document" &&
    (documentUrl === "" || documentUrl.length > PROBLEM_DOCUMENT_URL_MAX_LENGTH)
  ) {
    throw new ApiError(
      "Le lien du document est requis et doit être valide.",
      400,
      "VALIDATION_ERROR",
    );
  }

  problemReports = [
    ...problemReports,
    {
      sujet: payload.sujet,
      details,
      ...(email ? { email } : {}),
      ...(payload.sujet === "document" ? { documentUrl } : {}),
    },
  ];
}
