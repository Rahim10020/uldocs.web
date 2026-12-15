import type { SettingRow } from "../../services/settings-store.js";

/** Lignes `ADMIN_SETTING` en mémoire pour les tests. */
const rows = new Map<string, unknown>();

export function resetFakeSettings(initial: Record<string, unknown> = {}): void {
  rows.clear();

  for (const [cle, valeur] of Object.entries(initial)) {
    rows.set(cle, valeur);
  }
}

export async function readSettingRows(): Promise<SettingRow[]> {
  return [...rows].map(([cle, valeur]) => ({ cle, valeur }));
}

export async function saveSettingRows(newRows: SettingRow[]): Promise<void> {
  for (const { cle, valeur } of newRows) {
    rows.set(cle, valeur);
  }
}
