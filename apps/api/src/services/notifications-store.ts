/**
 * Accès aux notifications d'un compte. Les notifications sont créées par les
 * transactions des actions de l'équipe (modération, administration).
 */
import type { Notification } from "shared";
import { getPrisma } from "../lib/prisma.js";
import { toNotification } from "../utils/notifications.js";

export async function listNotifications(
  userId: number,
  page: number,
  pageSize: number,
): Promise<{ items: Notification[]; total: number }> {
  const prisma = getPrisma();
  const where = { utilisateurId: userId };
  const [total, rows] = await Promise.all([
    prisma.notification.count({ where }),
    prisma.notification.findMany({
      where,
      orderBy: [{ dateCreation: "desc" }, { id: "desc" }],
      skip: (page - 1) * pageSize,
      take: pageSize,
    }),
  ]);

  return { total, items: rows.map(toNotification) };
}

export function countUnread(userId: number): Promise<number> {
  return getPrisma().notification.count({
    where: { utilisateurId: userId, lue: false },
  });
}

/** `false` si la notification n'existe pas ou appartient à un autre compte. */
export async function markRead(id: number, userId: number): Promise<boolean> {
  const { count } = await getPrisma().notification.updateMany({
    where: { id, utilisateurId: userId },
    data: { lue: true },
  });
  return count === 1;
}

export async function markAllRead(userId: number): Promise<void> {
  await getPrisma().notification.updateMany({
    where: { utilisateurId: userId, lue: false },
    data: { lue: true },
  });
}
