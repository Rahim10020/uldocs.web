"use client";

import { Home, LogOut, Menu, Settings, UserRound, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { UserAvatar } from "@/components/ui/user-avatar";
import { useBodyScrollLock } from "@/hooks/use-body-scroll-lock";
import { useLogout } from "@/hooks/use-logout";
import { usePresence } from "@/hooks/use-presence";
import { useSession } from "@/hooks/use-session";
import { ADMIN_NAV_ITEMS, isAdminNavItemActive } from "@/lib/admin-navigation";
import { profileTabHref } from "@/lib/profile";
import { routes } from "@/lib/routes";
import { cn } from "@/lib/utils";

/** Bouton hamburger et tiroir de navigation mobile de l'administration. */
export function AdminMobileMenu() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const panelId = useId();
  const triggerRef = useRef<HTMLButtonElement>(null);
  const { isPresent, isVisible } = usePresence(open);
  const { user } = useSession();
  const logoutMutation = useLogout();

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

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
        aria-expanded={open}
        aria-controls={panelId}
        className="relative flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-md text-black transition-colors hover:bg-black-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-40 lg:hidden"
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
            "absolute size-5 transition-[opacity,transform] duration-200 ease-out motion-reduce:transition-none",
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
              "fixed inset-0 z-40 cursor-pointer bg-black-60 transition-opacity duration-200 ease-out motion-reduce:transition-none lg:hidden",
              isVisible ? "opacity-100" : "pointer-events-none opacity-0",
            )}
          />
          <aside
            id={panelId}
            role="dialog"
            aria-label="Navigation mobile de l'administration"
            aria-modal={isVisible ? "true" : undefined}
            aria-hidden={!isVisible}
            inert={!isVisible}
            className={cn(
              "fixed bottom-0 left-0 top-0 z-50 flex w-[min(20rem,85vw)] flex-col overflow-y-auto bg-white shadow-lg transition-transform duration-200 ease-out motion-reduce:transition-none lg:hidden",
              isVisible ? "translate-x-0" : "-translate-x-full",
            )}
          >
            <div className="flex h-14 shrink-0 items-center justify-between border-b border-black-10 bg-white px-4">
              <Link
                href={routes.admin}
                onClick={closeMenu}
                aria-label="ulDocs — Administration"
                className="shrink-0"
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
                <X aria-hidden className="size-5" />
              </button>
            </div>

            <div className="border-b border-black-10 px-4 py-5">
              {user ? (
                <>
                  <div className="flex items-center gap-3">
                    <UserAvatar nom={user.nom} className="size-10 text-base" />
                    <div className="min-w-0">
                      <p className="truncate font-semibold text-black">
                        {user.nom}
                      </p>
                      <p className="truncate text-sm text-black-60">
                        {user.email}
                      </p>
                    </div>
                  </div>
                  <span className="mt-3 inline-flex w-fit rounded-full bg-success px-2.5 py-1 text-xs font-semibold text-white">
                    Admin
                  </span>
                </>
              ) : (
                <div
                  role="status"
                  aria-label="Chargement du compte"
                  className="h-14 animate-pulse rounded-md bg-black-5"
                />
              )}
            </div>

            <nav
              aria-label="Navigation de l'administration"
              className="flex flex-col gap-1 p-3"
            >
              {ADMIN_NAV_ITEMS.map((item) => {
                const active = isAdminNavItemActive(item, pathname);
                const Icon = item.icon;

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={closeMenu}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "flex h-12 items-center gap-3 text-md font-normal transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-40",
                      active ? "text-primary font-bold" : "text-black-80 ",
                    )}
                  >
                    <Icon aria-hidden className="size-5 shrink-0" />
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            <div className="mt-auto border-t border-black-10 p-3">
              <Link
                href={routes.profile}
                onClick={closeMenu}
                className="flex h-11 items-center gap-3 rounded-lg px-3 text-base font-medium text-black-70 transition-colors hover:bg-black-5 hover:text-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-40"
              >
                <UserRound aria-hidden className="size-5" />
                Mon profil
              </Link>
              <Link
                href={profileTabHref("parametres")}
                onClick={closeMenu}
                className="flex h-11 items-center gap-3 rounded-lg px-3 text-base font-medium text-black-70 transition-colors hover:bg-black-5 hover:text-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-40"
              >
                <Settings aria-hidden className="size-5" />
                Paramètres
              </Link>
              <Link
                href={routes.home}
                onClick={closeMenu}
                className="flex h-11 items-center gap-3 rounded-lg px-3 text-base font-medium text-black-70 transition-colors hover:bg-black-5 hover:text-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-40"
              >
                <Home aria-hidden className="size-5" />
                Voir le site
              </Link>
              <Link
                href={routes.charter}
                onClick={closeMenu}
                className="flex h-11 items-center gap-3 rounded-lg px-3 text-base font-medium text-black-70 transition-colors hover:bg-black-5 hover:text-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-40"
              >
                Charte de contribution
              </Link>
              <button
                type="button"
                onClick={handleLogout}
                disabled={logoutMutation.isPending}
                className="flex h-11 w-full cursor-pointer items-center gap-3 rounded-lg px-3 text-left text-base font-medium text-error transition-colors hover:bg-black-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-40 disabled:pointer-events-none disabled:opacity-50"
              >
                <LogOut aria-hidden className="size-5" />
                Déconnexion
              </button>
            </div>
          </aside>
        </>
      ) : null}
    </>
  );
}
