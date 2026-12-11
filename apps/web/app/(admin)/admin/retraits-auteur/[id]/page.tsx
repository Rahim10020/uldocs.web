import type { Metadata } from "next";
import { Suspense } from "react";
import { ReportDetailSkeleton } from "@/app/(main)/moderation/[id]/components/report-detail-skeleton";
import { AdminPageGuard } from "../../../components/admin-page-guard";
import { AdminCopyrightReportRoute } from "./components/admin-copyright-report-route";

export const metadata: Metadata = {
  title: "Demande de retrait — Administration ulDocs",
  description:
    "Consulte et traite une demande de retrait pour atteinte au droit d’auteur.",
};

export default function AdminCopyrightReportPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <AdminPageGuard>
      <Suspense fallback={<ReportDetailSkeleton />}>
        <AdminCopyrightReportRoute params={params} />
      </Suspense>
    </AdminPageGuard>
  );
}
