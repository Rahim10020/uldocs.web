import { type Request, Router } from "express";
import type {
  ApiResponse,
  TwoFactorChallengeRequired,
  Utilisateur,
} from "shared";
import { z } from "zod";
import {
  clearSessionCookie,
  clearTwoFactorCookie,
  readSessionToken,
  readTwoFactorToken,
  requireAuth,
  requireAuthContext,
  requireRole,
  setSessionCookie,
  setTwoFactorCookie,
} from "../middleware/auth.js";
import { byIp, byIpAndEmail, rateLimit } from "../middleware/rate-limit.js";
import * as authService from "../services/auth-service.js";
import type { UserRow } from "../services/auth-store.js";
import * as twoFactor from "../services/two-factor-service.js";
import { HttpError } from "../utils/http-error.js";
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

const secondFactorCode = z
  .string({ error: "Saisis le code de ton application ou un code de secours." })
  .trim()
  .min(1, "Saisis le code de ton application ou un code de secours.")
  .max(32, "Code invalide ou expiré.");

const twoFactorVerifySchema = z.object({
  setupId: requiredString("Cette configuration a expiré."),
  code: z
    .string({ error: "Saisis le code à six chiffres de ton application." })
    .trim()
    .regex(/^\d{6}$/, "Saisis le code à six chiffres de ton application."),
});

const twoFactorChallengeSchema = z.object({ code: secondFactorCode });

const twoFactorDisableSchema = z.object({
  motDePasse: requiredString("Le mot de passe est requis."),
  code: secondFactorCode,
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
    const result = await authService.login(
      parseBody(loginSchema, req.body),
      meta(req),
      readSessionToken(req),
    );

    if (result.kind === "two_factor") {
      setTwoFactorCookie(
        res,
        result.challengeToken,
        authService.TWO_FACTOR_CHALLENGE_TTL_MS,
      );
      const body: ApiResponse<TwoFactorChallengeRequired> = {
        ok: true,
        data: { twoFactorRequired: true },
      };
      res.json(body);
      return;
    }

    clearTwoFactorCookie(res);
    setSessionCookie(res, result.token);
    res.json(userResponse(result.user));
  },
);

/* ---------- Double authentification (administrateurs) ---------- */

authRouter.post(
  "/2fa/challenge",
  rateLimit({ windowMs: 15 * MINUTE, max: 30, key: byIp }),
  async (req, res) => {
    const { code } = parseBody(twoFactorChallengeSchema, req.body);

    try {
      const { user, token } = await authService.completeTwoFactorLogin(
        readTwoFactorToken(req),
        code,
        meta(req),
        readSessionToken(req),
      );

      clearTwoFactorCookie(res);
      setSessionCookie(res, token);
      res.json(userResponse(user));
    } catch (error) {
      if (error instanceof HttpError && error.status !== 400) {
        clearTwoFactorCookie(res);
      }

      throw error;
    }
  },
);

const adminOnly = requireRole("admin");

authRouter.get("/2fa/status", adminOnly, async (_req, res) => {
  const { user } = requireAuthContext(res);
  res.json({ ok: true, data: await twoFactor.getStatus(user.id) });
});

authRouter.post("/2fa/setup", adminOnly, async (_req, res) => {
  const { user } = requireAuthContext(res);
  res.json({ ok: true, data: await twoFactor.startSetup(user) });
});

authRouter.delete("/2fa/setup", adminOnly, async (_req, res) => {
  const { user } = requireAuthContext(res);
  await twoFactor.cancelSetup(user.id);
  res.status(204).end();
});

authRouter.post("/2fa/verify", adminOnly, async (req, res) => {
  const { user } = requireAuthContext(res);
  const input = parseBody(twoFactorVerifySchema, req.body);
  res.json({ ok: true, data: await twoFactor.verifySetup(user, input) });
});

authRouter.post(
  "/2fa/disable",
  rateLimit({ windowMs: 15 * MINUTE, max: 10, key: byIp }),
  adminOnly,
  async (req, res) => {
    const { user } = requireAuthContext(res);
    await twoFactor.disable(user, parseBody(twoFactorDisableSchema, req.body));
    res.status(204).end();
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
