import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { AdminPageGuard } from "../../../components/admin-page-guard";
import { AdminUserDetailContent } from "./components/admin-user-detail-content";
import { AdminUserDetailSkeleton } from "./components/admin-user-detail-skeleton";

export const metadata: Metadata = {
  title: "Fiche utilisateur — Administration ulDocs",
};

type AdminUserPageProps = {
  params: Promise<{ id: string }>;
};

export default function AdminUserPage({ params }: AdminUserPageProps) {
  return (
    <AdminPageGuard>
      <Suspense fallback={<AdminUserDetailSkeleton />}>
        <AdminUserRoute params={params} />
      </Suspense>
    </AdminPageGuard>
  );
}

async function AdminUserRoute({ params }: AdminUserPageProps) {
  const { id } = await params;
  const userId = Number(id);

  if (!Number.isInteger(userId) || userId <= 0) {
    notFound();
  }

  return <AdminUserDetailContent userId={userId} />;
}
