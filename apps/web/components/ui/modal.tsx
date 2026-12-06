"use client";

import { ChevronLeft, X } from "lucide-react";
import {
  type ReactNode,
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
} from "react";
import { useBodyScrollLock } from "@/hooks/use-body-scroll-lock";
import { cn, getMotionDuration } from "@/lib/utils";

const FOCUSABLE_SELECTOR =
  "button:not([disabled]):not([tabindex='-1']), [href], input:not([disabled]):not([type='hidden']), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex='-1'])";

/**
 * Coquille de dialogue accessible : voile, piège de focus, Échap,
 * verrouillage du scroll et restauration du focus à la fermeture.
 */
export function Modal({
  open,
  onClose,
  title,
  description,
  children,
  className,
  dismissible = true,
  closeLabel,
  onBack,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  description?: string;
  children: ReactNode;
  className?: string;
  /** Libellé visible du bouton de fermeture sur desktop. */
  closeLabel?: string;
  /** Affiche un chevron de retour à gauche du titre (parcours multi-étapes). */
  onBack?: () => void;
  /** Empêche la fermeture par Échap ou clic sur le voile pendant une action. */
  dismissible?: boolean;
}) {
  const titleId = useId();
  const descriptionId = useId();
  const dialogRef = useRef<HTMLDivElement>(null);
  const onCloseRef = useRef(onClose);
  const dismissibleRef = useRef(dismissible);
  const closeTimerRef = useRef<number | null>(null);
  const [isPresent, setIsPresent] = useState(open);
  const [isVisible, setIsVisible] = useState(false);

  onCloseRef.current = onClose;
  dismissibleRef.current = dismissible;

  useBodyScrollLock(open && isVisible);
  const visible = open && isVisible;

  useEffect(() => {
    if (open) {
      setIsPresent(true);
      if (closeTimerRef.current !== null) {
        window.clearTimeout(closeTimerRef.current);
        closeTimerRef.current = null;
      }
      const frame = window.requestAnimationFrame(() => setIsVisible(true));
      return () => window.cancelAnimationFrame(frame);
    }

    setIsVisible(false);
    if (!isPresent) return;
    closeTimerRef.current = window.setTimeout(() => {
      setIsPresent(false);
      closeTimerRef.current = null;
    }, getMotionDuration(200));

    return () => {
      if (closeTimerRef.current !== null) {
        window.clearTimeout(closeTimerRef.current);
        closeTimerRef.current = null;
      }
    };
  }, [open, isPresent]);

  useEffect(
    () => () => {
      if (closeTimerRef.current !== null) {
        window.clearTimeout(closeTimerRef.current);
      }
    },
    [],
  );

  const requestClose = useCallback(() => {
    if (!dismissibleRef.current || closeTimerRef.current !== null) return;
    setIsVisible(false);
    closeTimerRef.current = window.setTimeout(() => {
      closeTimerRef.current = null;
      onCloseRef.current();
    }, getMotionDuration(200));
  }, []);

  useEffect(() => {
    if (!visible) {
      return;
    }

    const previousFocus = document.activeElement as HTMLElement | null;
    const dialog = dialogRef.current;
    const focusTimer = window.setTimeout(() => {
      const first = dialog?.querySelector<HTMLElement>(FOCUSABLE_SELECTOR);
      (first ?? dialog)?.focus();
    }, 0);

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        if (dismissibleRef.current) {
          requestClose();
        }
        return;
      }

      if (event.key !== "Tab" || !dialog) {
        return;
      }

      const focusable = Array.from(
        dialog.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR),
      ).filter((element) => element.offsetParent !== null);

      if (focusable.length === 0) {
        event.preventDefault();
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      document.removeEventListener("keydown", handleKeyDown);
      if (previousFocus?.isConnected) {
        previousFocus.focus();
      }
    };
  }, [visible, requestClose]);

  if (!isPresent) {
    return null;
  }

  return (
    <div
      aria-hidden={!visible}
      inert={!visible}
      className={cn(
        "fixed inset-0 z-70 flex items-end justify-center p-0 transition-opacity duration-200 ease-out sm:items-center sm:p-4 motion-reduce:transition-none",
        visible ? "opacity-100" : "pointer-events-none opacity-0",
      )}
    >
      <button
        type="button"
        tabIndex={-1}
        aria-label="Fermer la fenêtre"
        disabled={!dismissible}
        onClick={requestClose}
        className="absolute inset-0 cursor-pointer bg-black-40 disabled:cursor-default"
      />
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal={visible ? "true" : undefined}
        aria-labelledby={titleId}
        aria-describedby={description ? descriptionId : undefined}
        tabIndex={-1}
        className={cn(
          "relative z-10 flex max-h-[90dvh] w-full max-w-lg flex-col overflow-hidden rounded-t-2xl bg-surface text-left shadow-xl outline-none transition-[opacity,transform] duration-200 ease-out sm:rounded-lg motion-reduce:transition-none",
          visible
            ? "translate-y-0 opacity-100 sm:scale-100"
            : "translate-y-4 opacity-0 sm:translate-y-0 sm:scale-95",
          className,
        )}
      >
        <div className="relative shrink-0 px-5 pt-5 sm:px-7 sm:pt-7">
          {onBack ? (
            <button
              type="button"
              aria-label="Retour"
              onClick={onBack}
              className="absolute left-3 top-3 inline-flex h-8 cursor-pointer items-center justify-center rounded px-1 text-black-50 transition-colors hover:bg-black-5 hover:text-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-40"
            >
              <ChevronLeft aria-hidden className="size-5" />
            </button>
          ) : null}
          <button
            type="button"
            aria-label="Fermer"
            onClick={requestClose}
            disabled={!dismissible}
            className="absolute right-3 top-3 inline-flex h-8 cursor-pointer items-center justify-center gap-2 rounded px-1 text-black-50 transition-colors hover:bg-black-5 hover:text-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-40 disabled:cursor-not-allowed disabled:opacity-40"
          >
            {closeLabel ? (
              <span className="hidden text-sm sm:inline">{closeLabel}</span>
            ) : null}
            <X aria-hidden className="size-5" />
          </button>

          <h2
            id={titleId}
            className={cn(
              "pr-10 text-xl font-bold text-black",
              onBack && "pl-8",
            )}
          >
            {title}
          </h2>
          {description ? (
            <p id={descriptionId} className="mt-1 text-sm text-black-60">
              {description}
            </p>
          ) : null}
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 pt-5 pb-[calc(5rem+env(safe-area-inset-bottom))] sm:px-7 sm:pb-7">
          {children}
        </div>
      </div>
    </div>
  );
}
