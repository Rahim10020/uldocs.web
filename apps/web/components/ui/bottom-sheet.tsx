"use client";

import { X } from "lucide-react";
import { type ReactNode, type Ref, type RefObject, useId } from "react";
import { createPortal } from "react-dom";
import { useDialog } from "@/hooks/use-dialog";
import { cn } from "@/lib/utils";

const BREAKPOINTS = {
  sm: "sm:hidden",
  lg: "lg:hidden",
  xl: "xl:hidden",
} as const;

type BottomSheetBreakpoint = keyof typeof BREAKPOINTS;
type BottomSheetSize = "sm" | "md";

type BottomSheetProps = {
  open: boolean;
  onClose: () => void;
  /** Titre affiché dans l'en-tête. */
  title?: string;
  /** Contexte affiché sous le titre (feuilles d'actions). */
  description?: string;
  /** Libellé accessible quand aucun titre n'est affiché. */
  ariaLabel?: string;
  children: ReactNode;
  footer?: ReactNode;
  breakpoint?: BottomSheetBreakpoint;
  size?: BottomSheetSize;
  className?: string;
  contentClassName?: string;
  footerClassName?: string;
  overlayClassName?: string;
  panelRef?: Ref<HTMLDivElement>;
  dismissible?: boolean;
  portal?: boolean;
  initialFocusRef?: RefObject<HTMLElement | null>;
};

/**
 * Feuille mobile partagée : voile, en-tête, corps scrollable et pied optionnel.
 * Ancrée sur la hauteur dynamique du viewport (`dvh`) pour rester au-dessus de
 * la barre du navigateur, avec respect de l'encoche via `safe-area-inset-bottom`.
 */
export function BottomSheet({
  open,
  onClose,
  title,
  description,
  ariaLabel,
  children,
  footer,
  breakpoint = "lg",
  size = "md",
  className,
  contentClassName,
  footerClassName,
  overlayClassName,
  panelRef,
  dismissible = true,
  portal = false,
  initialFocusRef,
}: BottomSheetProps) {
  const titleId = useId();
  const { isPresent, isVisible, dialogRef } = useDialog({
    open,
    onClose,
    dismissible,
    initialFocusRef,
  });

  if (!isPresent) {
    return null;
  }

  const sheet = (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal={isVisible ? "true" : undefined}
      aria-labelledby={title ? titleId : undefined}
      aria-label={title ? undefined : ariaLabel}
      aria-hidden={!isVisible}
      inert={!isVisible}
      className={cn(
        "fixed inset-x-0 top-0 z-80 flex h-dvh items-end",
        BREAKPOINTS[breakpoint],
        !isVisible && "pointer-events-none",
        overlayClassName,
      )}
    >
      <button
        type="button"
        tabIndex={-1}
        aria-label="Fermer"
        disabled={!dismissible}
        onClick={onClose}
        className={cn(
          "absolute inset-0 cursor-pointer bg-black-40 transition-opacity duration-200 ease-out motion-reduce:transition-none disabled:cursor-default",
          isVisible ? "opacity-100" : "opacity-0",
        )}
      />

      <div
        ref={panelRef}
        className={cn(
          "relative flex max-h-[90dvh] w-full flex-col rounded-t-2xl bg-white shadow-xl transition-transform duration-200 ease-out motion-reduce:transition-none",
          isVisible ? "translate-y-0" : "translate-y-full",
          className,
        )}
      >
        <div
          className={cn(
            "flex shrink-0 items-start justify-between gap-3 border-b border-black-10",
            size === "sm" ? "px-4 py-3" : "px-5 py-4",
          )}
        >
          <div id={title ? titleId : undefined} className="min-w-0 flex-1">
            {description ? (
              <>
                <span className="block text-sm font-medium tracking-wide text-black-50">
                  {title}
                </span>
                <p className="mt-0.5 line-clamp-2 wrap-break-word text-md font-semibold text-black">
                  {description}
                </p>
              </>
            ) : (
              <h2
                className={cn(
                  "font-semibold text-black",
                  size === "sm" ? "text-md" : "text-lg",
                )}
              >
                {title}
              </h2>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            disabled={!dismissible}
            aria-label="Fermer"
            className="flex size-9 shrink-0 cursor-pointer items-center justify-center rounded text-black-60 transition-colors hover:bg-black-5 hover:text-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-40 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <X aria-hidden className="size-5" />
          </button>
        </div>

        <div
          className={cn(
            "min-h-0 flex-1 overflow-y-auto overscroll-contain",
            footer ? "pb-5" : "pb-[calc(1.25rem+env(safe-area-inset-bottom))]",
            contentClassName,
          )}
        >
          {children}
        </div>

        {footer ? (
          <div
            className={cn(
              "flex shrink-0 gap-3 border-t border-black-10 px-5 pt-4 pb-[calc(1rem+env(safe-area-inset-bottom))]",
              footerClassName,
            )}
          >
            {footer}
          </div>
        ) : null}
      </div>
    </div>
  );

  if (portal) {
    return typeof document === "undefined"
      ? null
      : createPortal(sheet, document.body);
  }

  return sheet;
}
