import { describe, expect, it } from "vitest";
import {
  notificationHref,
  unreadNotificationsLabel,
} from "@/lib/notifications";

describe("notifications", () => {
  it("ne suit que les chemins internes", () => {
    expect(notificationHref("/documents/12")).toBe("/documents/12");
    expect(notificationHref("/profil")).toBe("/profil");
    expect(notificationHref(null)).toBeNull();
    expect(notificationHref("https://exemple.com")).toBeNull();
    expect(notificationHref("//exemple.com/x")).toBeNull();
    expect(notificationHref("javascript:alert(1)")).toBeNull();
  });

  it("annonce le nombre de notifications non lues", () => {
    expect(unreadNotificationsLabel(0)).toBe("Notifications");
    expect(unreadNotificationsLabel(1)).toBe("Notifications, 1 non lue");
    expect(unreadNotificationsLabel(3)).toBe("Notifications, 3 non lues");
  });
});
