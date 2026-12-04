import { redirect } from "next/navigation";
import { profileTabHref } from "@/lib/profile";

/** Ancienne URL des paramètres, conservée pour les liens existants. */
export default function ProfileSettingsPage() {
  redirect(profileTabHref("parametres"));
}
