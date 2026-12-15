// @vitest-environment jsdom
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { NotificationsContent } from "@/app/(main)/notifications/components/notifications-content";
import {
  useMarkAllNotificationsRead,
  useMarkNotificationRead,
  useNotifications,
  useUnreadNotificationsCount,
} from "@/hooks/use-notifications";
import { useSession } from "@/hooks/use-session";

vi.mock("@/hooks/use-session", () => ({ useSession: vi.fn() }));
vi.mock("@/hooks/use-notifications", () => ({
  useNotifications: vi.fn(),
  useUnreadNotificationsCount: vi.fn(),
  useMarkNotificationRead: vi.fn(),
  useMarkAllNotificationsRead: vi.fn(),
}));

const markRead = vi.fn();
const markAll = vi.fn();

const retired = {
  id: 3,
  type: "document_retire" as const,
  titre: "Ton document « Annale L1 » a été retiré",
  message: "Contenu hors sujet pour cette UE.",
  lien: "/documents/7",
  lue: false,
  dateCreation: new Date().toISOString(),
};

function setup({ authenticated = true, items = [retired], unread = 1 } = {}) {
  vi.mocked(useSession).mockReturnValue({
    isAuthenticated: authenticated,
    isLoading: false,
  } as ReturnType<typeof useSession>);
  vi.mocked(useNotifications).mockReturnValue({
    data: { data: items, total: items.length, page: 1, pageSize: 20 },
    isPending: false,
    isError: false,
    refetch: vi.fn(),
  } as unknown as ReturnType<typeof useNotifications>);
  vi.mocked(useUnreadNotificationsCount).mockReturnValue({
    data: unread,
  } as unknown as ReturnType<typeof useUnreadNotificationsCount>);
  vi.mocked(useMarkNotificationRead).mockReturnValue({
    mutate: markRead,
    isPending: false,
  } as unknown as ReturnType<typeof useMarkNotificationRead>);
  vi.mocked(useMarkAllNotificationsRead).mockReturnValue({
    mutate: markAll,
    isPending: false,
    isError: false,
  } as unknown as ReturnType<typeof useMarkAllNotificationsRead>);
}

describe("NotificationsContent", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("invite à se connecter sans session", () => {
    setup({ authenticated: false });
    render(<NotificationsContent />);

    expect(
      screen.getByText("Connecte-toi pour voir tes notifications"),
    ).toBeInTheDocument();
  });

  it("affiche le retrait, la raison et le lien vers le document", () => {
    setup();
    render(<NotificationsContent />);

    expect(
      screen.getByText("Ton document « Annale L1 » a été retiré"),
    ).toBeInTheDocument();
    expect(
      screen.getByText("Contenu hors sujet pour cette UE."),
    ).toBeInTheDocument();
    expect(screen.getByText("Raison :")).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "Voir le document" }),
    ).toHaveAttribute("href", "/documents/7");
  });

  it("marque une notification comme lue en ouvrant son lien ou via le bouton", async () => {
    const user = userEvent.setup();
    setup();
    render(<NotificationsContent />);

    await user.click(screen.getByRole("button", { name: "Marquer comme lue" }));
    expect(markRead).toHaveBeenCalledWith(3);
  });

  it("marque tout comme lu, bouton désactivé sans non-lues", async () => {
    const user = userEvent.setup();
    setup();
    const { unmount } = render(<NotificationsContent />);

    await user.click(
      screen.getByRole("button", { name: "Tout marquer comme lu" }),
    );
    expect(markAll).toHaveBeenCalledTimes(1);
    unmount();

    setup({ items: [{ ...retired, lue: true }], unread: 0 });
    render(<NotificationsContent />);
    expect(
      screen.getByRole("button", { name: "Tout marquer comme lu" }),
    ).toBeDisabled();
    expect(
      screen.queryByRole("button", { name: "Marquer comme lue" }),
    ).not.toBeInTheDocument();
  });

  it("affiche l'état vide", () => {
    setup({ items: [], unread: 0 });
    render(<NotificationsContent />);

    expect(screen.getByText("Aucune notification")).toBeInTheDocument();
  });
});
