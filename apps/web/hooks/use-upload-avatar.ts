"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { AvatarUploadResponse, Utilisateur } from "shared";
import { uploadAvatar } from "@/lib/api/auth";
import { queryKeys } from "@/lib/query-keys";

/** Envoie une photo de profil et met à jour la session en cache. */
export function useUploadAvatar() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (file: File) => uploadAvatar(file),
    onSuccess: ({ avatarUrl }: AvatarUploadResponse) => {
      queryClient.setQueryData<Utilisateur | null>(
        queryKeys.auth.me,
        (current) => (current ? { ...current, avatarUrl } : current),
      );
    },
  });
}
