import type { Metadata } from "next";
import { ProfileContent } from "../components/profile-content";

export const metadata: Metadata = {
  title: "Paramètres — ulDocs",
  description: "Gère les informations et les préférences de ton compte ulDocs.",
};

export default function ProfileSettingsPage() {
  return <ProfileContent initialTab="parametres" />;
}
