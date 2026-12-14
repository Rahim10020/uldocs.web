import { type Request, Router } from "express";
import type { ApiResponse, Utilisateur } from "shared";
import { z } from "zod";
import {
  clearSessionCookie,
  readSessionToken,
  requireAuth,
  requireAuthContext,
  setSessionCookie,
} from "../middleware/auth.js";
import { byIp, byIpAndEmail, rateLimit } from "../middleware/rate-limit.js";
import * as authService from "../services/auth-service.js";
import type { UserRow } from "../services/auth-store.js";
import { toUtilisateur } from "../utils/utilisateur.js";
import {
  emailField,
  newPasswordField,
  nomField,
  optionalId,
  parseBody,
  requiredString,
} from "../utils/validation.js";

const MINUTE = 60 * 1000;
const HOUR = 60 * MINUTE;
const INVALID_RESET_LINK =
  "Ce lien de réinitialisation est invalide ou a expiré.";

const registerSchema = z.object({
  nom: nomField,
  email: emailField,
  motDePasse: newPasswordField,
  faculteId: optionalId("Faculté"),
  filiereId: optionalId("Filière"),
  niveauId: optionalId("Niveau"),
});

const loginSchema = z.object({
  email: emailField,
  motDePasse: requiredString("Le mot de passe est requis."),
});

const changePasswordSchema = z.object({
  currentPassword: requiredString("Le mot de passe actuel est requis."),
  newPassword: newPasswordField,
});

const forgotPasswordSchema = z.object({ email: emailField });

const resetPasswordSchema = z.object({
  token: requiredString(INVALID_RESET_LINK),
  motDePasse: newPasswordField,
});

function meta(req: Request): authService.RequestMeta {
  return { ip: req.ip, userAgent: req.get("user-agent") };
}

function userResponse(user: UserRow): ApiResponse<Utilisateur> {
  return { ok: true, data: toUtilisateur(user) };
}

export const authRouter = Router();

authRouter.post(
  "/register",
  rateLimit({ windowMs: HOUR, max: 30, key: byIp }),
  async (req, res) => {
    const { user, token } = await authService.register(
      parseBody(registerSchema, req.body),
      meta(req),
      readSessionToken(req),
    );

    setSessionCookie(res, token);
    res.status(201).json(userResponse(user));
  },
);

authRouter.post(
  "/login",
  rateLimit({ windowMs: 15 * MINUTE, max: 10, key: byIpAndEmail }),
  rateLimit({ windowMs: 15 * MINUTE, max: 100, key: byIp }),
  async (req, res) => {
    const { user, token } = await authService.login(
      parseBody(loginSchema, req.body),
      meta(req),
      readSessionToken(req),
    );

    setSessionCookie(res, token);
    res.json(userResponse(user));
  },
);

authRouter.post("/logout", async (req, res) => {
  await authService.logout(readSessionToken(req));
  clearSessionCookie(res);
  res.status(204).end();
});

authRouter.post("/change-password", requireAuth, async (req, res) => {
  const token = await authService.changePassword(
    requireAuthContext(res),
    parseBody(changePasswordSchema, req.body),
    meta(req),
  );

  setSessionCookie(res, token);
  res.status(204).end();
});

authRouter.post(
  "/forgot-password",
  rateLimit({ windowMs: HOUR, max: 5, key: byIpAndEmail }),
  rateLimit({ windowMs: HOUR, max: 30, key: byIp }),
  async (req, res) => {
    const { email } = parseBody(forgotPasswordSchema, req.body);
    await authService.forgotPassword(email);
    res.status(204).end();
  },
);

authRouter.post(
  "/reset-password",
  rateLimit({ windowMs: 15 * MINUTE, max: 20, key: byIp }),
  async (req, res) => {
    await authService.resetPassword(parseBody(resetPasswordSchema, req.body));
    res.status(204).end();
  },
);
