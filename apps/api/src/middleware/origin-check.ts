import type { RequestHandler } from "express";
import { webOrigin } from "../config/env.js";
import { forbidden } from "../utils/http-error.js";

const SAFE_METHODS = new Set(["GET", "HEAD", "OPTIONS"]);

/**
 * Défense CSRF en complément de `SameSite=Lax` : une requête qui modifie
 * l'état et annonce une autre origine que le frontend est refusée. Les
 * clients sans en-tête `Origin` (outils, appels serveur) ne sont pas concernés.
 */
export const originCheck: RequestHandler = (req, _res, next) => {
  const origin = req.headers.origin;

  if (SAFE_METHODS.has(req.method) || !origin || origin === webOrigin) {
    next();
    return;
  }

  throw forbidden("Origine non autorisée.");
};
