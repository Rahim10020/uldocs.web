"use client";

import type { Route } from "next";
import type { Utilisateur } from "shared";
import { MobileBackButton } from "@/components/shared/mobile-back-button";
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
  basePath = routes.profile,
  editable = true,
}: {
  initialTab: ProfileTab;
  showMobileOverview?: boolean;
  basePath?: Route;
  editable?: boolean;
}) {
  const { user, isAuthenticated, isLoading } = useSession();

  if (isLoading) {
    return <ProfileSkeleton />;
  }

  if (!isAuthenticated || !user) {
    return (
      <Container className="py-8 sm:py-12">
        <ProfileLocked nextPath={basePath} />
      </Container>
    );
  }

  return (
    <ProfileDetails
      user={user}
      initialTab={initialTab}
      showMobileOverview={showMobileOverview}
      basePath={basePath}
      editable={editable}
    />
  );
}

function ProfileDetails({
  user,
  initialTab,
  showMobileOverview,
  basePath,
  editable,
}: {
  user: Utilisateur;
  initialTab: ProfileTab;
  showMobileOverview: boolean;
  basePath: Route;
  editable: boolean;
}) {
  const summary = useProfileSummary(user);
  const activeTab =
    !editable && initialTab === "parametres" ? "documents" : initialTab;

  return (
    <Container className="py-6 sm:py-10">
      <div className={showMobileOverview ? undefined : "hidden sm:block"}>
        <ProfileHeader
          user={user}
          academicLabel={summary.academicLabel}
          isAcademicLoading={summary.isAcademicLoading}
          rank={summary.rank}
          editable={editable}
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
        activeTab={activeTab}
        showMobileOverview={showMobileOverview}
        basePath={basePath}
        showSettings={editable}
      />
      {showMobileOverview ? null : (
        <MobileBackButton
          href={basePath}
          replace
          label="Retour au profil"
          className="sm:hidden"
        />
      )}
    </Container>
  );
}
