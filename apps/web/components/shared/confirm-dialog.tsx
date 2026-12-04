"use client";

import { AlertTriangle, type LucideIcon } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { buttonStyles } from "@/components/ui/button";
import { useBodyScrollLock } from "@/hooks/use-body-scroll-lock";
import { cn, getMotionDuration } from "@/lib/utils";

const TONE_STYLES = {
  warning: "text-warning ring-warning",
  error: "text-error ring-error",
} as const;

type ConfirmDialogProps = {
  open: boolean;
  title: string;
  description: string;
  cancelLabel?: string;
  confirmLabel: string;
  pendingLabel?: string;
  tone?: keyof typeof TONE_STYLES;
  icon?: LucideIcon;
  isPending?: boolean;
  errorMessage?: string | null;
  onClose: () => void;
  onConfirm: () => void;
};

/** Modale de confirmation accessible avec piège de focus et verrouillage du scroll. */
export function ConfirmDialog({
  open,
  title,
  description,
  cancelLabel = "Annuler",
  confirmLabel,
  pendingLabel,
  tone = "warning",
  icon: Icon = AlertTriangle,
  isPending = false,
  errorMessage,
  onClose,
  onConfirm,
}: ConfirmDialogProps) {
  const titleId = useId();
  const descriptionId = useId();
  const dialogRef = useRef<HTMLDivElement>(null);
  const cancelRef = useRef<HTMLButtonElement>(null);
  const onCloseRef = useRef(onClose);
  const [isPresent, setIsPresent] = useState(open);
  const [isVisible, setIsVisible] = useState(false);

  onCloseRef.current = onClose;
  useBodyScrollLock(open && isVisible);
  const visible = open && isVisible;

  useEffect(() => {
    if (open) {
      setIsPresent(true);
      const frame = window.requestAnimationFrame(() => setIsVisible(true));
      return () => window.cancelAnimationFrame(frame);
    }

    setIsVisible(false);
    if (!isPresent) return;
    const timer = window.setTimeout(
      () => setIsPresent(false),
      getMotionDuration(200),
    );
    return () => window.clearTimeout(timer);
  }, [open, isPresent]);

  useEffect(() => {
    if (!visible) {
      return;
    }

    const previousFocus = document.activeElement as HTMLElement | null;
    const dialog = dialogRef.current;
    const focusTimer = window.setTimeout(() => {
      cancelRef.current?.focus();
    }, 0);

    function getFocusableElements() {
      if (!dialog) {
        return [];
      }

      return Array.from(
        dialog.querySelectorAll<HTMLElement>(
          "button:not([disabled]), [href], input:not([disabled]):not([type='hidden']), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex='-1'])",
        ),
      ).filter((element) => element.offsetParent !== null);
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        onCloseRef.current();
        return;
      }

      if (event.key !== "Tab") {
        return;
      }

      const focusable = getFocusableElements();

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
      previousFocus?.focus();
    };
  }, [visible]);

  if (!isPresent) {
    return null;
  }

  const dialog = (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal={visible ? "true" : undefined}
      aria-labelledby={titleId}
      aria-describedby={descriptionId}
      aria-hidden={!visible}
      inert={!visible}
      className={cn(
        "fixed inset-0 z-90 flex cursor-pointer items-end justify-center bg-black-40 p-0 transition-opacity duration-200 ease-out sm:items-center sm:p-4 motion-reduce:transition-none",
        visible ? "opacity-100" : "pointer-events-none opacity-0",
      )}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget && !isPending && open) {
          onClose();
        }
      }}
    >
      <div
        className={cn(
          "w-full max-w-md cursor-default rounded-t-2xl bg-white p-6 shadow-lg transition-[opacity,transform] duration-200 ease-out sm:rounded-lg motion-reduce:transition-none",
          visible
            ? "translate-y-0 opacity-100 sm:scale-100"
            : "translate-y-4 opacity-0 sm:translate-y-0 sm:scale-95",
        )}
      >
        <span
          className={cn(
            "flex size-11 items-center justify-center rounded-full bg-white ring-1",
            TONE_STYLES[tone],
          )}
        >
          <Icon aria-hidden className="size-5" />
        </span>

        <h2 id={titleId} className="mt-4 text-xl font-bold text-black">
          {title}
        </h2>
        <p
          id={descriptionId}
          className="mt-2 text-sm leading-relaxed text-black-60"
        >
          {description}
        </p>

        {errorMessage ? (
          <p role="alert" className="mt-3 text-sm text-error">
            {errorMessage}
          </p>
        ) : null}

        <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
          <button
            ref={cancelRef}
            type="button"
            disabled={isPending}
            className={buttonStyles({
              variant: "secondary",
              className: "w-full cursor-pointer sm:w-auto",
            })}
            onClick={onClose}
          >
            {cancelLabel}
          </button>
          <button
            type="button"
            disabled={isPending}
            className={buttonStyles({
              className:
                "w-full cursor-pointer bg-error text-white hover:opacity-90 disabled:cursor-wait sm:w-auto",
            })}
            onClick={onConfirm}
          >
            {isPending ? (pendingLabel ?? confirmLabel) : confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );

  return typeof document === "undefined"
    ? null
    : createPortal(dialog, document.body);
}
