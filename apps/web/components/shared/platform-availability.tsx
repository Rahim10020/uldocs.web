"use client";

import type { ReactNode } from "react";
import { useAdminSettings } from "@/hooks/use-admin-settings";

export function PlatformAvailability({ children }: { children: ReactNode }) {
  const { data } = useAdminSettings();

  if (data?.maintenanceMode) {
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
