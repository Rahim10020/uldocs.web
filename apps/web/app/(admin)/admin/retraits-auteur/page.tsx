import type { Metadata } from "next";
import { AdminPageGuard } from "../../components/admin-page-guard";
import { AdminCopyrightReportsContent } from "./components/admin-copyright-reports-content";

export const metadata: Metadata = {
  title: "Retraits pour droit d’auteur — Administration ulDocs",
  description:
    "Examine et traite les demandes de retrait pour atteinte au droit d’auteur.",
};

export default function AdminCopyrightReportsPage() {
  return (
    <AdminPageGuard>
      <AdminCopyrightReportsContent />
    </AdminPageGuard>
  );
}
