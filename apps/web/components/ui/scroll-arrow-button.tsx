"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

/** Bouton rond de défilement horizontal, posé sur le bord d'une rangée. */
export function ScrollArrowButton({
  direction,
  onClick,
  label,
  className,
  iconClassName,
}: {
  direction: "prev" | "next";
  onClick: () => void;
  /** Libellé accessible du bouton. */
  label: string;
  className?: string;
  iconClassName?: string;
}) {
  const Icon = direction === "next" ? ChevronRight : ChevronLeft;

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className={cn(
        "absolute top-1/2 z-10 flex size-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-black-40 bg-white text-black shadow-sm transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-40",
        direction === "next" ? "right-0" : "left-0",
        className,
      )}
    >
      <Icon aria-hidden className={cn("size-5", iconClassName)} />
    </button>
  );
}
