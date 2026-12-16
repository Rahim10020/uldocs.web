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

/** Envoi d'emails transactionnels (Brevo). Sans clé : lien affiché en dev. */
export const mail = {
  brevoApiKey: process.env.BREVO_API_KEY?.trim() ?? "",
  fromEmail: process.env.MAIL_FROM_EMAIL?.trim() ?? "",
  fromName: process.env.MAIL_FROM_NAME?.trim() || "UL Docs",
};

export const bcryptCost = readNumber("BCRYPT_COST", 12);

/** URL publique de l'API, utilisée pour les liens vers les fichiers servis. */
export const apiPublicUrl = (
  process.env.API_PUBLIC_URL?.trim() || `http://localhost:${port}`
).replace(/\/+$/, "");

function readText(name: string): string {
  return process.env[name]?.trim() ?? "";
}

/**
 * Stockage des fichiers : Cloudflare R2 si ses identifiants sont fournis,
 * sinon un dossier local (`STORAGE_DIR`), refusé en production.
 */
export const storage = {
  r2: {
    accountId: readText("R2_ACCOUNT_ID"),
    accessKeyId: readText("R2_ACCESS_KEY_ID"),
    secretAccessKey: readText("R2_SECRET_ACCESS_KEY"),
    bucket: readText("R2_BUCKET_NAME"),
    region: readText("R2_REGION") || "auto",
  },
  localDir: readText("STORAGE_DIR") || ".storage",
};

export const r2Configured = Boolean(
  storage.r2.accountId &&
  storage.r2.accessKeyId &&
  storage.r2.secretAccessKey &&
  storage.r2.bucket,
);

/**
 * Clé AES-256 (32 octets en base64) qui chiffre les secrets 2FA en base.
 * La changer rend les 2FA déjà activées inutilisables.
 */
export const twoFactorEncryptionKey = readText("TWO_FACTOR_ENCRYPTION_KEY");

if (isProduction && session.secret.length < 32) {
  throw new Error("SESSION_SECRET doit contenir au moins 32 caractères.");
}

if (isProduction && (!mail.brevoApiKey || !mail.fromEmail)) {
  throw new Error(
    "BREVO_API_KEY et MAIL_FROM_EMAIL sont requis en production (emails de réinitialisation).",
  );
}

if (isProduction && !r2Configured) {
  throw new Error(
    "R2_ACCOUNT_ID, R2_ACCESS_KEY_ID, R2_SECRET_ACCESS_KEY et R2_BUCKET_NAME sont requis en production.",
  );
}

if (
  isProduction &&
  Buffer.from(twoFactorEncryptionKey, "base64").length !== 32
) {
  throw new Error(
    "TWO_FACTOR_ENCRYPTION_KEY (32 octets en base64) est requis en production.",
  );
}

// Sans elle, l'API retomberait sur localhost:3000 et le CORS bloquerait le site.
if (isProduction && !process.env.WEB_ORIGIN?.trim()) {
  throw new Error("WEB_ORIGIN est requis en production.");
}

if (isProduction && !process.env.DATABASE_URL?.trim()) {
  throw new Error("DATABASE_URL est requis en production.");
}

if (isProduction && !process.env.API_PUBLIC_URL?.trim()) {
  throw new Error("API_PUBLIC_URL est requis en production.");
}
