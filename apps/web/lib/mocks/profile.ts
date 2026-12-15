export type ProfileBadgeIcon = "upload" | "trending" | "downloads";

export type ProfileBadge = {
  id: string;
  label: string;
  icon: ProfileBadgeIcon;
};

/** Badges attribués d'après les statistiques du profil (`buildPublicProfileBadges`). */
export const PROFILE_BADGES: ProfileBadge[] = [
  { id: "premier-upload", label: "Premier upload", icon: "upload" },
  { id: "top-du-mois", label: "Top du mois", icon: "trending" },
  {
    id: "cent-telechargements",
    label: "100 téléchargements",
    icon: "downloads",
  },
];
