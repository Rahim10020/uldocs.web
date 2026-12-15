import { Router } from "express";
import {
  ACTIONS_AUDIT,
  ACTIONS_DEMANDE_RETRAIT,
  type AdminSettings,
  type AdminStats,
  type AdminUserDetail,
  type AdminUserListItem,
  type AdminUserUpdatePayload,
  type ApiResponse,
  CATEGORIES_CONTRIBUTION,
  type CopyrightReportDetail,
  FORMATS_DOCUMENT,
  PERIODES_STATS_ADMIN,
  ROLES,
  STATUTS_DEMANDE_RETRAIT,
  STATUTS_UTILISATEUR,
} from "shared";
import { z } from "zod";
import { requireAuthContext, requireRole } from "../middleware/auth.js";
import * as admin from "../services/admin-service.js";
import * as documents from "../services/documents-service.js";
import {
  MAX_UPLOAD_SIZE_MB_CEILING,
  updateSettings,
} from "../services/settings-service.js";
import * as support from "../services/support-service.js";
import { HttpError } from "../utils/http-error.js";
import {
  optionalQuery,
  pageQueryFields,
  parseIdParam,
} from "../utils/pagination.js";
import { parseBody } from "../utils/validation.js";
import { adminAcademicRouter } from "./admin-academic.js";
import { searchSchema } from "./documents.js";

const REASON_MIN = 10;
const REASON_MAX = 1000;

const raisonField = z
  .string({ error: "La raison est obligatoire." })
  .trim()
  .min(REASON_MIN, `La raison doit contenir au moins ${REASON_MIN} caractères.`)
  .max(REASON_MAX, `La raison ne peut pas dépasser ${REASON_MAX} caractères.`);

const statsSchema = z.object({
  period: optionalQuery(
    z.enum(PERIODES_STATS_ADMIN, { error: "Période invalide." }),
  ).transform((value) => value ?? "30d"),
});

const auditSchema = z.object({
  period: optionalQuery(
    z.enum(["7d", "30d"], { error: "Période invalide." }),
  ).transform((value) => value ?? "30d"),
  action: optionalQuery(
    z.enum(ACTIONS_AUDIT, { error: "Action d'audit invalide." }),
  ),
  ...pageQueryFields(20),
});

const usersSchema = z.object({
  q: optionalQuery(
    z.string().trim().max(200, "La recherche est trop longue (200 max)."),
  ),
  role: optionalQuery(z.enum(ROLES, { error: "Rôle invalide." })),
  statut: optionalQuery(
    z.enum(STATUTS_UTILISATEUR, { error: "Statut invalide." }),
  ),
  contribution: optionalQuery(
    z.enum(CATEGORIES_CONTRIBUTION, { error: "Contribution invalide." }),
  ),
  ...pageQueryFields(8),
});

/** Exactement une opération : un rôle ou un statut, avec une raison. */
const userUpdateSchema = z.union(
  [
    z.strictObject({
      role: z.enum(["moderateur", "etudiant"], { error: "Rôle invalide." }),
      raison: raisonField,
    }),
    z.strictObject({
      statut: z.enum(STATUTS_UTILISATEUR, { error: "Statut invalide." }),
      raison: raisonField,
    }),
  ],
  { error: "Indique soit un rôle, soit un statut, avec une raison." },
);

const settingsSchema = z
  .strictObject(
    {
      contactName: z
        .string({ error: "Nom de contact invalide." })
        .trim()
        .min(1, "Le nom de contact est obligatoire.")
        .max(100, "Le nom de contact est trop long (100 max)."),
      contactEmail: z
        .string({ error: "Email de contact invalide." })
        .trim()
        .toLowerCase()
        .pipe(z.email("Email de contact invalide.")),
      maxUploadSizeMb: z
        .number({ error: "Taille maximale invalide." })
        .int("Taille maximale invalide.")
        .min(1, "La taille maximale doit être d'au moins 1 Mo.")
        .max(
          MAX_UPLOAD_SIZE_MB_CEILING,
          `La taille maximale ne peut pas dépasser ${MAX_UPLOAD_SIZE_MB_CEILING} Mo.`,
        ),
      allowedFormats: z
        .array(z.enum(FORMATS_DOCUMENT, { error: "Format invalide." }))
        .min(1, "Au moins un format doit rester autorisé.")
        .transform((formats) => [...new Set(formats)]),
      registrationsEnabled: z.boolean({ error: "Valeur invalide." }),
      maintenanceMode: z.boolean({ error: "Valeur invalide." }),
      manualDocumentValidation: z.boolean({ error: "Valeur invalide." }),
      adminNotifications: z.strictObject(
        {
          newReports: z.boolean().optional(),
          newDocuments: z.boolean().optional(),
          userRegistrations: z.boolean().optional(),
        },
        { error: "Préférences de notification invalides." },
      ),
    },
    { error: "Paramètre inconnu." },
  )
  .partial()
  .refine(
    (value) => Object.keys(value).length > 0,
    "Aucun paramètre à modifier.",
  );

function actor(res: Parameters<typeof requireAuthContext>[0]) {
  const { user } = requireAuthContext(res);
  return { id: user.id, role: user.role };
}

function userId(raw: unknown): number {
  const id = parseIdParam(raw);

  if (id === null) {
    throw new HttpError(404, "NOT_FOUND", "Utilisateur introuvable.");
  }

  return id;
}

/** `/admin` : réservé aux administrateurs. */
export const adminRouter = Router();

adminRouter.use(requireRole("admin"));
adminRouter.use("/academic", adminAcademicRouter);

adminRouter.patch("/settings", async (req, res) => {
  const patch = parseBody(settingsSchema, req.body ?? {});
  const body: ApiResponse<AdminSettings> = {
    ok: true,
    data: await updateSettings(patch, actor(res).id),
  };
  res.json(body);
});

adminRouter.get("/stats", async (req, res) => {
  const { period } = parseBody(statsSchema, req.query);
  const body: ApiResponse<AdminStats> = {
    ok: true,
    data: await admin.getStats(period),
  };
  res.json(body);
});

adminRouter.get("/audit", async (req, res) => {
  const { page, pageSize, ...filters } = parseBody(auditSchema, req.query);
  res.json({ ok: true, ...(await admin.listAudit(filters, page, pageSize)) });
});

adminRouter.get("/users", async (req, res) => {
  const { page, pageSize, ...filters } = parseBody(usersSchema, req.query);
  res.json({ ok: true, ...(await admin.listUsers(filters, page, pageSize)) });
});

adminRouter.get("/users/:id", async (req, res) => {
  const body: ApiResponse<AdminUserDetail> = {
    ok: true,
    data: await admin.getUser(userId(req.params.id), actor(res).id),
  };
  res.json(body);
});

adminRouter.patch("/users/:id", async (req, res) => {
  const id = userId(req.params.id);
  const payload = parseBody(
    userUpdateSchema,
    req.body ?? {},
  ) as AdminUserUpdatePayload;
  const body: ApiResponse<AdminUserListItem> = {
    ok: true,
    data: await admin.updateUser(id, actor(res), payload),
  };
  res.json(body);
});

const twoFactorResetSchema = z.object({ raison: raisonField });

adminRouter.post("/users/:id/2fa/reset", async (req, res) => {
  const id = userId(req.params.id);
  const { raison } = parseBody(twoFactorResetSchema, req.body ?? {});
  await admin.resetUserTwoFactor(id, actor(res), raison);
  res.status(204).end();
});

/* ---------- Demandes de retrait (droit d'auteur) ---------- */

const copyrightListSchema = z.object({
  statut: optionalQuery(
    z.enum(STATUTS_DEMANDE_RETRAIT, { error: "Statut invalide." }),
  ),
  ...pageQueryFields(10),
});

const copyrightDecisionSchema = z.object({
  decision: z.enum(ACTIONS_DEMANDE_RETRAIT, { error: "Décision invalide." }),
  raison: raisonField,
});

function copyrightReportId(raw: unknown): number {
  const id = parseIdParam(raw);

  if (id === null) {
    throw new HttpError(404, "NOT_FOUND", "Demande de retrait introuvable.");
  }

  return id;
}

adminRouter.get("/copyright-reports", async (req, res) => {
  const { statut, page, pageSize } = parseBody(copyrightListSchema, req.query);
  const { items, total } = await support.listCopyrightReports(
    statut,
    page,
    pageSize,
  );
  res.json({ ok: true, data: items, total, page, pageSize });
});

adminRouter.get("/copyright-reports/:id", async (req, res) => {
  const body: ApiResponse<CopyrightReportDetail> = {
    ok: true,
    data: await support.getCopyrightReport(copyrightReportId(req.params.id)),
  };
  res.json(body);
});

adminRouter.patch("/copyright-reports/:id", async (req, res) => {
  const id = copyrightReportId(req.params.id);
  const input = parseBody(copyrightDecisionSchema, req.body ?? {});
  const body: ApiResponse<CopyrightReportDetail> = {
    ok: true,
    data: await support.decideCopyrightReport(id, actor(res).id, input),
  };
  res.json(body);
});

adminRouter.get("/documents", async (req, res) => {
  const { page, pageSize, tri, ...filters } = parseBody(
    searchSchema,
    req.query,
  );
  const result = await documents.searchAdminDocuments(
    { ...filters, tri: tri ?? (filters.q ? "pertinence" : "recent") },
    { page, pageSize },
    actor(res).id,
  );
  res.json({ ok: true, ...result });
});
