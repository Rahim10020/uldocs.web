import { type Request, Router } from "express";
import type { ApiResponse, Utilisateur } from "shared";
import {
  clearSessionCookie,
  readSessionToken,
  requireAuth,
  requireAuthContext,
  setSessionCookie,
} from "../middleware/auth.js";
import { byIp, byIpAndEmail, rateLimit } from "../middleware/rate-limit.js";
import * as authService from "../services/auth-service.js";
import { toUtilisateur } from "../utils/utilisateur.js";
import {
  readBody,
  readEmail,
  readNewPassword,
  readNom,
  readOptionalId,
  readRequiredString,
} from "../utils/validation.js";

const MINUTE = 60 * 1000;
const HOUR = 60 * MINUTE;

function meta(req: Request): authService.RequestMeta {
  return { ip: req.ip, userAgent: req.get("user-agent") };
}

function userResponse(user: authService.AuthResult["user"]) {
  const body: ApiResponse<Utilisateur> = {
    ok: true,
    data: toUtilisateur(user),
  };
  return body;
}

export const authRouter = Router();

authRouter.post(
  "/register",
  rateLimit({ windowMs: HOUR, max: 30, key: byIp }),
  async (req, res) => {
    const body = readBody(req.body);
    const input: authService.RegisterInput = {
      nom: readNom(body.nom),
      email: readEmail(body.email),
      motDePasse: readNewPassword(body.motDePasse),
      faculteId: readOptionalId(body.faculteId, "Faculté"),
      filiereId: readOptionalId(body.filiereId, "Filière"),
      niveauId: readOptionalId(body.niveauId, "Niveau"),
    };

    const { user, token } = await authService.register(
      input,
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
    const body = readBody(req.body);
    const { user, token } = await authService.login(
      {
        email: readEmail(body.email),
        motDePasse: readRequiredString(
          body.motDePasse,
          "Le mot de passe est requis.",
        ),
      },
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
  const body = readBody(req.body);
  const token = await authService.changePassword(
    requireAuthContext(res),
    {
      currentPassword: readRequiredString(
        body.currentPassword,
        "Le mot de passe actuel est requis.",
      ),
      newPassword: readNewPassword(body.newPassword),
    },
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
    const body = readBody(req.body);
    await authService.forgotPassword(readEmail(body.email));
    res.status(204).end();
  },
);

authRouter.post(
  "/reset-password",
  rateLimit({ windowMs: 15 * MINUTE, max: 20, key: byIp }),
  async (req, res) => {
    const body = readBody(req.body);
    await authService.resetPassword({
      token: readRequiredString(
        body.token,
        "Ce lien de réinitialisation est invalide ou a expiré.",
      ),
      motDePasse: readNewPassword(body.motDePasse),
    });
    res.status(204).end();
  },
);
