import type { Metadata } from "next";
import { Suspense } from "react";
import { ProfileSkeleton } from "@/app/(main)/profil/components/profile-skeleton";
import { ProfileTabContent } from "@/app/(main)/profil/components/profile-tab-content";
import { routes } from "@/lib/routes";
import { AdminPageGuard } from "../../components/admin-page-guard";

export const metadata: Metadata = {
  title: "Mon profil — Administration — ulDocs",
};

export default function AdminProfilePage({
  searchParams,
}: {
  searchParams: Promise<{ tab?: string | string[] }>;
}) {
  return (
    <AdminPageGuard>
      <Suspense fallback={<ProfileSkeleton />}>
        <ProfileTabContent
          searchParams={searchParams}
          basePath={routes.adminProfile}
          editable={false}
        />
      </Suspense>
    </AdminPageGuard>
  );
}
