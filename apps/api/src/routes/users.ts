import { Router } from "express";
import type { ApiResponse, Utilisateur } from "shared";
import { z } from "zod";
import { requireAuth, requireAuthContext } from "../middleware/auth.js";
import { updateProfile } from "../services/users-service.js";
import { toUtilisateur } from "../utils/utilisateur.js";
import { nomField, parseBody, patchableId } from "../utils/validation.js";

/** `email` n'est pas modifiable ici : la clé est ignorée. */
const updateProfileSchema = z.object({
  nom: nomField.optional(),
  faculteId: patchableId("Faculté"),
  filiereId: patchableId("Filière"),
  niveauId: patchableId("Niveau"),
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
