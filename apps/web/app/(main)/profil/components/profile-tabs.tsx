"use client";

import { ChevronRight } from "lucide-react";
import type { Route } from "next";
import Link from "next/link";
import { useProfileDocuments } from "@/hooks/use-profile-documents";
import type { ProfileTab } from "@/lib/profile";
import { profileTabHref } from "@/lib/profile";
import { routes } from "@/lib/routes";
import { cn } from "@/lib/utils";
import { ProfileDocumentGrid } from "./profile-document-grid";
import { ProfileSettings } from "./profile-settings";

/** Onglets « Mes documents » et « Enregistrés » du profil. */
export function ProfileTabs({
  activeTab,
  showMobileOverview,
  basePath = routes.profile,
  showSettings = true,
}: {
  activeTab: ProfileTab;
  showMobileOverview: boolean;
  basePath?: Route;
  showSettings?: boolean;
}) {
  const {
    documents,
    favorites,
    documentsPage,
    setDocumentsPage,
    favoritesPage,
    setFavoritesPage,
  } = useProfileDocuments();

  const documentsCount = documents.data?.total ?? 0;
  const favoritesCount = favorites.data?.total ?? 0;
  const documentsPanel =
    activeTab === "documents" ? (
      <ProfileDocumentGrid
        query={documents}
        page={documentsPage}
        onPageChange={setDocumentsPage}
        manageDocuments
        emptyState={{
          title: "Aucun document partagé",
          description:
            "Tes documents apparaîtront ici dès que tu en auras importé un.",
          action: {
            label: "Importer un document",
            href: routes.newDocument,
          },
        }}
      />
    ) : (
      <ProfileDocumentGrid
        query={favorites}
        page={favoritesPage}
        onPageChange={setFavoritesPage}
        onlyFavorites
        manageDocuments
        emptyState={{
          title: "Aucun document enregistré",
          description:
            "Enregistre des documents depuis la recherche ou une fiche document.",
          action: {
            label: "Explorer les documents",
            href: routes.documents,
          },
        }}
      />
    );

  return (
    <section aria-label="Contenu du profil" className="mt-10">
      <nav
        aria-label="Onglets du profil"
        className="hidden gap-6 overflow-x-auto border-b border-black-10 sm:flex"
      >
        <TabLink
          active={activeTab === "documents"}
          href={profileTabHref("documents", basePath)}
          label="Mes documents"
          count={documentsCount}
        />
        <TabLink
          active={activeTab === "enregistres"}
          href={profileTabHref("enregistres", basePath)}
          label="Enregistrés"
          count={favoritesCount}
        />
        {showSettings ? (
          <TabLink
            active={activeTab === "parametres"}
            href={profileTabHref("parametres", basePath)}
            label="Paramètres"
          />
        ) : null}
      </nav>

      {showMobileOverview ? (
        <nav
          aria-label="Sections du profil"
          className="divide-y divide-black-10 sm:hidden"
        >
          <MobileTabLink
            href={profileTabHref("documents", basePath)}
            label="Mes documents"
            count={documentsCount}
          />
          <MobileTabLink
            href={profileTabHref("enregistres", basePath)}
            label="Enregistrés"
            count={favoritesCount}
          />
          {showSettings ? (
            <MobileTabLink
              href={profileTabHref("parametres", basePath)}
              label="Paramètres"
            />
          ) : null}
        </nav>
      ) : (
        <div className="sm:hidden">
          {activeTab === "documents" ? (
            <h1 className="text-xl font-bold text-black">
              Mes documents ({documents.data?.total ?? 0})
            </h1>
          ) : activeTab === "enregistres" ? (
            <h1 className="text-xl font-bold text-black">
              Enregistrés ({favorites.data?.total ?? 0})
            </h1>
          ) : null}
        </div>
      )}

      {showSettings && activeTab === "parametres" ? (
        <div className="mt-6">
          <ProfileSettings />
        </div>
      ) : (
        <div className={showMobileOverview ? "mt-6 hidden sm:block" : "mt-6"}>
          {documentsPanel}
        </div>
      )}
    </section>
  );
}

function TabLink({
  active,
  href,
  label,
  count,
}: {
  active: boolean;
  href: Route;
  label: string;
  count?: number;
}) {
  return (
    <Link
      href={href}
      scroll={false}
      aria-current={active ? "page" : undefined}
      className={cn(
        "shrink-0 border-b-2 pb-3 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-40",
        active
          ? "border-black text-black"
          : "border-transparent text-black-50 hover:text-black-80",
      )}
    >
      {label}
      {count !== undefined ? (
        <span className="font-normal text-black-50"> ({count})</span>
      ) : null}
    </Link>
  );
}

function MobileTabLink({
  href,
  label,
  count,
}: {
  href: Route;
  label: string;
  count?: number;
}) {
  return (
    <Link
      href={href}
      scroll={false}
      className="flex min-h-14 items-center justify-between py-3 text-lg font-semibold text-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-40"
    >
      <span>
        {label}
        {count !== undefined ? (
          <span className="ml-1 text-black-60">({count})</span>
        ) : null}
      </span>
      <span aria-hidden className="text-2xl font-light text-black-70">
        <ChevronRight aria-hidden className="size-5" />
      </span>
    </Link>
  );
}
