import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import {
  EditDocumentContent,
  EditDocumentSkeleton,
} from "@/app/(main)/documents/[id]/modifier/components/edit-document-content";
import { AdminPageGuard } from "../../../../components/admin-page-guard";

export const metadata: Metadata = {
  title: "Modifier un document — Administration ulDocs",
  description:
    "Modifie les métadonnées d'un document depuis l'administration ulDocs.",
};

type AdminDocumentEditPageProps = {
  params: Promise<{ id: string }>;
};

export default function AdminDocumentEditPage({
  params,
}: AdminDocumentEditPageProps) {
  return (
    <AdminPageGuard>
      <Suspense fallback={<EditDocumentSkeleton context="admin" />}>
        <AdminDocumentEditRoute params={params} />
      </Suspense>
    </AdminPageGuard>
  );
}

async function AdminDocumentEditRoute({ params }: AdminDocumentEditPageProps) {
  const { id } = await params;
  const documentId = Number(id);

  if (!Number.isInteger(documentId) || documentId <= 0) {
    notFound();
  }

  return (
    <EditDocumentContent
      key={documentId}
      documentId={documentId}
      context="admin"
    />
  );
}
