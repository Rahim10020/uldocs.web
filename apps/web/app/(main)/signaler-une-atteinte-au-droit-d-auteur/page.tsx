"use client";

import { Container } from "@/components/ui/container";
import { useAdminSettings } from "@/hooks/use-admin-settings";

export default function CopyrightReportPage() {
  const { data: settings } = useAdminSettings();
  const contactEmail = settings?.contactEmail ?? "contact@uldocs.tg";

  return (
    <Container className="max-w-2xl py-12">
      <h1 className="text-2xl font-bold text-black">
        Signaler une atteinte au droit d’auteur
      </h1>
      <p className="mt-2 text-black-60">
        Ce formulaire sera bientôt disponible. En attendant, écris-nous à{" "}
        <a
          href={`mailto:${contactEmail}`}
          className="font-semibold text-primary"
        >
          {contactEmail}
        </a>{" "}
        en précisant le document concerné et la nature de l’atteinte.
      </p>
    </Container>
  );
}
