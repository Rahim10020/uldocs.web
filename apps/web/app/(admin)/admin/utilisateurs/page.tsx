import type { Metadata } from "next";
import { AdminPageGuard } from "../../components/admin-page-guard";
import { AdminUsersContent } from "./components/admin-users-content";

export const metadata: Metadata = {
  title: "Utilisateurs — Administration ulDocs",
};

export default function AdminUsersPage() {
  return (
    <AdminPageGuard>
      <AdminUsersContent />
    </AdminPageGuard>
  );
}
