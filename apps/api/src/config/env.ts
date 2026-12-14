function readNumber(name: string, fallback: number): number {
  const raw = process.env[name];

  if (raw === undefined || raw.trim() === "") {
    return fallback;
  }

  const value = Number(raw);

  if (!Number.isFinite(value)) {
    throw new Error(`${name} doit être un nombre.`);
  }

  return value;
}

function readBoolean(name: string, fallback: boolean): boolean {
  const raw = process.env[name]?.trim().toLowerCase();

  if (raw === undefined || raw === "") {
    return fallback;
  }

  return raw === "true" || raw === "1";
}

export const port = readNumber("PORT", 4000);
export const nodeEnv = process.env.NODE_ENV ?? "development";
export const isProduction = nodeEnv === "production";

/** Origine du frontend autorisée (CORS, contrôle d'origine, liens d'email). */
export const webOrigin = (
  process.env.WEB_ORIGIN ?? "http://localhost:3000"
).replace(/\/+$/, "");

/**
 * Nombre de proxys de confiance devant l'API (`trust proxy` d'Express),
 * nécessaire pour lire la vraie adresse IP derrière un hébergeur.
 */
export const trustProxy = readNumber("TRUST_PROXY", 0);

export const session = {
  cookieName: process.env.SESSION_COOKIE_NAME?.trim() || "uldDocs_session",
  maxAgeSeconds: readNumber("SESSION_MAX_AGE_SECONDS", 7 * 24 * 60 * 60),
  cookieSecure: readBoolean("SESSION_COOKIE_SECURE", isProduction),
  /** Clé HMAC des empreintes d'adresse IP. */
  secret: process.env.SESSION_SECRET ?? "",
};

export const bcryptCost = readNumber("BCRYPT_COST", 12);

if (isProduction && session.secret.length < 32) {
  throw new Error("SESSION_SECRET doit contenir au moins 32 caractères.");
}
