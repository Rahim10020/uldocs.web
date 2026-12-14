import { Router } from "express";
import type { ApiResponse, Utilisateur } from "shared";
import { requireAuth, requireAuthContext } from "../middleware/auth.js";
import { toUtilisateur } from "../utils/utilisateur.js";

export const usersRouter = Router();

/** Lecture de la session courante. */
usersRouter.get("/me", requireAuth, (_req, res) => {
  const body: ApiResponse<Utilisateur> = {
    ok: true,
    data: toUtilisateur(requireAuthContext(res).user),
  };
  res.json(body);
});
