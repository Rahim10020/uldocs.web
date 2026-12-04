"use client";

import { useEffect, useState } from "react";
import { getMotionDuration } from "@/lib/utils";

const DEFAULT_DURATION = 200;

/**
 * Maintient un overlay monté pendant sa transition de sortie.
 * `isPresent` contrôle le montage, `isVisible` les classes d'animation.
 */
export function usePresence(open: boolean, duration = DEFAULT_DURATION) {
  const [isPresent, setIsPresent] = useState(open);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (open) {
      setIsPresent(true);
      const frame = window.requestAnimationFrame(() => setIsVisible(true));
      return () => window.cancelAnimationFrame(frame);
    }

    setIsVisible(false);
    if (!isPresent) {
      return;
    }
    const timer = window.setTimeout(
      () => setIsPresent(false),
      getMotionDuration(duration),
    );
    return () => window.clearTimeout(timer);
  }, [duration, isPresent, open]);

  return { isPresent, isVisible: open && isVisible };
}
