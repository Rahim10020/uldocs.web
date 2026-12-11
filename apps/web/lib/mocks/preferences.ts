import {
  LANGUES,
  type Langue,
  type UpdateUserPreferencesPayload,
  type UserPreferences,
} from "shared";
import { ApiError } from "../api/errors";
import { requireMockSession } from "./users";

const STORAGE_KEY = "uldocs-mock-user-preferences";

export const DEFAULT_USER_PREFERENCES: UserPreferences = {
  langue: "fr",
  notifications: {
    newDocuments: true,
    documentInteractions: true,
  },
};

type PreferenceStore = Record<string, unknown>;

/** Stockage mémoire, utilisé en environnement de test et comme repli. */
let memoryStore: PreferenceStore = {};

function isLangue(value: unknown): value is Langue {
  return typeof value === "string" && LANGUES.includes(value as Langue);
}

function normalizePreferences(value: unknown): UserPreferences {
  const source =
    typeof value === "object" && value !== null
      ? (value as Record<string, unknown>)
      : {};
  const notifications =
    typeof source.notifications === "object" && source.notifications !== null
      ? (source.notifications as Record<string, unknown>)
      : {};

  return {
    langue: isLangue(source.langue)
      ? source.langue
      : DEFAULT_USER_PREFERENCES.langue,
    notifications: {
      newDocuments:
        typeof notifications.newDocuments === "boolean"
          ? notifications.newDocuments
          : DEFAULT_USER_PREFERENCES.notifications.newDocuments,
      documentInteractions:
        typeof notifications.documentInteractions === "boolean"
          ? notifications.documentInteractions
          : DEFAULT_USER_PREFERENCES.notifications.documentInteractions,
    },
  };
}

function readStore(): PreferenceStore {
  if (typeof window === "undefined") {
    return memoryStore;
  }

  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);

    if (!stored) {
      return memoryStore;
    }

    const parsed = JSON.parse(stored) as unknown;

    if (typeof parsed !== "object" || parsed === null) {
      return memoryStore;
    }

    memoryStore = parsed as PreferenceStore;

    return memoryStore;
  } catch {
    return memoryStore;
  }
}

function writeStore(store: PreferenceStore): void {
  memoryStore = store;

  if (typeof window === "undefined") {
    return;
  }

  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
  } catch {
    // Stockage indisponible : les préférences restent en mémoire.
  }
}

function validatePayload(payload: UpdateUserPreferencesPayload): void {
  if (payload.langue !== undefined && !isLangue(payload.langue)) {
    throw new ApiError(
      "Cette langue n'est pas prise en charge",
      400,
      "VALIDATION_ERROR",
    );
  }

  if (payload.notifications) {
    for (const value of Object.values(payload.notifications)) {
      if (value !== undefined && typeof value !== "boolean") {
        throw new ApiError(
          "Les préférences de notification doivent être des booléens",
          400,
          "VALIDATION_ERROR",
        );
      }
    }
  }
}

/** Préférences du compte courant, avec les valeurs par défaut appliquées. */
export function getMockUserPreferences(): UserPreferences {
  const user = requireMockSession();
  const store = readStore();

  return normalizePreferences(store[String(user.id)]);
}

/** Fusionne un patch partiel dans les préférences du compte courant. */
export function updateMockUserPreferences(
  payload: UpdateUserPreferencesPayload,
): UserPreferences {
  const user = requireMockSession();

  validatePayload(payload);

  const current = getMockUserPreferences();
  const next: UserPreferences = {
    langue: payload.langue ?? current.langue,
    notifications: {
      ...current.notifications,
      ...payload.notifications,
    },
  };
  const store = { ...readStore(), [String(user.id)]: next };

  writeStore(store);

  return next;
}

/** Réinitialise le stockage des préférences (tests et démonstration). */
export function resetMockUserPreferences(): void {
  memoryStore = {};

  if (typeof window === "undefined") {
    return;
  }

  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Rien à nettoyer si le stockage est indisponible.
  }
}
