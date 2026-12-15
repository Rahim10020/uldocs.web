import { Router } from "express";
import { getObject } from "../services/storage.js";
import { avatarKeyFromFileName } from "../services/users-service.js";
import { HttpError } from "../utils/http-error.js";

const notFound = () =>
  new HttpError(404, "NOT_FOUND", "Ressource introuvable.");

/**
 * `GET /avatars/:fichier` : sert une photo de profil depuis le stockage privé.
 * Chaque envoi crée une nouvelle clé, d'où le cache long et `immutable`.
 */
export const avatarsRouter = Router();

avatarsRouter.get("/:fileName", async (req, res) => {
  const key = avatarKeyFromFileName(req.params.fileName);

  if (!key) {
    throw notFound();
  }

  const object = await getObject(key);

  if (!object) {
    throw notFound();
  }

  res.setHeader("Content-Type", "image/webp");
  res.setHeader("Cache-Control", "public, max-age=31536000, immutable");
  // L'image est affichée par le frontend, sur une autre origine.
  res.setHeader("Cross-Origin-Resource-Policy", "cross-origin");
  res.send(object.body);
});
