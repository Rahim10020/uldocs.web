"use client";

import { Container } from "@/components/ui/container";
import { useAdminSettings } from "@/hooks/use-admin-settings";

export default function ReportPage() {
  const { data: settings } = useAdminSettings();
  return (
    <Container className="max-w-3xl py-12">
      <h1 className="text-2xl font-bold text-black">Signaler un problème</h1>
      <p className="mt-2 text-black-60">
        Pour signaler un document, ouvrez sa page et utilisez le bouton «
        Signaler ». Pour toute autre demande (droit d&apos;auteur, contenu
        illicite), contacte {settings?.contactName ?? "l’équipe UL Docs"} à{" "}
        <a
          className="font-semibold text-primary"
          href={`mailto:${settings?.contactEmail ?? "contact@uldocs.tg"}`}
        >
          {settings?.contactEmail ?? "contact@uldocs.tg"}
        </a>
        .
      </p>
    </Container>
  );
}
