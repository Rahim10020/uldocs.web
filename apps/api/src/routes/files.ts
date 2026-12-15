import { pipeline } from "node:stream/promises";
import type { Request, Response } from "express";
import { Router } from "express";
import { session } from "../config/env.js";
import { findFileAccess } from "../services/documents-store.js";
import { streamObject } from "../services/storage.js";
import { PROOF_PATH_PREFIX } from "../services/support-service.js";
import {
  CONTENT_TYPES,
  contentDisposition,
  type DetectedFile,
} from "../utils/document-file.js";
import { HttpError } from "../utils/http-error.js";
import { verifySignedPath } from "../utils/signed-url.js";

const FILE_NAME = /^[A-Za-z0-9_-]{43}\.(pdf|docx|pptx|jpg|png)$/;

const notFound = () => new HttpError(404, "NOT_FOUND", "Fichier introuvable.");

/**
 * Sert le fichier d'un document depuis le stockage privé. Le fichier n'est
 * servi que si le document existe, n'est pas supprimé et n'est pas retiré.
 * Les autres statuts restent accessibles par leur URL, impossible à deviner
 * (256 bits), qui n'est communiquée qu'aux personnes autorisées.
 */
async function sendDocumentFile(
  req: Request,
  res: Response,
  disposition: "inline" | "attachment",
): Promise<void> {
  const fileName = String(req.params.fileName);
  const match = FILE_NAME.exec(fileName);

  if (!match) {
    throw notFound();
  }

  const key = `documents/${fileName}`;
  const access = await findFileAccess(key);

  if (!access || access.statut === "retire") {
    throw notFound();
  }

  const object = await streamObject(key);

  if (!object) {
    throw notFound();
  }

  const extension = match[1] as DetectedFile["extension"];
  // Word et PowerPoint ne s'affichent pas dans un navigateur.
  const effective =
    extension === "docx" || extension === "pptx" ? "attachment" : disposition;

  res.setHeader("Content-Type", CONTENT_TYPES[extension]);
  res.setHeader(
    "Content-Disposition",
    contentDisposition(effective, access.titre, extension),
  );
  res.setHeader("Cache-Control", "private, max-age=300");
  // Aperçu affiché par le frontend (pdf.js, <img>), sur une autre origine.
  res.setHeader("Cross-Origin-Resource-Policy", "cross-origin");

  if (object.size !== null) {
    res.setHeader("Content-Length", object.size);
  }

  try {
    await pipeline(object.stream, res);
  } catch (error) {
    // Connexion interrompue par le client : rien à renvoyer.
    if (
      (error as NodeJS.ErrnoException).code !== "ERR_STREAM_PREMATURE_CLOSE"
    ) {
      console.error(`Lecture du fichier ${key} interrompue`, error);
    }
  }
}

export const filesRouter = Router();

filesRouter.get("/documents/:fileName", (req, res) =>
  sendDocumentFile(req, res, "inline"),
);

filesRouter.get("/download/documents/:fileName", (req, res) =>
  sendDocumentFile(req, res, "attachment"),
);

const PROOF_NAME = /^[A-Za-z0-9_-]{43}\.(pdf|jpg|png)$/;

/**
 * Preuve d'une demande de retrait : servie uniquement avec une URL signée
 * encore valide, générée pour un administrateur (`preuveUrl`).
 */
filesRouter.get("/preuves/:fileName", async (req, res) => {
  const fileName = String(req.params.fileName);
  const match = PROOF_NAME.exec(fileName);
  const path = `${PROOF_PATH_PREFIX}${fileName}`;

  if (
    !match ||
    !verifySignedPath(
      path,
      req.query.expires,
      req.query.signature,
      session.secret,
    )
  ) {
    throw notFound();
  }

  const key = `preuves/${fileName}`;
  const object = await streamObject(key);

  if (!object) {
    throw notFound();
  }

  const extension = match[1] as DetectedFile["extension"];

  res.setHeader("Content-Type", CONTENT_TYPES[extension]);
  res.setHeader(
    "Content-Disposition",
    contentDisposition("inline", "preuve", extension),
  );
  res.setHeader("Cache-Control", "private, no-store");
  res.setHeader("Cross-Origin-Resource-Policy", "cross-origin");

  if (object.size !== null) {
    res.setHeader("Content-Length", object.size);
  }

  try {
    await pipeline(object.stream, res);
  } catch (error) {
    if (
      (error as NodeJS.ErrnoException).code !== "ERR_STREAM_PREMATURE_CLOSE"
    ) {
      console.error(`Lecture du fichier ${key} interrompue`, error);
    }
  }
});
