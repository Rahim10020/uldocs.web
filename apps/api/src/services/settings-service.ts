import {
  type AdminSettings,
  FORMATS_DOCUMENT,
  type FormatDocument,
} from "shared";
import { getPrisma } from "../lib/prisma.js";

/**
 * Configuration de la plateforme (`GET /settings`). Chaque champ de premier
 * niveau d'`AdminSettings` est une ligne `ADMIN_SETTING` (`cle` = nom du
 * champ, `valeur` = JSON). Un champ absent ou invalide prend sa valeur par
 * défaut : la plateforme fonctionne sans aucune ligne enregistrée.
 */
export const DEFAULT_SETTINGS: AdminSettings = {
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
};

/** Plafond absolu d'un fichier, quelle que soit la configuration. */
export const MAX_UPLOAD_SIZE_MB_CEILING = 100;

type Validator = (value: unknown) => boolean;

const isBoolean: Validator = (value) => typeof value === "boolean";
const isText: Validator = (value) =>
  typeof value === "string" && value.trim() !== "";

const VALIDATORS: { [K in keyof AdminSettings]: Validator } = {
  contactName: isText,
  contactEmail: isText,
  maxUploadSizeMb: (value) =>
    Number.isInteger(value) &&
    (value as number) > 0 &&
    (value as number) <= MAX_UPLOAD_SIZE_MB_CEILING,
  allowedFormats: (value) =>
    Array.isArray(value) &&
    value.length > 0 &&
    value.every((format) =>
      FORMATS_DOCUMENT.includes(format as FormatDocument),
    ),
  registrationsEnabled: isBoolean,
  maintenanceMode: isBoolean,
  manualDocumentValidation: isBoolean,
  adminNotifications: (value) =>
    typeof value === "object" &&
    value !== null &&
    Object.values(value).every(isBoolean),
};

/** Fusionne les lignes enregistrées avec les valeurs par défaut. */
export function mergeSettings(
  rows: { cle: string; valeur: unknown }[],
): AdminSettings {
  const settings: AdminSettings = structuredClone(DEFAULT_SETTINGS);

  for (const { cle, valeur } of rows) {
    if (!(cle in VALIDATORS)) {
      continue;
    }

    const key = cle as keyof AdminSettings;

    if (!VALIDATORS[key](valeur)) {
      continue;
    }

    if (key === "adminNotifications") {
      settings.adminNotifications = {
        ...settings.adminNotifications,
        ...(valeur as Partial<AdminSettings["adminNotifications"]>),
      };
    } else {
      (settings as Record<string, unknown>)[key] = valeur;
    }
  }

  return settings;
}

export async function getSettings(): Promise<AdminSettings> {
  const rows = await getPrisma().adminSetting.findMany({
    select: { cle: true, valeur: true },
  });
  return mergeSettings(rows);
}
