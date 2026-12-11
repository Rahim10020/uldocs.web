"use client";

import Image from "next/image";
import { useState } from "react";
import { getInitial } from "@/lib/user";
import { cn } from "@/lib/utils";

/**
 * Avatar circulaire : affiche la photo si disponible, sinon l'initiale du nom.
 * Utilisé dans les menus de compte, le profil et les listes admin.
 */
export function UserAvatar({
  nom,
  avatarUrl,
  className,
}: {
  nom: string;
  avatarUrl?: string | null;
  className?: string;
}) {
  const [failedUrl, setFailedUrl] = useState<string | null>(null);
  const showImage = Boolean(avatarUrl) && failedUrl !== avatarUrl;

  return (
    <span
      aria-hidden
      className={cn(
        "relative inline-flex size-8 shrink-0 items-center justify-center overflow-hidden rounded-full bg-black-80 text-sm font-bold text-white",
        className,
      )}
    >
      {showImage ? (
        <Image
          src={avatarUrl ?? ""}
          alt=""
          width={96}
          height={96}
          unoptimized
          onError={() => setFailedUrl(avatarUrl ?? null)}
          className="size-full object-cover"
        />
      ) : (
        getInitial(nom)
      )}
    </span>
  );
}
