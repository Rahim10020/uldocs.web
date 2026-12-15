import type { Notification, Paginated, TypeNotification } from "shared";

type StoredNotification = Notification & { utilisateurId: number };

const BASE_DATE = Date.UTC(2026, 11, 10, 9, 0, 0);
const HOUR_MS = 3_600_000;

function initialNotifications(): StoredNotification[] {
  return [
    {
      id: 1,
      utilisateurId: 1,
      type: "document_retire",
      titre: "Ton document « Fiche de révision — Microéconomie » a été retiré",
      message:
        "Le fichier reprend un cours publié par l'enseignant sans son accord.",
      lien: "/documents/3",
      lue: false,
      dateCreation: new Date(BASE_DATE + 30 * HOUR_MS).toISOString(),
    },
    {
      id: 2,
      utilisateurId: 1,
      type: "document_publie",
      titre: "Ton document « Annale de Droit Civil » est publié",
      message: null,
      lien: "/documents/1",
      lue: true,
      dateCreation: new Date(BASE_DATE).toISOString(),
    },
  ];
}

let notifications = initialNotifications();
let nextId = 100;

export function resetMockNotifications(): void {
  notifications = initialNotifications();
  nextId = 100;
}

/** Ajoute une notification, comme le ferait une action de l'équipe. */
export function pushMockNotification(input: {
  utilisateurId: number;
  type: TypeNotification;
  titre: string;
  message: string | null;
  lien: string | null;
}): void {
  notifications.unshift({
    ...input,
    id: nextId++,
    lue: false,
    dateCreation: new Date().toISOString(),
  });
}

function toPublic({ utilisateurId: _owner, ...rest }: StoredNotification) {
  void _owner;
  return rest;
}

export function listMockNotifications(
  userId: number,
  page = 1,
  pageSize = 20,
): Paginated<Notification> {
  const safePage = Math.max(1, page);
  const safeSize = Math.min(50, Math.max(1, pageSize));
  const own = notifications
    .filter((item) => item.utilisateurId === userId)
    .sort(
      (a, b) => b.dateCreation.localeCompare(a.dateCreation) || b.id - a.id,
    );
  const start = (safePage - 1) * safeSize;

  return {
    data: own.slice(start, start + safeSize).map(toPublic),
    total: own.length,
    page: safePage,
    pageSize: safeSize,
  };
}

export function countMockUnread(userId: number): number {
  return notifications.filter(
    (item) => item.utilisateurId === userId && !item.lue,
  ).length;
}

/** `false` si la notification n'appartient pas à ce compte. */
export function markMockNotificationRead(id: number, userId: number): boolean {
  const notification = notifications.find(
    (item) => item.id === id && item.utilisateurId === userId,
  );

  if (!notification) {
    return false;
  }

  notification.lue = true;
  return true;
}

export function markAllMockNotificationsRead(userId: number): void {
  for (const item of notifications) {
    if (item.utilisateurId === userId) {
      item.lue = true;
    }
  }
}
