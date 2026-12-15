/**
 * Lignes `ADMIN_SETTING` (une par champ de premier niveau d'`AdminSettings`).
 * Les tests remplacent ce module par un stockage en mémoire.
 */
import type { Prisma } from "../generated/prisma/client.js";
import { getPrisma } from "../lib/prisma.js";

export type SettingRow = { cle: string; valeur: unknown };

export function readSettingRows(): Promise<SettingRow[]> {
  return getPrisma().adminSetting.findMany({
    select: { cle: true, valeur: true },
  });
}

/** Enregistre les champs fournis en une transaction. */
export async function saveSettingRows(
  rows: SettingRow[],
  actorId: number,
  now: Date,
): Promise<void> {
  await getPrisma().$transaction(
    rows.map(({ cle, valeur }) =>
      getPrisma().adminSetting.upsert({
        where: { cle },
        create: {
          cle,
          valeur: valeur as Prisma.InputJsonValue,
          misAJourParId: actorId,
          dateMiseAJour: now,
        },
        update: {
          valeur: valeur as Prisma.InputJsonValue,
          misAJourParId: actorId,
          dateMiseAJour: now,
        },
      }),
    ),
  );
}
