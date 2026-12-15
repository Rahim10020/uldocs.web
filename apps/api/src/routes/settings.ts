import { Router } from "express";
import type { AdminSettings, ApiResponse } from "shared";
import { getSettings } from "../services/settings-service.js";

export const settingsRouter = Router();

/** Configuration publique de la plateforme (limites d'upload, formats…). */
settingsRouter.get("/", async (_req, res) => {
  const body: ApiResponse<AdminSettings> = {
    ok: true,
    data: await getSettings(),
  };
  res.json(body);
});
