import type { CookieOptions, Request, RequestHandler, Response } from "express";
import type { Role } from "shared";
import { session as sessionConfig } from "../config/env.js";
import {
  type CurrentSession,
  getCurrentSession,
} from "../services/auth-service.js";
import { readCookie } from "../utils/cookies.js";
import { forbidden, unauthorized } from "../utils/http-error.js";

type AuthLocals = { auth?: CurrentSession };

function cookieOptions(): CookieOptions {
  return {
    httpOnly: true,
    secure: sessionConfig.cookieSecure,
    sameSite: "lax",
    path: "/",
  };
}

export function readSessionToken(req: Request): string | null {
  return readCookie(req.headers.cookie, sessionConfig.cookieName);
}

export function setSessionCookie(res: Response, token: string): void {
  res.cookie(sessionConfig.cookieName, token, {
    ...cookieOptions(),
    maxAge: sessionConfig.maxAgeSeconds * 1000,
  });
}

export function clearSessionCookie(res: Response): void {
  res.clearCookie(sessionConfig.cookieName, cookieOptions());
}

/** Cookie de la vérification du second facteur, entre mot de passe et session. */
export const TWO_FACTOR_COOKIE = "uldDocs_2fa";

export function readTwoFactorToken(req: Request): string | null {
  return readCookie(req.headers.cookie, TWO_FACTOR_COOKIE);
}

export function setTwoFactorCookie(
  res: Response,
  token: string,
  maxAgeMs: number,
): void {
  res.cookie(TWO_FACTOR_COOKIE, token, {
    ...cookieOptions(),
    maxAge: maxAgeMs,
  });
}

export function clearTwoFactorCookie(res: Response): void {
  res.clearCookie(TWO_FACTOR_COOKIE, cookieOptions());
}

/** Session de la requête, chargée par `loadSession`. */
export function getAuth(res: Response): CurrentSession | null {
  return (res.locals as AuthLocals).auth ?? null;
}

/** Session obligatoire dans un handler protégé par `requireAuth`. */
export function requireAuthContext(res: Response): CurrentSession {
  const auth = getAuth(res);

  if (!auth) {
    throw unauthorized();
  }

  return auth;
}

/**
 * Charge la session du cookie. Un cookie invalide (inconnu, expiré, compte
 * inactif) est effacé ; la requête continue sans session.
 */
export const loadSession: RequestHandler = async (req, res, next) => {
  const token = readSessionToken(req);

  // La sonde de santé n'a pas besoin de session : pas de requête SQL.
  if (!token || req.path === "/health") {
    next();
    return;
  }

  const auth = await getCurrentSession(token);

  if (auth) {
    (res.locals as AuthLocals).auth = auth;
  } else {
    clearSessionCookie(res);
  }

  next();
};

export const requireAuth: RequestHandler = (_req, res, next) => {
  if (!getAuth(res)) {
    throw unauthorized();
  }

  next();
};

/** Exige une session dont le rôle fait partie de `roles` (`403` sinon). */
export function requireRole(...roles: Role[]): RequestHandler {
  return (_req, res, next) => {
    const auth = getAuth(res);

    if (!auth) {
      throw unauthorized();
    }

    if (!roles.includes(auth.user.role)) {
      throw forbidden("Rôle insuffisant.");
    }

    next();
  };
}
