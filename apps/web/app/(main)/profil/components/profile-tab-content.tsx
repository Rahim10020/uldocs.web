import type { Route } from "next";
import { parseProfileTab } from "@/lib/profile";
import { routes } from "@/lib/routes";
import { ProfileContent } from "./profile-content";

/** Lit `searchParams` dans la boundary Suspense pour garder le shell partagé. */
export async function ProfileTabContent({
  searchParams,
  basePath = routes.profile,
  editable = true,
}: {
  searchParams: Promise<{ tab?: string | string[] }>;
  basePath?: Route;
  editable?: boolean;
}) {
  const { tab } = await searchParams;

  return (
    <ProfileContent
      initialTab={parseProfileTab(tab)}
      showMobileOverview={tab === undefined}
      basePath={basePath}
      editable={editable}
    />
  );
}
