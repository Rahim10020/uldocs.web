"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { ANALYTICS_EVENTS, trackAnalyticsEvent } from "@/lib/analytics";
import { downloadDocument } from "@/lib/api/documents";
import { withNextPath } from "@/lib/next-path";
import { queryKeys } from "@/lib/query-keys";
import { routes } from "@/lib/routes";
import { useSession } from "./use-session";

type DownloadVariables = {
  id: number;
  /** Nom du fichier proposé au téléchargement, sans extension. */
  fileName: string;
};

function saveFile(url: string, fileName: string): void {
  const link = document.createElement("a");
  const extension = url.split(".").pop();

  link.href = url;
  link.download = extension ? `${fileName}.${extension}` : fileName;
  link.rel = "noopener";
  document.body.append(link);
  link.click();
  link.remove();
}

/** Enregistre le téléchargement côté API puis lance le téléchargement du fichier. */
export function useDownloadDocument() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id }: DownloadVariables) => downloadDocument(id),
    onSuccess: ({ url }, { fileName }) => {
      saveFile(url, fileName);
      trackAnalyticsEvent(ANALYTICS_EVENTS.documentDownloaded);
      void queryClient.invalidateQueries({
        queryKey: queryKeys.documents.all,
      });
    },
  });
}

/**
 * Lance le téléchargement si la session est authentifiée, sinon invite à
 * se connecter en conservant la page courante dans `next`.
 */
export function useDownloadAction(options?: { onRequireAuth?: () => void }) {
  const router = useRouter();
  const { isAuthenticated, isLoading } = useSession();
  const mutation = useDownloadDocument();

  function download(
    id: number,
    fileName: string,
    callbacks?: { onSuccess?: () => void },
  ) {
    if (isLoading) {
      return;
    }

    if (!isAuthenticated) {
      options?.onRequireAuth?.();
      const nextPath =
        typeof window !== "undefined"
          ? `${window.location.pathname}${window.location.search}`
          : routes.documents;
      router.push(withNextPath(routes.login, nextPath));
      return;
    }

    mutation.mutate({ id, fileName }, { onSuccess: callbacks?.onSuccess });
  }

  return {
    download,
    isPending: mutation.isPending || isLoading,
  };
}
