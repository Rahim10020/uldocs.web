"use client";

import type { ReactNode } from "react";
import { useSession } from "@/hooks/use-session";
import { AdminAccess } from "./admin-access";
import { AdminShellSkeleton } from "./admin-shell-skeleton";

/** Garde d'accès placée dans chaque page admin, jamais autour de `{children}`. */
export function AdminPageGuard({ children }: { children: ReactNode }) {
  const { user, isLoading, isAdmin } = useSession();

  if (isLoading) {
    return <AdminShellSkeleton />;
  }

  if (!isAdmin) {
    return <AdminAccess authenticated={Boolean(user)} />;
  }

  return <>{children}</>;
}
