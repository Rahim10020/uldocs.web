import type { Metadata } from "next";
import { AdminPageGuard } from "../../components/admin-page-guard";
import { AdminDocumentsContent } from "./components/admin-documents-content";

export const metadata: Metadata = {
  title: "Documents — Administration ulDocs",
  description:
    "Parcours, filtre et modère tous les documents de la plateforme ulDocs.",
};

export default function AdminDocumentsPage() {
  return (
    <AdminPageGuard>
      <AdminDocumentsContent />
    </AdminPageGuard>
  );
}
