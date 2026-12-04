"use client";

import { ChevronsLeft } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ADMIN_NAV_ITEMS, isAdminNavItemActive } from "@/lib/admin-navigation";
import { cn } from "@/lib/utils";

const STORAGE_KEY = "uldocs-admin-sidebar-collapsed";

/** Navigation latérale desktop, repliable et persistée. */
export function AdminSidebar() {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    try {
      setCollapsed(window.localStorage.getItem(STORAGE_KEY) === "true");
    } catch {
      // Stockage indisponible : on garde l'état par défaut.
    }

    const frame = window.requestAnimationFrame(() => setAnimate(true));
    return () => window.cancelAnimationFrame(frame);
  }, []);

  const toggle = () => {
    setCollapsed((value) => {
      const next = !value;

      try {
        window.localStorage.setItem(STORAGE_KEY, String(next));
      } catch {
        // Stockage indisponible : le repli reste valable pour la session.
      }

      return next;
    });
  };

  return (
    <aside
      className={cn(
        "hidden h-full min-h-0 shrink-0 flex-col overflow-hidden border-r border-black-10 bg-surface lg:flex",
        animate &&
          "transition-[width] duration-200 ease-out motion-reduce:transition-none",
        collapsed ? "w-16" : "w-56",
      )}
    >
      <nav
        aria-label="Navigation de l'administration"
        className="flex min-h-0 flex-1 flex-col gap-1 overflow-y-auto overscroll-contain p-3"
      >
        {ADMIN_NAV_ITEMS.map((item) => {
          const active = isAdminNavItemActive(item, pathname);
          const Icon = item.icon;

          return (
            <Link
              key={item.href}
              href={item.href}
              title={collapsed ? item.label : undefined}
              aria-label={collapsed ? item.label : undefined}
              aria-current={active ? "page" : undefined}
              className={cn(
                "flex h-12 items-center gap-3 text-sm font-medium transition-[color,padding] duration-200 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-40 motion-reduce:transition-none",
                collapsed ? "justify-center px-0" : "px-3",
                active
                  ? "text-primary font-bold"
                  : "text-black-70 hover:text-black",
              )}
            >
              <Icon aria-hidden className="size-6 shrink-0" />
              <span
                aria-hidden={collapsed}
                className={cn(
                  "overflow-hidden whitespace-nowrap",
                  animate &&
                    "transition-[max-width,opacity,transform] duration-200 ease-out motion-reduce:transition-none",
                  collapsed
                    ? "max-w-0 -translate-x-1 opacity-0"
                    : "max-w-44 translate-x-0 opacity-100",
                )}
              >
                {item.label}
              </span>
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-black-10 p-3">
        <button
          type="button"
          onClick={toggle}
          aria-label={
            collapsed ? "Déplier la navigation" : "Replier la navigation"
          }
          aria-expanded={!collapsed}
          title={collapsed ? "Déplier la navigation" : "Replier la navigation"}
          className={cn(
            "flex h-10 w-full cursor-pointer items-center gap-3 text-sm font-medium text-black-60 transition-[color,padding] duration-200 ease-out hover:text-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-40 motion-reduce:transition-none",
            collapsed ? "justify-center px-0" : "px-3",
          )}
        >
          <ChevronsLeft
            aria-hidden
            className={cn(
              "size-6 shrink-0 transition-transform duration-200 ease-out motion-reduce:transition-none",
              collapsed && "rotate-180",
            )}
          />
          <span
            aria-hidden={collapsed}
            className={cn(
              "overflow-hidden whitespace-nowrap",
              animate &&
                "transition-[max-width,opacity,transform] duration-200 ease-out motion-reduce:transition-none",
              collapsed
                ? "max-w-0 -translate-x-1 opacity-0"
                : "max-w-44 translate-x-0 opacity-100",
            )}
          >
            Replier
          </span>
        </button>
      </div>
    </aside>
  );
}
