import type {
  ActionModeration,
  Paginated,
  Role,
  SignalementDetail,
  SignalementListItem,
} from "shared";
import { conflict, forbidden, HttpError } from "../utils/http-error.js";
import * as store from "./reports-store.js";

type Moderator = { id: number; role: Role };

const notFound = () =>
  new HttpError(404, "NOT_FOUND", "Signalement introuvable.");

const alreadyProcessed = () =>
  new HttpError(409, "ALREADY_PROCESSED", "Ce signalement a déjà été traité.");

export async function listReports(
  filters: store.ReportFilters,
  page: number,
  pageSize: number,
): Promise<Paginated<SignalementListItem>> {
  const { items, total } = await store.listReports(filters, page, pageSize);
  return { data: items, total, page, pageSize };
}

export async function getReport(id: number): Promise<SignalementDetail> {
  const report = await store.findReport(id);

  if (!report) {
    throw notFound();
  }

  return report.detail;
}

/**
 * Qui peut sanctionner l'auteur du document (`suspendre`, `bannir`) :
 * jamais soi-même ni un administrateur ; un modérateur seulement par un
 * administrateur. Le compte doit encore pouvoir recevoir la sanction.
 */
function assertSanctionAllowed(
  moderator: Moderator,
  uploader: store.ReportWithUploader["uploader"],
  action: ActionModeration,
): void {
  if (action !== "suspendre" && action !== "bannir") {
    return;
  }

  if (uploader.id === moderator.id) {
    throw forbidden("Tu ne peux pas te sanctionner toi-même.");
  }

  if (uploader.role === "admin") {
    throw forbidden("Un compte administrateur ne peut pas être sanctionné.");
  }

  if (uploader.role === "moderateur" && moderator.role !== "admin") {
    throw forbidden("Seul un administrateur peut sanctionner un modérateur.");
  }

  if (action === "suspendre" && uploader.statut !== "actif") {
    throw conflict("Ce compte n'est pas actif : il ne peut pas être suspendu.");
  }

  if (action === "bannir" && uploader.statut === "supprime") {
    throw conflict("Ce compte est déjà supprimé.");
  }
}

async function decide(
  reportId: number,
  moderator: Moderator,
  action: ActionModeration,
  raison: string,
): Promise<SignalementDetail> {
  const report = await store.findReport(reportId);

  if (!report) {
    throw notFound();
  }

  if (report.detail.statut === "traite" || report.detail.statut === "rejete") {
    throw alreadyProcessed();
  }

  assertSanctionAllowed(moderator, report.uploader, action);

  const applied = await store.applyDecision({
    reportId,
    moderatorId: moderator.id,
    action,
    raison,
    now: new Date(),
  });

  if (!applied) {
    throw alreadyProcessed();
  }

  return getReport(reportId);
}

/** `PATCH /reports/:id` : le document reste en ligne (action `valider`). */
export function rejectReport(
  reportId: number,
  moderator: Moderator,
  raison: string,
): Promise<SignalementDetail> {
  return decide(reportId, moderator, "valider", raison);
}

/** `POST /moderation/actions` : retirer, avertir, suspendre ou bannir. */
export function applyModerationAction(
  reportId: number,
  moderator: Moderator,
  action: Exclude<ActionModeration, "valider">,
  raison: string,
): Promise<SignalementDetail> {
  return decide(reportId, moderator, action, raison);
}
