"use client";

import {
  Bookmark,
  FolderDown,
  LayoutDashboard,
  LogOut,
  Menu,
  Settings,
  ShieldCheck,
  Upload,
  UserRound,
  X,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import {
  ContributeButtonLink,
  ContributeLink,
} from "@/components/shared/contribute-link";
import { CopyrightReportDialog } from "@/components/shared/copyright-report-dialog";
import { ProblemReportDialog } from "@/components/shared/problem-report-dialog";
import { UserAvatar } from "@/components/ui/user-avatar";
import { useBodyScrollLock } from "@/hooks/use-body-scroll-lock";
import { useLogout } from "@/hooks/use-logout";
import { usePresence } from "@/hooks/use-presence";
import { useSession } from "@/hooks/use-session";
import { MOBILE_NAV_LINKS } from "@/lib/navigation";
import { profileTabHref } from "@/lib/profile";
import { routes } from "@/lib/routes";
import { getRoleLabel } from "@/lib/user";
import { cn } from "@/lib/utils";

/** Bouton hamburger et tiroir de navigation mobile. */
export function MobileMenu() {
  const [open, setOpen] = useState(false);
  const [problemOpen, setProblemOpen] = useState(false);
  const [copyrightOpen, setCopyrightOpen] = useState(false);
  const pathname = usePathname();
  const panelId = useId();
  const triggerRef = useRef<HTMLButtonElement>(null);
  const { isPresent, isVisible } = usePresence(open);
  const { user, isLoading, isModerator, isAdmin } = useSession();
  const logoutMutation = useLogout();
  const roleLabel = user ? getRoleLabel(user.role) : null;

  useBodyScrollLock(isPresent);

  useEffect(() => {
    if (pathname) {
      setOpen(false);
    }
  }, [pathname]);

  useEffect(() => {
    if (!open) {
      return;
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        triggerRef.current?.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const closeMenu = () => {
    setOpen(false);
    triggerRef.current?.focus();
  };

  const handleLogout = () => {
    closeMenu();
    logoutMutation.mutate();
  };

  const openProblemReport = () => {
    closeMenu();
    setProblemOpen(true);
  };

  const openCopyrightReport = () => {
    closeMenu();
    setCopyrightOpen(true);
  };

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
        aria-expanded={open}
        aria-controls={panelId}
        className="relative z-20 flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-md text-black transition-colors hover:bg-black-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-40 lg:hidden"
      >
        <Menu
          aria-hidden
          className={cn(
            "absolute size-5 transition-[opacity,transform] duration-200 ease-out motion-reduce:transition-none",
            open ? "rotate-90 opacity-0" : "rotate-0 opacity-100",
          )}
        />
        <X
          aria-hidden
          className={cn(
            "absolute size-6 transition-[opacity,transform] duration-200 ease-out motion-reduce:transition-none",
            open ? "rotate-0 opacity-100" : "-rotate-90 opacity-0",
          )}
        />
      </button>

      {isPresent ? (
        <>
          <button
            type="button"
            tabIndex={isVisible ? 0 : -1}
            aria-label="Fermer le menu"
            onClick={closeMenu}
            className={cn(
              "fixed inset-x-0 bottom-0 top-0 z-10 cursor-pointer bg-black-60 transition-opacity duration-200 ease-out motion-reduce:transition-none lg:hidden",
              isVisible ? "opacity-100" : "pointer-events-none opacity-0",
            )}
          />
          <aside
            id={panelId}
            role="dialog"
            aria-label="Navigation mobile"
            aria-modal={isVisible ? "true" : undefined}
            aria-hidden={!isVisible}
            inert={!isVisible}
            className={cn(
              "fixed bottom-0 left-0 top-0 z-20 flex w-[min(20rem,85vw)] flex-col overflow-y-auto bg-white pb-6 shadow-lg transition-transform duration-200 ease-out motion-reduce:transition-none lg:hidden",
              isVisible ? "translate-x-0" : "-translate-x-full",
            )}
          >
            <div className="shrink-0 bg-surface border-b border-black-30">
              <div className="flex items-center justify-between px-4 h-14">
                <Link
                  href={routes.home}
                  onClick={closeMenu}
                  aria-label="ulDocs — Accueil"
                >
                  <Image
                    src="/logo.svg"
                    alt="ulDocs"
                    width={92}
                    height={25}
                    unoptimized
                    className="h-4 w-auto"
                  />
                </Link>
                <button
                  type="button"
                  aria-label="Fermer le menu"
                  onClick={closeMenu}
                  className="flex size-9 cursor-pointer items-center justify-center rounded-md text-black transition-colors hover:bg-black-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-40"
                >
                  <X aria-hidden className="size-6" />
                </button>
              </div>
            </div>

            <div className="px-4">
              <div className="flex flex-col gap-3 border-b border-black-30 py-6">
                {isLoading ? (
                  <div
                    role="status"
                    aria-label="Chargement du compte"
                    className="h-20 animate-pulse rounded-md bg-black-5"
                  />
                ) : user ? (
                  <>
                    <div className="flex items-center gap-3">
                      <UserAvatar
                        nom={user.nom}
                        avatarUrl={user.avatarUrl}
                        className="size-10 text-base"
                      />
                      <div className="min-w-0">
                        <p className="truncate font-semibold text-black">
                          {user.nom}
                        </p>
                        <p className="truncate text-sm text-black-60">
                          {user.email}
                        </p>
                      </div>
                    </div>
                    {roleLabel ? (
                      <span className="inline-flex w-fit rounded-full bg-success px-2.5 py-1 text-xs font-semibold text-white">
                        {roleLabel}
                      </span>
                    ) : null}
                    <ContributeButtonLink
                      onClick={closeMenu}
                      className="w-full"
                    >
                      Contribuer
                    </ContributeButtonLink>
                    <Link
                      href={routes.profile}
                      onClick={closeMenu}
                      className="inline-flex items-center gap-2 rounded-md px-3 py-2 text-base font-medium text-black transition-colors hover:bg-black-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-40"
                    >
                      <UserRound aria-hidden className="size-4" />
                      Votre compte
                    </Link>
                    <Link
                      href={profileTabHref("parametres")}
                      onClick={closeMenu}
                      className="inline-flex items-center gap-2 rounded-md px-3 py-2 text-base font-medium text-black transition-colors hover:bg-black-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-40"
                    >
                      <Settings aria-hidden className="size-4" />
                      Paramètres
                    </Link>
                    <Link
                      href={profileTabHref("documents")}
                      onClick={closeMenu}
                      className="inline-flex items-center gap-2 rounded-md px-3 py-2 text-base font-medium text-black transition-colors hover:bg-black-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-40"
                    >
                      <FolderDown aria-hidden className="size-4" />
                      Imports &amp; Téléchargements
                    </Link>
                    {isAdmin ? (
                      <Link
                        href={routes.admin}
                        onClick={closeMenu}
                        className="inline-flex items-center gap-2 rounded-md px-3 py-2 text-base font-medium text-black transition-colors hover:bg-black-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-40"
                      >
                        <LayoutDashboard aria-hidden className="size-4" />
                        Administration
                      </Link>
                    ) : isModerator ? (
                      <Link
                        href={routes.moderation}
                        onClick={closeMenu}
                        className="inline-flex items-center gap-2 rounded-md px-3 py-2 text-base font-medium text-black transition-colors hover:bg-black-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-40"
                      >
                        <ShieldCheck aria-hidden className="size-4" />
                        Dashboard de modération
                      </Link>
                    ) : null}
                    <button
                      type="button"
                      onClick={handleLogout}
                      disabled={logoutMutation.isPending}
                      className="inline-flex cursor-pointer items-center gap-2 rounded-md px-3 py-2 text-left text-base font-medium text-error transition-colors hover:bg-black-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-40 disabled:pointer-events-none disabled:opacity-50"
                    >
                      <LogOut aria-hidden className="size-4" />
                      Déconnexion
                    </button>
                  </>
                ) : (
                  <>
                    <ContributeButtonLink
                      onClick={closeMenu}
                      className="w-full"
                    >
                      Contribuer
                    </ContributeButtonLink>
                    <Link
                      href={routes.login}
                      onClick={closeMenu}
                      className="inline-flex h-10 items-center justify-center gap-2 rounded-xs border border-black-20 bg-white px-6 text-base font-semibold text-black transition-colors hover:bg-black-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-40"
                    >
                      <UserRound aria-hidden className="size-4" />
                      Se connecter
                    </Link>
                  </>
                )}
              </div>

              <nav className="flex flex-col gap-2 py-2">
                {MOBILE_NAV_LINKS.slice(0, 1).map((item) =>
                  item.type === "link" ? (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={closeMenu}
                      className="rounded-md px-3 py-2 text-base font-medium text-black transition-colors hover:bg-black-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-40"
                    >
                      {item.label}
                    </Link>
                  ) : null,
                )}
                <ContributeLink
                  onClick={closeMenu}
                  className="inline-flex items-center gap-2 rounded-md px-3 py-2 text-base font-medium text-black transition-colors hover:bg-black-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-40"
                >
                  <Upload aria-hidden className="size-5" />
                  Importer
                </ContributeLink>
                <Link
                  href={routes.favorites}
                  onClick={closeMenu}
                  className="inline-flex items-center gap-2 rounded-md px-3 py-2 text-base font-medium text-black transition-colors hover:bg-black-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-40"
                >
                  <Bookmark aria-hidden className="size-5" />
                  Enregistrés
                </Link>
                {MOBILE_NAV_LINKS.slice(1).map((item) => {
                  if (item.type === "problem") {
                    return (
                      <button
                        key={item.label}
                        type="button"
                        onClick={openProblemReport}
                        className="cursor-pointer rounded-md px-3 py-2 text-left text-base font-medium text-black transition-colors hover:bg-black-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-40"
                      >
                        {item.label}
                      </button>
                    );
                  }

                  if (item.type === "copyright") {
                    return (
                      <button
                        key={item.label}
                        type="button"
                        onClick={openCopyrightReport}
                        className="cursor-pointer rounded-md px-3 py-2 text-left text-base font-medium text-black transition-colors hover:bg-black-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-40"
                      >
                        {item.label}
                      </button>
                    );
                  }

                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={closeMenu}
                      className="rounded-md px-3 py-2 text-base font-medium text-black transition-colors hover:bg-black-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-40"
                    >
                      {item.label}
                    </Link>
                  );
                })}
              </nav>
            </div>
          </aside>
        </>
      ) : null}
      <ProblemReportDialog
        open={problemOpen}
        onClose={() => setProblemOpen(false)}
      />
      <CopyrightReportDialog
        open={copyrightOpen}
        onClose={() => setCopyrightOpen(false)}
      />
    </>
  );
}
