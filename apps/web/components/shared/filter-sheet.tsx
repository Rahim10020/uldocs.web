"use client";

import { X } from "lucide-react";
import { type ReactNode, useEffect, useId, useRef } from "react";
import { useBodyScrollLock } from "@/hooks/use-body-scroll-lock";
import { usePresence } from "@/hooks/use-presence";
import { cn } from "@/lib/utils";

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
  const titleId = useId();
  const closeRef = useRef<HTMLButtonElement>(null);
  const { isPresent, isVisible } = usePresence(open);

  useBodyScrollLock(isPresent);

  useEffect(() => {
    if (!isVisible) {
      return;
    }

    const previousFocus = globalThis.document
      .activeElement as HTMLElement | null;
    const focusTimer = window.setTimeout(() => closeRef.current?.focus(), 0);

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
      }
    }

    globalThis.document.addEventListener("keydown", handleKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      globalThis.document.removeEventListener("keydown", handleKeyDown);
      previousFocus?.focus();
    };
  }, [isVisible, onClose]);

  if (!isPresent) {
    return null;
  }

  return (
    <div
      role="dialog"
      aria-modal={isVisible ? "true" : undefined}
      aria-labelledby={titleId}
      aria-hidden={!isVisible}
      inert={!isVisible}
      className={cn(
        "fixed inset-0 z-60",
        !isVisible && "pointer-events-none",
        breakpoint === "xl" ? "xl:hidden" : "lg:hidden",
      )}
    >
      <button
        type="button"
        tabIndex={isVisible ? 0 : -1}
        aria-label="Fermer les filtres"
        onClick={onClose}
        className={cn(
          "absolute inset-0 cursor-pointer bg-black-50 transition-opacity duration-200 ease-out motion-reduce:transition-none",
          isVisible ? "opacity-100" : "opacity-0",
        )}
      />

      <div
        className={cn(
          "absolute inset-x-0 bottom-0 flex max-h-[90dvh] flex-col rounded-t-2xl bg-white shadow-xl transition-transform duration-200 ease-out motion-reduce:transition-none",
          isVisible ? "translate-y-0" : "translate-y-full",
          className,
        )}
      >
        <div className="flex shrink-0 items-center justify-between border-b border-black-10 px-5 py-4">
          <h2 id={titleId} className="text-lg font-semibold text-black">
            {title}
          </h2>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Fermer"
            className="flex size-9 cursor-pointer items-center justify-center rounded text-black-60 transition-colors hover:text-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-40"
          >
            <X aria-hidden className="size-6" />
          </button>
        </div>

        <div
          className={cn(
            "min-h-0 flex-1 space-y-4 overflow-y-auto overscroll-contain px-5 pt-5",
            footer ? "pb-5" : "pb-[calc(1.25rem+env(safe-area-inset-bottom))]",
          )}
        >
          {children}
        </div>

        {footer ? (
          <div className="flex shrink-0 gap-3 border-t border-black-10 px-5 pt-4 pb-[calc(1rem+env(safe-area-inset-bottom))]">
            {footer}
          </div>
        ) : null}
      </div>
    </div>
  );
}
