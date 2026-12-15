import type { Request, Response } from "express";
import { Router } from "express";
import {
  ACTIONS_MODERATION,
  type ActionModeration,
  type ApiResponse,
  DECISIONS_DOCUMENT,
  type DocumentDetail,
  MOTIFS_SIGNALEMENT,
  type SignalementDetail,
  STATUTS_SIGNALEMENT,
} from "shared";
import { z } from "zod";
import { requireAuthContext, requireRole } from "../middleware/auth.js";
import * as documents from "../services/documents-service.js";
import * as reports from "../services/reports-service.js";
import { HttpError } from "../utils/http-error.js";
import { parseBody } from "../utils/validation.js";

const REASON_MIN = 10;
const REASON_MAX = 1000;

const raisonField = z
  .string({ error: "La raison est obligatoire." })
  .trim()
  .min(REASON_MIN, `La raison doit contenir au moins ${REASON_MIN} caractères.`)
  .max(REASON_MAX, `La raison ne peut pas dépasser ${REASON_MAX} caractères.`);

const rejectSchema = z.object({
  statut: z.literal("rejete", {
    error: "Seul le statut « rejete » est accepté.",
  }),
  raison: raisonField,
});

const actionSchema = z.object({
  reportId: z
    .number({ error: "Identifiant de signalement invalide." })
    .int("Identifiant de signalement invalide.")
    .positive("Identifiant de signalement invalide."),
  action: z
    .enum(ACTIONS_MODERATION, { error: "Action de modération invalide." })
    .refine((action) => action !== "valider", "Action de modération invalide.")
    .transform((action) => action as Exclude<ActionModeration, "valider">),
  raison: raisonField,
});

const optional = <T extends z.ZodType>(schema: T) =>
  z.preprocess(
    (value) => (value === "" ? undefined : value),
    schema.optional(),
  );

const positiveInt = (message: string) =>
  z
    .string()
    .regex(/^\d{1,9}$/, message)
    .transform(Number)
    .refine((value) => value > 0, message);

const DEFAULT_PAGE_SIZE = 10;
const MAX_PAGE_SIZE = 50;

const pageFields = {
  page: optional(positiveInt("Page invalide.")).transform((v) => v ?? 1),
  pageSize: optional(positiveInt("Taille de page invalide.")).transform((v) =>
    Math.min(v ?? DEFAULT_PAGE_SIZE, MAX_PAGE_SIZE),
  ),
};

const listSchema = z.object({
  statut: optional(
    z.enum(STATUTS_SIGNALEMENT, { error: "Statut de signalement invalide." }),
  ),
  motif: optional(
    z.enum(MOTIFS_SIGNALEMENT, { error: "Motif de signalement invalide." }),
  ),
  ...pageFields,
});

const pendingListSchema = z.object(pageFields);

const decisionSchema = z
  .object({
    decision: z.enum(DECISIONS_DOCUMENT, { error: "Décision invalide." }),
    raison: optional(raisonField),
  })
  .superRefine((value, ctx) => {
    if (value.decision === "refuser" && value.raison === undefined) {
      ctx.addIssue({
        code: "custom",
        path: ["raison"],
        message: "La raison est obligatoire pour refuser un document.",
      });
    }
  });

function documentId(req: Request): number {
  const raw = String(req.params.id);

  if (!/^\d{1,9}$/.test(raw) || Number(raw) === 0) {
    throw new HttpError(404, "NOT_FOUND", "Document introuvable.");
  }

  return Number(raw);
}

function reportId(req: Request): number {
  const raw = String(req.params.id);

  if (!/^\d{1,9}$/.test(raw) || Number(raw) === 0) {
    throw new HttpError(404, "NOT_FOUND", "Signalement introuvable.");
  }

  return Number(raw);
}

function moderator(res: Response) {
  const { user } = requireAuthContext(res);
  return { id: user.id, role: user.role };
}

const staffOnly = requireRole("moderateur", "admin");

/** `/reports` : file des signalements (modérateurs et administrateurs). */
export const reportsRouter = Router();

reportsRouter.use(staffOnly);

reportsRouter.get("/", async (req, res) => {
  const { page, pageSize, ...filters } = parseBody(listSchema, req.query);
  res.json({
    ok: true,
    ...(await reports.listReports(filters, page, pageSize)),
  });
});

reportsRouter.get("/:id", async (req, res) => {
  const body: ApiResponse<SignalementDetail> = {
    ok: true,
    data: await reports.getReport(reportId(req)),
  };
  res.json(body);
});

reportsRouter.patch("/:id", async (req, res) => {
  const id = reportId(req);
  const { raison } = parseBody(rejectSchema, req.body);
  const body: ApiResponse<SignalementDetail> = {
    ok: true,
    data: await reports.rejectReport(id, moderator(res), raison),
  };
  res.json(body);
});

/** `/moderation` : décisions sur un signalement et file de validation. */
export const moderationRouter = Router();

moderationRouter.post("/actions", staffOnly, async (req, res) => {
  const { reportId: id, action, raison } = parseBody(actionSchema, req.body);
  const body: ApiResponse<SignalementDetail> = {
    ok: true,
    data: await reports.applyModerationAction(
      id,
      moderator(res),
      action,
      raison,
    ),
  };
  res.json(body);
});

moderationRouter.get("/documents", staffOnly, async (req, res) => {
  const page = parseBody(pendingListSchema, req.query);
  res.json({
    ok: true,
    ...(await documents.listPendingDocuments(page, moderator(res).id)),
  });
});

moderationRouter.post(
  "/documents/:id/decision",
  staffOnly,
  async (req, res) => {
    const id = documentId(req);
    const { decision, raison } = parseBody(decisionSchema, req.body);
    const body: ApiResponse<DocumentDetail> = {
      ok: true,
      data: await documents.decidePendingDocument(
        id,
        moderator(res),
        decision,
        raison ?? null,
      ),
    };
    res.json(body);
  },
);
