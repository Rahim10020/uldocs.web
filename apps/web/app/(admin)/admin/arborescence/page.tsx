import { FolderTree } from "lucide-react";
import type { Metadata } from "next";
import { AdminPageGuard } from "../../components/admin-page-guard";
import { AdminPlaceholder } from "../../components/admin-placeholder";

export const metadata: Metadata = {
  title: "Arborescence — Administration ulDocs",
};

export default function AdminTreePage() {
  return (
    <AdminPageGuard>
      <AdminPlaceholder
        title="Arborescence académique"
        description="La gestion des facultés, filières, niveaux et UE sera ajoutée dans une prochaine tranche."
        icon={FolderTree}
      />
    </AdminPageGuard>
  );
}
