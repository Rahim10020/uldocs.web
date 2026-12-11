import { notFound } from "next/navigation";
import { AdminCopyrightReportDetail } from "../../components/admin-copyright-report-detail";

/** Résout le paramètre dynamique dans la boundary Suspense de la page. */
export async function AdminCopyrightReportRoute({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const reportId = Number(id);

  if (!Number.isInteger(reportId) || reportId <= 0) {
    notFound();
  }

  return <AdminCopyrightReportDetail reportId={reportId} />;
}
