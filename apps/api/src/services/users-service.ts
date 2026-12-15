import type { UpdateUserPreferencesPayload, UserPreferences } from "shared";
import sharp from "sharp";
import { conflict, validationError } from "../utils/http-error.js";
import { hashPassword } from "../utils/password.js";
import { generateToken } from "../utils/tokens.js";
import type {
  PreferencePatch,
  PreferenceRow,
  ProfilePatch,
  UserRow,
} from "./auth-store.js";
import * as store from "./auth-store.js";
import { deleteObjectQuietly, putObject } from "./storage.js";

/**
 * Applique `PATCH /users/me`. La cohérence faculté → filière → niveau est
 * vérifiée sur le profil obtenu, valeurs déjà enregistrées comprises.
 */
export async function updateProfile(
  user: UserRow,
  patch: ProfilePatch,
): Promise<UserRow> {
  const chain = {
    faculteId: patch.faculteId === undefined ? user.faculteId : patch.faculteId,
    filiereId: patch.filiereId === undefined ? user.filiereId : patch.filiereId,
    niveauId: patch.niveauId === undefined ? user.niveauId : patch.niveauId,
  };

  if (!(await store.academicChainExists(chain))) {
    throw validationError(
      "La faculté, la filière et le niveau choisis ne correspondent pas.",
    );
  }

  return store.updateUserProfile(user.id, patch);
}

/* ---------- Préférences ---------- */

const DEFAULT_PREFERENCES: PreferenceRow = {
  langue: "fr",
  notificationsNouvellesDocuments: true,
  notificationsReponses: true,
};

function toUserPreferences(row: PreferenceRow): UserPreferences {
  return {
    langue: row.langue,
    notifications: {
      newDocuments: row.notificationsNouvellesDocuments,
      documentInteractions: row.notificationsReponses,
    },
  };
}

/** Sans ligne enregistrée : valeurs par défaut, sans écriture. */
export async function getPreferences(
  utilisateurId: number,
): Promise<UserPreferences> {
  const row = await store.findPreferences(utilisateurId);
  return toUserPreferences(row ?? DEFAULT_PREFERENCES);
}

export async function updatePreferences(
  utilisateurId: number,
  payload: UpdateUserPreferencesPayload,
): Promise<UserPreferences> {
  const patch: PreferencePatch = {};

  if (payload.langue !== undefined) {
    patch.langue = payload.langue;
  }

  if (payload.notifications?.newDocuments !== undefined) {
    patch.notificationsNouvellesDocuments = payload.notifications.newDocuments;
  }

  if (payload.notifications?.documentInteractions !== undefined) {
    patch.notificationsReponses = payload.notifications.documentInteractions;
  }

  if (Object.keys(patch).length === 0) {
    return getPreferences(utilisateurId);
  }

  return toUserPreferences(
    await store.upsertPreferences(utilisateurId, patch, new Date()),
  );
}

/* ---------- Photo de profil ---------- */

export const AVATAR_MAX_BYTES = 2 * 1024 * 1024;
const AVATAR_SIZE = 256;
/** Refuse les images dont le décodage exploserait en mémoire. */
const AVATAR_MAX_PIXELS = 40_000_000;

const JPEG_SIGNATURE = [0xff, 0xd8, 0xff];
const PNG_SIGNATURE = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];

function startsWith(buffer: Buffer, signature: number[]): boolean {
  return signature.every((byte, index) => buffer[index] === byte);
}

/** Le format est lu dans le contenu : le nom et le type déclarés sont ignorés. */
export function isJpegOrPng(buffer: Buffer): boolean {
  return (
    startsWith(buffer, JPEG_SIGNATURE) || startsWith(buffer, PNG_SIGNATURE)
  );
}

/** Recadre en carré, réencode en WebP et retire les métadonnées (EXIF, GPS). */
async function normalizeAvatar(buffer: Buffer): Promise<Buffer> {
  try {
    return await sharp(buffer, { limitInputPixels: AVATAR_MAX_PIXELS })
      .rotate()
      .resize(AVATAR_SIZE, AVATAR_SIZE, { fit: "cover" })
      .webp({ quality: 82 })
      .toBuffer();
  } catch {
    throw validationError("Cette image est illisible.");
  }
}

const AVATAR_KEY_PATTERN = /^avatars\/[A-Za-z0-9_-]{43}\.webp$/;

/** Clé de stockage d'un avatar à partir du nom servi par `GET /avatars/:f`. */
export function avatarKeyFromFileName(fileName: string): string | null {
  const key = `avatars/${fileName}`;
  return AVATAR_KEY_PATTERN.test(key) ? key : null;
}

export function isStoredAvatarKey(value: string | null): value is string {
  return value !== null && AVATAR_KEY_PATTERN.test(value);
}

export async function uploadAvatar(
  user: UserRow,
  file: Buffer,
): Promise<UserRow> {
  if (!isJpegOrPng(file)) {
    throw validationError("La photo doit être au format JPG ou PNG.");
  }

  const image = await normalizeAvatar(file);
  const key = `avatars/${generateToken()}.webp`;

  await putObject(key, image, "image/webp");

  let updated: UserRow;

  try {
    updated = await store.setAvatarKey(user.id, key);
  } catch (error) {
    await deleteObjectQuietly(key);
    throw error;
  }

  if (isStoredAvatarKey(user.avatarUrl)) {
    await deleteObjectQuietly(user.avatarUrl);
  }

  return updated;
}

/* ---------- Suppression du compte ---------- */

export const DELETED_ACCOUNT_NAME = "Compte supprimé";

export async function deleteAccount(user: UserRow): Promise<void> {
  const deleted = await store.deleteAccount({
    utilisateurId: user.id,
    isAdmin: user.role === "admin",
    email: `supprime-${user.id}@uldocs.invalid`,
    nom: DELETED_ACCOUNT_NAME,
    // Aucun mot de passe connu ne correspond plus au compte.
    motDePasseHash: await hashPassword(generateToken()),
    now: new Date(),
  });

  if (!deleted) {
    throw conflict(
      "Tu es le dernier administrateur actif : ton compte ne peut pas être supprimé.",
    );
  }

  if (isStoredAvatarKey(user.avatarUrl)) {
    await deleteObjectQuietly(user.avatarUrl);
  }
}
