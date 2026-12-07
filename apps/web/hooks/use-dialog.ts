"use client";

import { type RefObject, useEffect, useRef } from "react";
import { useBodyScrollLock } from "@/hooks/use-body-scroll-lock";
import { usePresence } from "@/hooks/use-presence";

const FOCUSABLE_SELECTOR =
  "button:not([disabled]):not([tabindex='-1']), [href], input:not([disabled]):not([type='hidden']), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex='-1'])";

type UseDialogOptions = {
  open: boolean;
  onClose: () => void;
  /** Empêche la fermeture par Échap pendant une action en cours. */
  dismissible?: boolean;
  /** Élément à focaliser à l'ouverture (sinon le premier élément focusable). */
  initialFocusRef?: RefObject<HTMLElement | null>;
};

/**
 * Comportement partagé des dialogues : présence animée, verrouillage du
 * scroll, piège de focus, Échap et restauration du focus.
 */
export function useDialog({
  open,
  onClose,
  dismissible = true,
  initialFocusRef,
}: UseDialogOptions) {
  const { isPresent, isVisible } = usePresence(open);
  const dialogRef = useRef<HTMLDivElement>(null);
  const onCloseRef = useRef(onClose);
  const dismissibleRef = useRef(dismissible);

  onCloseRef.current = onClose;
  dismissibleRef.current = dismissible;

  useBodyScrollLock(isPresent);

  useEffect(() => {
    if (!isVisible) {
      return;
    }

    const previousFocus = document.activeElement as HTMLElement | null;
    const dialog = dialogRef.current;
    const focusTarget =
      initialFocusRef?.current ??
      dialog?.querySelector<HTMLElement>(FOCUSABLE_SELECTOR);
    const focusTimer = window.setTimeout(() => focusTarget?.focus(), 0);

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        if (dismissibleRef.current) {
          onCloseRef.current();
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
  }, [initialFocusRef, isVisible]);

  return { isPresent, isVisible, dialogRef };
}
