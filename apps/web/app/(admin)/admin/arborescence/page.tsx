import type { Metadata } from "next";
import { Suspense } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import { AdminPageGuard } from "../../components/admin-page-guard";
import { AdminTreeContent } from "./components/admin-tree-content";

const SKELETON_KEYS = ["one", "two", "three", "four", "five", "six"];

export const metadata: Metadata = {
  title: "Arborescence — Administration ulDocs",
};

export default function AdminTreePage() {
  return (
    <AdminPageGuard>
      <Suspense fallback={<AdminTreeSkeleton />}>
        <AdminTreeContent />
      </Suspense>
    </AdminPageGuard>
  );
}

function AdminTreeSkeleton() {
  return (
    <div className="mx-auto w-full max-w-360 space-y-6">
      <div className="flex items-start justify-between gap-6">
        <div className="min-w-0 flex-1">
          <Skeleton className="h-8 w-80 max-w-full" />
          <Skeleton className="mt-3 h-4 w-2/3 max-w-full" />
        </div>
        <Skeleton className="hidden h-9 w-44 md:block" />
      </div>
      <div className="flex gap-3">
        <Skeleton className="h-12 flex-1" />
        <Skeleton className="hidden size-12 md:block" />
      </div>
      {SKELETON_KEYS.map((key) => (
        <Skeleton key={key} className="h-12 w-full" />
      ))}
    </div>
  );
}
