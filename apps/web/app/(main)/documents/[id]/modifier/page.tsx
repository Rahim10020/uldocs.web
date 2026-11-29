import { notFound } from "next/navigation";
import { Suspense } from "react";
import {
  EditDocumentContent,
  EditDocumentSkeleton,
} from "./components/edit-document-content";

type EditDocumentPageProps = {
  params: Promise<{ id: string }>;
};

export default function EditDocumentPage({ params }: EditDocumentPageProps) {
  return (
    <Suspense fallback={<EditDocumentSkeleton />}>
      <EditDocumentRoute params={params} />
    </Suspense>
  );
}

async function EditDocumentRoute({ params }: EditDocumentPageProps) {
  const { id } = await params;
  const numericId = Number(id);

  if (!Number.isInteger(numericId) || numericId <= 0) {
    notFound();
  }

  return <EditDocumentContent key={numericId} documentId={numericId} />;
}
