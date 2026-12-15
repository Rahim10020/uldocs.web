import type { RequestHandler } from "express";
import { getSettings } from "../services/settings-service.js";
import { HttpError } from "../utils/http-error.js";
import { getAuth } from "./auth.js";

/**
 * Chemins toujours servis : santé, configuration publique (le site affiche
 * l'écran de maintenance grâce à elle) et authentification (un administrateur
 * doit pouvoir se connecter pour lever la maintenance).
 */
const ALWAYS_OPEN = [/^\/health$/, /^\/settings$/, /^\/auth(\/|$)/];

/** Mode maintenance : `503 MAINTENANCE` pour tout compte non administrateur. */
export const maintenanceGuard: RequestHandler = async (req, res, next) => {
  if (
    ALWAYS_OPEN.some((pattern) => pattern.test(req.path)) ||
    getAuth(res)?.user.role === "admin"
  ) {
    next();
    return;
  }

  if ((await getSettings()).maintenanceMode) {
    throw new HttpError(
      503,
      "MAINTENANCE",
      "La plateforme est en maintenance. Réessaie plus tard.",
    );
  }

  next();
};
