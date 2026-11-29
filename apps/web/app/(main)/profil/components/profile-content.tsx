"use client";

import { ArrowLeft, ChevronLeft } from "lucide-react";
import { useRouter } from "next/navigation";
import type { Utilisateur } from "shared";
import { ProfileLocked } from "@/components/shared/profile-locked";
import { Container } from "@/components/ui/container";
import { useProfileSummary } from "@/hooks/use-profile-summary";
import { useSession } from "@/hooks/use-session";
import type { ProfileTab } from "@/lib/profile";
import { routes } from "@/lib/routes";
import { ProfileBadges } from "./profile-badges";
import { ProfileHeader } from "./profile-header";
import { ProfileSkeleton } from "./profile-skeleton";
import { ProfileStats } from "./profile-stats";
import { ProfileTabs } from "./profile-tabs";

/** Écran profil : identité, statistiques, badges et documents. */
export function ProfileContent({
  initialTab,
  showMobileOverview = false,
}: {
  initialTab: ProfileTab;
  showMobileOverview?: boolean;
}) {
  const { user, isAuthenticated, isLoading } = useSession();

  if (isLoading) {
    return <ProfileSkeleton />;
  }

  if (!isAuthenticated || !user) {
    return (
      <Container className="py-8 sm:py-12">
        <ProfileLocked nextPath={routes.profile} />
      </Container>
    );
  }

  return (
    <ProfileDetails
      user={user}
      initialTab={initialTab}
      showMobileOverview={showMobileOverview}
    />
  );
}

function ProfileDetails({
  user,
  initialTab,
  showMobileOverview,
}: {
  user: Utilisateur;
  initialTab: ProfileTab;
  showMobileOverview: boolean;
}) {
  const summary = useProfileSummary(user);
  const router = useRouter();

  return (
    <Container className="py-6 sm:py-10">
      <div className={showMobileOverview ? undefined : "hidden sm:block"}>
        <ProfileHeader
          user={user}
          academicLabel={summary.academicLabel}
          isAcademicLoading={summary.isAcademicLoading}
          rank={summary.rank}
        />
        <div className="mt-5 flex flex-col gap-5">
          <ProfileStats
            documents={summary.documentsCount}
            points={summary.points}
            views={summary.views}
          />
          <ProfileBadges badges={summary.badges} />
        </div>
      </div>

      <ProfileTabs
        activeTab={initialTab}
        showMobileOverview={showMobileOverview}
      />
      {showMobileOverview ? null : (
        <button
          type="button"
          aria-label="Retour à la page précédente"
          onClick={() => router.back()}
          className="fixed left-3 top-1/2 z-60 flex size-13 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-black-20 bg-white text-black shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-40 sm:hidden"
        >
          <ChevronLeft aria-hidden className="size-7" />
        </button>
      )}
    </Container>
  );
}
