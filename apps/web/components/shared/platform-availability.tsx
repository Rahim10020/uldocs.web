"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { useAdminSettings } from "@/hooks/use-admin-settings";
import { useSession } from "@/hooks/use-session";
import { routes } from "@/lib/routes";

/**
 * Pages toujours accessibles pendant la maintenance : un administrateur doit
 * pouvoir se connecter pour la lever (l'API laisse passer `/auth/*`).
 */
const OPEN_DURING_MAINTENANCE: string[] = [routes.login];

export function PlatformAvailability({ children }: { children: ReactNode }) {
  const { data } = useAdminSettings();
  const { isAdmin } = useSession();
  const pathname = usePathname();
  const blocked =
    data?.maintenanceMode &&
    !isAdmin &&
    !OPEN_DURING_MAINTENANCE.includes(pathname);

  if (blocked) {
    return (
      <main className="flex min-h-[70vh] items-center justify-center px-5 py-16">
        <section className="max-w-lg text-center">
          <p className="text-sm font-semibold uppercase tracking-wide text-primary">
            Maintenance en cours
          </p>
          <h1 className="mt-3 text-3xl font-bold text-black">
            Nous revenons bientôt
          </h1>
          <p className="mt-3 text-black-60">
            La plateforme est temporairement indisponible. Pour toute question,
            contacte {data.contactName} à{" "}
            <a
              className="font-semibold text-primary"
              href={`mailto:${data.contactEmail}`}
            >
              {data.contactEmail}
            </a>
            .
          </p>
        </section>
      </main>
    );
  }

  return children;
}
