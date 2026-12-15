import { Router } from "express";
import type { ApiResponse, FaculteTree } from "shared";
import { getAcademicTree } from "../services/academic-service.js";

export const academicRouter = Router();

/** Arbre complet, public : cascade d'upload et filtres de recherche. */
academicRouter.get("/tree", async (_req, res) => {
  const body: ApiResponse<FaculteTree[]> = {
    ok: true,
    data: await getAcademicTree(),
  };
  res.setHeader("Cache-Control", "public, max-age=300");
  res.json(body);
});
