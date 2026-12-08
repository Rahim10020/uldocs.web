import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { AdminPageGuard } from "../../../components/admin-page-guard";
import { AdminUserDetailContent } from "./components/admin-user-detail-content";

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

function AdminUserDetailSkeleton() {
  return (
    <main
      aria-label="Chargement de la fiche utilisateur"
      className="mx-auto max-w-6xl animate-pulse px-4 py-8 pb-32 sm:px-6"
    >
      <div className="h-5 w-40 rounded bg-black-10" />
      <div className="mt-8 h-32 rounded-xl bg-black-5" />
      <div className="mt-6 grid gap-4 md:grid-cols-3">
        <div className="h-24 rounded-xl bg-black-5" />
        <div className="h-24 rounded-xl bg-black-5" />
        <div className="h-24 rounded-xl bg-black-5" />
      </div>
      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <div className="h-64 rounded-xl bg-black-5" />
        <div className="h-64 rounded-xl bg-black-5" />
      </div>
    </main>
  );
}
