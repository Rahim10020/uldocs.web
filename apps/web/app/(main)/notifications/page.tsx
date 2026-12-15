import type { Metadata } from "next";
import { NotificationsContent } from "./components/notifications-content";

export const metadata: Metadata = {
  title: "Notifications — ulDocs",
  description:
    "Les décisions de l'équipe qui concernent ton compte et tes documents.",
};

export default function NotificationsPage() {
  return <NotificationsContent />;
}
