import {
  type AdminSettings,
  type AdminSettingsUpdatePayload,
  FORMATS_DOCUMENT,
} from "shared";
import { ApiError } from "../api/errors";

const STORAGE_KEY = "uldocs-mock-admin-settings";

export const DEFAULT_ADMIN_SETTINGS: AdminSettings = {
  contactName: "Équipe UL Docs",
  contactEmail: "contact@uldocs.tg",
  maxUploadSizeMb: 20,
  allowedFormats: [...FORMATS_DOCUMENT],
  registrationsEnabled: true,
  maintenanceMode: false,
  manualDocumentValidation: true,
  adminNotifications: {
    newReports: true,
    newDocuments: true,
    userRegistrations: false,
  },
  twoFactorEnabled: false,
};

export function getMockAdminSettings(): AdminSettings {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    return stored
      ? { ...DEFAULT_ADMIN_SETTINGS, ...JSON.parse(stored) }
      : DEFAULT_ADMIN_SETTINGS;
  } catch {
    return DEFAULT_ADMIN_SETTINGS;
  }
}

export function updateMockAdminSettings(
  payload: AdminSettingsUpdatePayload,
): AdminSettings {
  const current = getMockAdminSettings();
  const next = {
    ...current,
    ...payload,
    adminNotifications: {
      ...current.adminNotifications,
      ...payload.adminNotifications,
    },
    twoFactorEnabled: current.twoFactorEnabled,
  };

  if (
    !Number.isInteger(next.maxUploadSizeMb) ||
    next.maxUploadSizeMb < 1 ||
    !next.allowedFormats.length ||
    next.allowedFormats.some((format) => !FORMATS_DOCUMENT.includes(format))
  ) {
    throw new ApiError("Configuration invalide", 400, "VALIDATION_ERROR");
  }

  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    throw new ApiError(
      "La configuration ne peut pas être enregistrée dans ce navigateur.",
      500,
      "INTERNAL_ERROR",
    );
  }

  return next;
}
