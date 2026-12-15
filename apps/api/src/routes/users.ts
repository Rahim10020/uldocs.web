import type { RequestHandler } from "express";
import { Router } from "express";
import multer from "multer";
import {
  type ApiResponse,
  type AvatarUploadResponse,
  LANGUES,
  type PublicUserProfile,
  type UserPreferences,
  type Utilisateur,
} from "shared";
import { z } from "zod";
import {
  clearSessionCookie,
  getAuth,
  requireAuth,
  requireAuthContext,
} from "../middleware/auth.js";
import { rateLimit } from "../middleware/rate-limit.js";
import {
  getPublicProfile,
  listMyDocuments,
  listPublicDocuments,
} from "../services/documents-service.js";
import {
  AVATAR_MAX_BYTES,
  deleteAccount,
  getPreferences,
  updatePreferences,
  updateProfile,
  uploadAvatar,
} from "../services/users-service.js";
import { HttpError, validationError } from "../utils/http-error.js";
import { avatarPublicUrl, toUtilisateur } from "../utils/utilisateur.js";
import { nomField, parseBody, patchableId } from "../utils/validation.js";
import { parsePage } from "./documents.js";

/** `email` n'est pas modifiable ici : la clé est ignorée. */
const updateProfileSchema = z.object({
  nom: nomField.optional(),
  faculteId: patchableId("Faculté"),
  filiereId: patchableId("Filière"),
  niveauId: patchableId("Niveau"),
});

const notificationField = z
  .boolean({ error: "Chaque notification doit valoir true ou false." })
  .optional();

const updatePreferencesSchema = z.object({
  langue: z
    .enum(LANGUES, { error: "Cette langue n'est pas disponible." })
    .optional(),
  notifications: z
    .object(
      {
        newDocuments: notificationField,
        documentInteractions: notificationField,
      },
      { error: "Les notifications doivent être un objet." },
    )
    .optional(),
});

/** Fichier unique `avatar`, gardé en mémoire (2 Mo max) pour être réencodé. */
const avatarParser = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: AVATAR_MAX_BYTES, files: 1, fields: 5, parts: 6 },
}).single("avatar");

const receiveAvatar: RequestHandler = (req, res, next) => {
  avatarParser(req, res, (error: unknown) => {
    if (!error) {
      next();
      return;
    }

    if (error instanceof multer.MulterError) {
      next(
        validationError(
          error.code === "LIMIT_FILE_SIZE"
            ? "La photo ne doit pas dépasser 2 Mo."
            : "Envoie une seule photo, dans le champ avatar.",
        ),
      );
      return;
    }

    // Corps multipart mal formé ou interrompu.
    next(validationError("L'envoi de la photo a échoué."));
  });
};

const avatarRateLimit = rateLimit({
  windowMs: 60 * 60 * 1000,
  max: 20,
  key: (_req, res) => {
    const auth = getAuth(res);
    return auth ? `user:${auth.user.id}` : null;
  },
});

export const usersRouter = Router();

/** Lecture de la session courante. */
usersRouter.get("/me", requireAuth, (_req, res) => {
  const body: ApiResponse<Utilisateur> = {
    ok: true,
    data: toUtilisateur(requireAuthContext(res).user),
  };
  res.json(body);
});

usersRouter.patch("/me", requireAuth, async (req, res) => {
  const user = await updateProfile(
    requireAuthContext(res).user,
    parseBody(updateProfileSchema, req.body),
  );
  const body: ApiResponse<Utilisateur> = {
    ok: true,
    data: toUtilisateur(user),
  };
  res.json(body);
});

usersRouter.delete("/me", requireAuth, async (_req, res) => {
  await deleteAccount(requireAuthContext(res).user);
  clearSessionCookie(res);
  res.status(204).end();
});

usersRouter.post(
  "/me/avatar",
  requireAuth,
  avatarRateLimit,
  receiveAvatar,
  async (req, res) => {
    if (!req.file) {
      throw validationError("Choisis une photo à envoyer.");
    }

    const user = await uploadAvatar(
      requireAuthContext(res).user,
      req.file.buffer,
    );
    const body: ApiResponse<AvatarUploadResponse> = {
      ok: true,
      data: { avatarUrl: avatarPublicUrl(user.avatarUrl) as string },
    };
    res.json(body);
  },
);

usersRouter.get("/me/preferences", requireAuth, async (_req, res) => {
  const body: ApiResponse<UserPreferences> = {
    ok: true,
    data: await getPreferences(requireAuthContext(res).user.id),
  };
  res.json(body);
});

usersRouter.patch("/me/preferences", requireAuth, async (req, res) => {
  const body: ApiResponse<UserPreferences> = {
    ok: true,
    data: await updatePreferences(
      requireAuthContext(res).user.id,
      parseBody(updatePreferencesSchema, req.body),
    ),
  };
  res.json(body);
});

/** Alias de `GET /documents/mine`. */
usersRouter.get("/me/documents", requireAuth, async (req, res) => {
  const result = await listMyDocuments(
    requireAuthContext(res).user.id,
    parsePage(req.query),
  );
  res.json({ ok: true, ...result });
});

function userId(raw: unknown): number {
  const value = String(raw);

  if (!/^\d{1,9}$/.test(value) || Number(value) === 0) {
    throw new HttpError(404, "NOT_FOUND", "Utilisateur introuvable.");
  }

  return Number(value);
}

/** Profil public : aucune donnée privée, aucune session requise. */
usersRouter.get("/:id", async (req, res) => {
  const body: ApiResponse<PublicUserProfile> = {
    ok: true,
    data: await getPublicProfile(userId(req.params.id)),
  };
  res.json(body);
});

usersRouter.get("/:id/documents", async (req, res) => {
  const auth = getAuth(res);
  const result = await listPublicDocuments(
    userId(req.params.id),
    parsePage(req.query),
    auth ? { id: auth.user.id, role: auth.user.role } : null,
  );
  res.json({ ok: true, ...result });
});
