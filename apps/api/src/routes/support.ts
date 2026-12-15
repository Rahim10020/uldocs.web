import { type RequestHandler, Router } from "express";
import multer from "multer";
import { SUJETS_PROBLEME_SUPPORT } from "shared";
import { z } from "zod";
import { getAuth } from "../middleware/auth.js";
import { byIp, rateLimit } from "../middleware/rate-limit.js";
import * as support from "../services/support-service.js";
import { HttpError, validationError } from "../utils/http-error.js";
import { emailField, nomField, parseBody } from "../utils/validation.js";

const HOUR = 60 * 60 * 1000;
const PROOF_MAX_BYTES = 10 * 1024 * 1024;

function isHttpUrl(value: string): boolean {
  try {
    const url = new URL(value);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}

function trimmedText(label: string, min: number, max: number) {
  return z
    .string({ error: `${label} est requis.` })
    .trim()
    .min(min, `${label} doit contenir au moins ${min} caractères.`)
    .max(max, `${label} ne peut pas dépasser ${max} caractères.`);
}

/** Champ texte facultatif : vide ou absent devient `undefined`. */
const optionalText = z
  .string()
  .trim()
  .optional()
  .transform((value) => (value ? value : undefined));

const problemReportSchema = z
  .object({
    sujet: z.enum(SUJETS_PROBLEME_SUPPORT, { error: "Sujet invalide." }),
    details: trimmedText("Le détail", 20, 2000),
    email: optionalText.pipe(
      z
        .string()
        .max(254, "L'adresse email est invalide.")
        .email("L'adresse email est invalide.")
        .optional(),
    ),
    documentUrl: optionalText.pipe(
      z.string().max(500, "Le lien du document est trop long.").optional(),
    ),
  })
  .superRefine((value, ctx) => {
    if (value.sujet === "document" && !value.documentUrl) {
      ctx.addIssue({
        code: "custom",
        path: ["documentUrl"],
        message: "Le lien du document est requis.",
      });
    }
  });

const copyrightReportSchema = z.object({
  nomComplet: nomField,
  email: emailField,
  documentUrl: z
    .string({ error: "Le lien du document est requis." })
    .trim()
    .min(1, "Le lien du document est requis.")
    .max(500, "Le lien du document est trop long.")
    .refine(isHttpUrl, "Le lien doit commencer par http:// ou https://."),
  titreDocument: trimmedText("Le titre", 2, 200),
  message: trimmedText("Le message", 20, 2000),
  certification: z.literal("true", {
    error:
      "Tu dois certifier être l'auteur ou le représentant légal de cette œuvre.",
  }),
});

/** Reçoit la preuve facultative `preuve` en mémoire (10 Mo au plus). */
const receiveProof: RequestHandler = (req, res, next) => {
  multer({
    storage: multer.memoryStorage(),
    limits: {
      fileSize: PROOF_MAX_BYTES,
      files: 1,
      fields: 10,
      fieldSize: 10_000,
    },
  }).single("preuve")(req, res, (error: unknown) => {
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
              "La preuve ne peut pas dépasser 10 Mo.",
            )
          : validationError("Envoie un seul fichier, dans le champ preuve."),
      );
      return;
    }

    next(validationError("L'envoi du fichier a échoué."));
  });
};

export const supportRouter = Router();

supportRouter.post(
  "/problem-reports",
  rateLimit({ windowMs: HOUR, max: 10, key: byIp }),
  async (req, res) => {
    const input = parseBody(problemReportSchema, req.body ?? {});
    const user = getAuth(res)?.user;
    await support.submitProblemReport(
      input,
      user ? { id: user.id, nom: user.nom, email: user.email } : null,
    );
    res.status(204).end();
  },
);

supportRouter.post(
  "/copyright-reports",
  rateLimit({ windowMs: HOUR, max: 10, key: byIp }),
  receiveProof,
  async (req, res) => {
    const { certification: _certified, ...input } = parseBody(
      copyrightReportSchema,
      req.body ?? {},
    );
    const file = req.file;

    await support.submitCopyrightReport(
      input,
      file ? { buffer: file.buffer, originalName: file.originalname } : null,
    );
    res.status(204).end();
  },
);
