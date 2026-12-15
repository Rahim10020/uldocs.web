import type { Request, RequestHandler, Response } from "express";
import { Router } from "express";
import multer from "multer";
import {
  type ApiResponse,
  FORMATS_DOCUMENT,
  LANGUES,
  MOTIFS_SIGNALEMENT,
  type MotifSignalement,
  type Role,
  TRIS_DOCUMENTS,
  TYPES_DOCUMENT,
  VOTES_DOCUMENT,
} from "shared";
import { z } from "zod";
import { session as sessionConfig } from "../config/env.js";
import {
  getAuth,
  requireAuth,
  requireAuthContext,
} from "../middleware/auth.js";
import { rateLimit } from "../middleware/rate-limit.js";
import * as documents from "../services/documents-service.js";
import { getSettings } from "../services/settings-service.js";
import { HttpError, validationError } from "../utils/http-error.js";
import { hashIp } from "../utils/tokens.js";
import { parseBody } from "../utils/validation.js";

/* ---------- Champs ---------- */

const titreField = z
  .string({ error: "Le titre est obligatoire." })
  .trim()
  .min(1, "Le titre est obligatoire.")
  .max(160, "Le titre ne peut pas dépasser 160 caractères.");

const descriptionField = z
  .string({ error: "Description invalide." })
  .trim()
  .max(1000, "La description ne peut pas dépasser 1000 caractères.")
  .transform((value) => value || null);

const typeField = z.enum(TYPES_DOCUMENT, {
  error: "Type de document invalide.",
});

const ANNEE_MESSAGE = "Année académique invalide (format attendu : 2024-2025).";

const anneeAcademiqueField = z
  .string({ error: ANNEE_MESSAGE })
  .trim()
  .regex(/^\d{4}-\d{4}$/, ANNEE_MESSAGE)
  .refine(
    (value) => Number(value.slice(5)) === Number(value.slice(0, 4)) + 1,
    ANNEE_MESSAGE,
  );

const langueField = z.enum(LANGUES, { error: "Langue non prise en charge." });

/** Entier positif reçu en texte (query string, formulaire multipart). */
function textId(message: string) {
  return z
    .string({ error: message })
    .trim()
    .regex(/^\d{1,9}$/, message)
    .transform(Number)
    .refine((value) => value > 0, message);
}

/** Champ texte facultatif : une valeur vide équivaut à une valeur absente. */
function optionalText<T extends z.ZodType>(schema: T) {
  return z.preprocess(
    (value) =>
      typeof value === "string" && value.trim() === "" ? undefined : value,
    schema.optional(),
  );
}

const NB_PAGES_MESSAGE = "Nombre de pages invalide.";

const createSchema = z.object({
  titre: titreField,
  description: optionalText(descriptionField),
  type: typeField,
  ueId: textId("UE invalide."),
  enseignantId: optionalText(textId("Enseignant invalide.")),
  anneeAcademique: anneeAcademiqueField,
  langue: optionalText(langueField),
  nbPages: optionalText(
    textId(NB_PAGES_MESSAGE).refine(
      (value) => value <= 10_000,
      NB_PAGES_MESSAGE,
    ),
  ),
  certification: z.literal("true", {
    error: "La certification est obligatoire.",
  }),
});

const updateSchema = z.object({
  titre: titreField.optional(),
  description: descriptionField.nullable().optional(),
  type: typeField.optional(),
  ueId: z
    .number({ error: "UE invalide." })
    .int("UE invalide.")
    .positive("UE invalide.")
    .optional(),
  enseignantId: z
    .number({ error: "Enseignant invalide." })
    .int("Enseignant invalide.")
    .positive("Enseignant invalide.")
    .nullable()
    .optional(),
  anneeAcademique: anneeAcademiqueField.optional(),
  langue: langueField.optional(),
  nbPages: z
    .number({ error: NB_PAGES_MESSAGE })
    .int(NB_PAGES_MESSAGE)
    .positive(NB_PAGES_MESSAGE)
    .max(10_000, NB_PAGES_MESSAGE)
    .nullable()
    .optional(),
});

const DEFAULT_PAGE_SIZE = 20;
const MAX_PAGE_SIZE = 50;

/** `page` ≥ 1 ; `pageSize` entre 1 et 50 (ramené à 50 au-delà). */
const pageSchema = z.object({
  page: optionalText(textId("Page invalide.")).transform((value) => value ?? 1),
  pageSize: optionalText(textId("Taille de page invalide.")).transform(
    (value) => Math.min(value ?? DEFAULT_PAGE_SIZE, MAX_PAGE_SIZE),
  ),
});

const label = (message: string) =>
  optionalText(z.string().trim().max(20, message));

export const searchSchema = pageSchema.extend({
  q: optionalText(
    z.string().trim().max(200, "La recherche est trop longue (200 max)."),
  ),
  faculteId: optionalText(textId("Faculté invalide.")),
  filiereId: optionalText(textId("Filière invalide.")),
  niveau: label("Niveau invalide."),
  semestre: label("Semestre invalide."),
  ueId: optionalText(textId("UE invalide.")),
  type: optionalText(typeField),
  format: optionalText(z.enum(FORMATS_DOCUMENT, { error: "Format invalide." })),
  anneeAcademique: optionalText(anneeAcademiqueField),
  tri: optionalText(z.enum(TRIS_DOCUMENTS, { error: "Tri invalide." })),
});

const reactionSchema = z.object({
  valeur: z.enum(VOTES_DOCUMENT, { error: "Réaction invalide." }).nullable(),
});

const reportSchema = z.object({
  motif: z
    .enum(MOTIFS_SIGNALEMENT, { error: "Motif de signalement invalide." })
    .refine(
      (motif) => motif !== "droit_auteur",
      "Utilise le formulaire dédié aux demandes de retrait.",
    )
    .transform((motif) => motif as Exclude<MotifSignalement, "droit_auteur">),
  commentaire: z
    .string({ error: "Commentaire invalide." })
    .trim()
    .max(1000, "Les détails ne peuvent pas dépasser 1000 caractères.")
    .optional()
    .transform((value) => value || null),
});

/* ---------- Utilitaires de route ---------- */

/** Identifiant de chemin : tout ce qui n'est pas un entier positif → 404. */
function documentId(req: Request): number {
  const raw = String(req.params.id);

  if (!/^\d{1,9}$/.test(raw) || Number(raw) === 0) {
    throw documents.notFound();
  }

  return Number(raw);
}

function viewer(res: Response): documents.Viewer {
  const auth = getAuth(res);
  return auth ? { id: auth.user.id, role: auth.user.role } : null;
}

function currentUser(res: Response): { id: number; role: Role } {
  const { user } = requireAuthContext(res);
  return { id: user.id, role: user.role };
}

/** `page` / `pageSize` d'une query string (listes paginées). */
export function parsePage(query: unknown) {
  return parseBody(pageSchema, query);
}

const perUser = (windowMs: number, max: number) =>
  rateLimit({
    windowMs,
    max,
    key: (_req, res) => {
      const auth = getAuth(res);
      return auth ? `user:${auth.user.id}` : null;
    },
  });

const HOUR = 60 * 60 * 1000;

/**
 * Reçoit le fichier `fichier` en mémoire, avec la limite de taille de la
 * configuration (`GET /settings`) : au-delà, `413 PAYLOAD_TOO_LARGE`.
 */
const receiveDocument: RequestHandler = async (req, res, next) => {
  const { maxUploadSizeMb } = await getSettings();
  const parser = multer({
    storage: multer.memoryStorage(),
    limits: {
      fileSize: maxUploadSizeMb * 1024 * 1024,
      files: 1,
      fields: 20,
      fieldSize: 10_000,
    },
  }).single("fichier");

  parser(req, res, (error: unknown) => {
    if (!error) {
      next();
      return;
    }

    if (error instanceof multer.MulterError) {
      next(
        error.code === "LIMIT_FILE_SIZE"
          ? new HttpError(
              413,
              "PAYLOAD_TOO_LARGE",
              `Le fichier dépasse la taille maximale de ${maxUploadSizeMb} Mo.`,
            )
          : validationError("Envoie un seul fichier, dans le champ fichier."),
      );
      return;
    }

    next(validationError("L'envoi du fichier a échoué."));
  });
};

/* ---------- Routes ---------- */

export const documentsRouter = Router();

documentsRouter.get("/", async (req, res) => {
  const { page, pageSize, tri, ...filters } = parseBody(
    searchSchema,
    req.query,
  );
  const result = await documents.searchDocuments(
    { ...filters, tri: tri ?? (filters.q ? "pertinence" : "recent") },
    { page, pageSize },
    viewer(res),
  );
  res.json({ ok: true, ...result });
});

documentsRouter.get("/mine", requireAuth, async (req, res) => {
  const result = await documents.listMyDocuments(
    currentUser(res).id,
    parsePage(req.query),
  );
  res.json({ ok: true, ...result });
});

documentsRouter.get("/favorites", requireAuth, async (req, res) => {
  const result = await documents.listFavorites(
    currentUser(res).id,
    parsePage(req.query),
  );
  res.json({ ok: true, ...result });
});

documentsRouter.post(
  "/",
  requireAuth,
  perUser(HOUR, 30),
  receiveDocument,
  async (req, res) => {
    const fields = parseBody(createSchema, req.body);

    if (!req.file) {
      throw validationError("Fichier manquant.");
    }

    const document = await documents.createDocument(
      currentUser(res).id,
      {
        titre: fields.titre,
        description: fields.description ?? null,
        type: fields.type,
        ueId: fields.ueId,
        enseignantId: fields.enseignantId ?? null,
        anneeAcademique: fields.anneeAcademique,
        langue: fields.langue ?? "fr",
        nbPages: fields.nbPages ?? null,
      },
      req.file.buffer,
    );
    res.status(201).json({ ok: true, data: document });
  },
);

documentsRouter.get("/:id", async (req, res) => {
  const body: ApiResponse<unknown> = {
    ok: true,
    data: await documents.getDocument(documentId(req), viewer(res)),
  };
  res.json(body);
});

documentsRouter.patch("/:id", requireAuth, async (req, res) => {
  const id = documentId(req);
  const patch = parseBody(updateSchema, req.body);
  res.json({
    ok: true,
    data: await documents.updateDocument(id, currentUser(res), patch),
  });
});

documentsRouter.delete("/:id", requireAuth, async (req, res) => {
  await documents.deleteDocument(documentId(req), currentUser(res));
  res.status(204).end();
});

documentsRouter.post(
  "/:id/download",
  requireAuth,
  perUser(HOUR, 200),
  async (req, res) => {
    const data = await documents.downloadDocument(
      documentId(req),
      currentUser(res),
      hashIp(req.ip, sessionConfig.secret),
    );
    res.json({ ok: true, data });
  },
);

documentsRouter.post("/:id/favorite", requireAuth, async (req, res) => {
  await documents.setFavorite(documentId(req), currentUser(res), true);
  res.status(204).end();
});

documentsRouter.delete("/:id/favorite", requireAuth, async (req, res) => {
  await documents.setFavorite(documentId(req), currentUser(res), false);
  res.status(204).end();
});

documentsRouter.put("/:id/reaction", requireAuth, async (req, res) => {
  const id = documentId(req);
  const { valeur } = parseBody(reactionSchema, req.body);
  res.json({
    ok: true,
    data: await documents.setReaction(id, currentUser(res), valeur),
  });
});

documentsRouter.post(
  "/:id/report",
  requireAuth,
  perUser(HOUR, 20),
  async (req, res) => {
    const id = documentId(req);
    const payload = parseBody(reportSchema, req.body);
    res.status(201).json({
      ok: true,
      data: await documents.reportDocument(id, currentUser(res), payload),
    });
  },
);
