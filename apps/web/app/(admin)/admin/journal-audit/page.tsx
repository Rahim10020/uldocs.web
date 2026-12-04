import type { Metadata } from "next";
import { AdminPageGuard } from "../../components/admin-page-guard";
import { AdminAuditContent } from "./components/admin-audit-content";

export const metadata: Metadata = {
  title: "Journal d'audit — Administration ulDocs",
};

export default function AdminAuditPage() {
  return (
    <AdminPageGuard>
      <AdminAuditContent />
    </AdminPageGuard>
  );
}
