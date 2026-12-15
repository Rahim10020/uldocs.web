"use client";

import type { Utilisateur } from "shared";
import { buildPublicProfileBadges, formatProfileAcademic } from "@/lib/profile";
import { useAcademicTree } from "./use-academic-tree";
import { useMyDocuments } from "./use-my-documents";
import { usePublicUserProfile } from "./use-public-profile";

/**
 * Données de l'en-tête de son propre profil, réutilisées par les composants
 * visuels. Vues, rang et badges viennent du profil public (`GET /users/:id`),
 * comme pour les autres profils.
 */
export function useProfileSummary(user: Utilisateur) {
  const academicTree = useAcademicTree();
  const documents = useMyDocuments(1, 1);
  const publicProfile = usePublicUserProfile(user.id).data;

  return {
    isAcademicLoading: academicTree.isPending,
    academicLabel: formatProfileAcademic(academicTree.data ?? [], user),
    documentsCount: documents.data?.total ?? 0,
    points: user.points,
    views: publicProfile?.stats.views ?? 0,
    rank: publicProfile?.rank ?? null,
    badges: publicProfile
      ? buildPublicProfileBadges({
          documents: publicProfile.stats.documents,
          downloads: publicProfile.stats.downloads,
          rankPosition: publicProfile.rank.position,
        })
      : [],
  };
}
