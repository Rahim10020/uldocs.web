"use client";

import type { ReactNode } from "react";
import { BottomSheet } from "@/components/ui/bottom-sheet";

/** Champ libellé d'une feuille de filtres. */
export function FilterField({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <div className="space-y-1.5">
      <span className="text-sm font-medium text-black-80">{label}</span>
      {children}
    </div>
  );
}

/** Feuille plein écran utilisée par les filtres sur mobile. */
export function FilterSheet({
  open,
  onClose,
  title = "Filtres",
  children,
  footer,
  breakpoint = "lg",
  className,
}: {
  open: boolean;
  onClose: () => void;
  title?: string;
  children: ReactNode;
  footer?: ReactNode;
  /** Palier à partir duquel la feuille est masquée au profit des filtres desktop. */
  breakpoint?: "lg" | "xl";
  className?: string;
}) {
  return (
    <BottomSheet
      open={open}
      onClose={onClose}
      title={title}
      footer={footer}
      breakpoint={breakpoint}
      size="md"
      className={className}
      contentClassName="space-y-4 px-5 pt-5"
      overlayClassName="z-60"
    >
      {children}
    </BottomSheet>
  );
}
