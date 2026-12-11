"use client";

import { Camera } from "lucide-react";
import { type ChangeEvent, useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { UserAvatar } from "@/components/ui/user-avatar";
import { useUploadAvatar } from "@/hooks/use-upload-avatar";
import {
  AVATAR_ACCEPT,
  AVATAR_MAX_SIZE_MB,
  validateAvatarFile,
} from "@/lib/avatar";

/** Bloc d'upload de la photo de profil, avec aperçu immédiat. */
export function AvatarUpload({
  nom,
  avatarUrl,
}: {
  nom: string;
  avatarUrl: string | null;
}) {
  const mutation = useUploadAvatar();
  const inputRef = useRef<HTMLInputElement>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    return () => {
      if (previewUrl) {
        URL.revokeObjectURL(previewUrl);
      }
    };
  }, [previewUrl]);

  function handleFileChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    event.target.value = "";

    if (!file) {
      return;
    }

    const validationError = validateAvatarFile(file);

    if (validationError) {
      setError(validationError);
      return;
    }

    setError(null);

    const objectUrl = URL.createObjectURL(file);

    setPreviewUrl((current) => {
      if (current) {
        URL.revokeObjectURL(current);
      }

      return objectUrl;
    });

    mutation.mutate(file, {
      onSuccess: () => setPreviewUrl(null),
      onError: () => {
        setPreviewUrl(null);
        setError("Impossible d'enregistrer la photo pour le moment.");
      },
    });
  }

  return (
    <div className="flex items-center gap-4 border-b border-black-10 pb-6">
      <UserAvatar
        nom={nom}
        avatarUrl={previewUrl ?? avatarUrl}
        className="size-20 text-2xl"
      />

      <div className="min-w-0">
        <input
          ref={inputRef}
          type="file"
          accept={AVATAR_ACCEPT}
          aria-label="Choisir une photo de profil"
          disabled={mutation.isPending}
          onChange={handleFileChange}
          className="sr-only"
        />
        <Button
          type="button"
          variant="secondary"
          size="sm"
          disabled={mutation.isPending}
          onClick={() => inputRef.current?.click()}
          className="cursor-pointer"
        >
          <Camera aria-hidden className="size-4" />
          {mutation.isPending ? "Envoi…" : "Changer la photo"}
        </Button>
        <p className="mt-2 text-xs text-black-60">
          JPG ou PNG, {AVATAR_MAX_SIZE_MB} Mo max.
        </p>
        {error ? (
          <p role="alert" className="mt-1 text-xs text-error">
            {error}
          </p>
        ) : null}
      </div>
    </div>
  );
}
