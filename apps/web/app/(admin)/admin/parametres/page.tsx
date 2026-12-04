import type { Metadata } from "next";
import { AdminSettingsContent } from "./components/admin-settings-content";

export const metadata: Metadata = {
  title: "Paramètres — Administration — ulDocs",
};

export default function AdminSettingsPage() {
  return <AdminSettingsContent />;
}
