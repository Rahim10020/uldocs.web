"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { Container } from "@/components/ui/container";
import { Skeleton } from "@/components/ui/skeleton";
import { useSession } from "@/hooks/use-session";
import { withNextPath } from "@/lib/next-path";
import { routes } from "@/lib/routes";
import { NewDocumentForm } from "./new-document-form";

/** Point d'entrée du parcours d'import, avec redirection si non connecté. */
export function NewDocumentFlow() {
  const router = useRouter();
  const { user, isAuthenticated, isLoading } = useSession();

  useEffect(() => {
    if (!isLoading && (!isAuthenticated || !user)) {
      router.replace(withNextPath(routes.login, routes.newDocument));
    }
  }, [isLoading, isAuthenticated, user, router]);

  if (isLoading || !isAuthenticated || !user) {
    return <NewDocumentFlowSkeleton />;
  }

  return <NewDocumentForm user={user} />;
}

function NewDocumentFlowSkeleton() {
  return (
    <Container className="py-8 sm:py-12">
      <div className="mx-auto w-full max-w-3xl">
        <Skeleton className="h-4 w-24" />
        <Skeleton className="mt-4 h-10 w-2/3" />
        <Skeleton className="mt-3 h-4 w-full max-w-xl" />
        <Skeleton className="mt-8 h-2 w-full" />
        <Skeleton className="mt-8 h-72 w-full" />
      </div>
    </Container>
  );
}
