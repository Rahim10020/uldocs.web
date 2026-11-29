"use client";

import type { ReactNode } from "react";
import { useSession } from "@/hooks/use-session";
import { AdminHeader } from "./admin-header";
import { AdminSidebar } from "./admin-sidebar";

/** Structure commune des pages d'administration. */
export function AdminShell({ children }: { children: ReactNode }) {
  const { isLoading, isAdmin } = useSession();

  if (isLoading || !isAdmin) {
    return <>{children}</>;
  }

  return (
    <div className="grid h-dvh grid-rows-[3.5rem_minmax(0,1fr)] overflow-hidden bg-white">
      <AdminHeader />
      <div className="flex min-h-0 overflow-hidden">
        <AdminSidebar />
        <main className="min-h-0 min-w-0 flex-1 overflow-y-auto overscroll-contain px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
          {children}
        </main>
      </div>
    </div>
  );
}
