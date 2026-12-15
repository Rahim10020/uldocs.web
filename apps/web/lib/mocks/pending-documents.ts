import type { DecisionDocument, DocumentDetail, Utilisateur } from "shared";
import { ApiError } from "../api/errors";
import {
  MODERATION_REASON_MAX_LENGTH,
  MODERATION_REASON_MIN_LENGTH,
} from "../reports";
import { getMockDocument, setMockDocumentStatus } from "./documents";
import { pushMockNotification } from "./notifications";

function validateReason(raison: unknown, required: boolean): string | null {
  if (raison === undefined || raison === null || raison === "") {
    if (required) {
      throw new ApiError(
        "La raison est obligatoire pour refuser un document",
        400,
        "VALIDATION_ERROR",
      );
    }

    return null;
  }

  if (typeof raison !== "string") {
    throw new ApiError("Raison invalide", 400, "VALIDATION_ERROR");
  }

  const trimmed = raison.trim();

  if (
    trimmed.length < MODERATION_REASON_MIN_LENGTH ||
    trimmed.length > MODERATION_REASON_MAX_LENGTH
  ) {
    throw new ApiError(
      `La raison doit contenir entre ${MODERATION_REASON_MIN_LENGTH} et ${MODERATION_REASON_MAX_LENGTH} caractères`,
      400,
      "VALIDATION_ERROR",
    );
  }

  return trimmed;
}

/** POST /moderation/documents/:id/decision — publie ou refuse un document. */
export function decideMockPendingDocument({
  documentId,
  moderator,
  decision,
  raison,
}: {
  documentId: number;
  moderator: Pick<Utilisateur, "id" | "role">;
  decision: unknown;
  raison: unknown;
}): DocumentDetail {
  if (decision !== "publier" && decision !== "refuser") {
    throw new ApiError("Décision invalide", 400, "VALIDATION_ERROR");
  }

  const reason = validateReason(
    raison,
    (decision as DecisionDocument) === "refuser",
  );

  const document = getMockDocument(documentId);

  if (!document) {
    throw new ApiError("Document introuvable", 404, "NOT_FOUND");
  }

  if (document.uploader.id === moderator.id && moderator.role !== "admin") {
    throw new ApiError(
      "Un autre membre de l'équipe doit valider ton document",
      403,
      "FORBIDDEN",
    );
  }

  if (document.statut !== "en_attente") {
    throw new ApiError(
      "Ce document n'est plus en attente de validation",
      409,
      "ALREADY_PROCESSED",
    );
  }

  setMockDocumentStatus(
    documentId,
    decision === "publier" ? "valide" : "retire",
  );

  if (document.uploader.id !== moderator.id) {
    pushMockNotification({
      utilisateurId: document.uploader.id,
      type: decision === "publier" ? "document_publie" : "document_refuse",
      titre:
        decision === "publier"
          ? `Ton document « ${document.titre} » est publié`
          : `Ton document « ${document.titre} » n'a pas été publié`,
      message: reason,
      lien: `/documents/${documentId}`,
    });
  }

  return getMockDocument(documentId) as DocumentDetail;
}
