"use client";

import { useCallback, useEffect, useRef, useState } from "react";

const SCROLL_STEP = 200;
const EDGE_THRESHOLD = 4;

/**
 * Suit le défilement horizontal d'une rangée et expose les actions associées.
 * La scrollbar native est masquée par les appelants, qui affichent un bouton
 * rond tant qu'il reste du contenu à faire défiler.
 */
export function useHorizontalScroll<T extends HTMLElement = HTMLDivElement>() {
  const scrollRef = useRef<T>(null);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);

  const update = useCallback(() => {
    const element = scrollRef.current;

    if (!element) {
      return;
    }

    const maxScroll = element.scrollWidth - element.clientWidth;

    setCanScrollPrev(element.scrollLeft > EDGE_THRESHOLD);
    setCanScrollNext(element.scrollLeft < maxScroll - EDGE_THRESHOLD);
  }, []);

  useEffect(() => {
    const element = scrollRef.current;

    if (!element) {
      return;
    }

    update();

    const resizeObserver = new ResizeObserver(update);
    const mutationObserver = new MutationObserver(update);

    resizeObserver.observe(element);
    mutationObserver.observe(element, {
      childList: true,
      characterData: true,
      subtree: true,
    });
    element.addEventListener("scroll", update, { passive: true });

    return () => {
      resizeObserver.disconnect();
      mutationObserver.disconnect();
      element.removeEventListener("scroll", update);
    };
  }, [update]);

  const scrollTo = useCallback((left: number) => {
    const element = scrollRef.current;

    if (!element) {
      return;
    }

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    element.scrollBy({
      left,
      behavior: reduceMotion ? "auto" : "smooth",
    });
  }, []);

  /** Défile d'un pas fixe (rangée de chips). */
  const scrollBy = useCallback(
    (direction: 1 | -1) => scrollTo(direction * SCROLL_STEP),
    [scrollTo],
  );

  /** Défile d'environ une page visible (carrousel). */
  const scrollPage = useCallback(
    (direction: 1 | -1) => {
      const element = scrollRef.current;

      if (!element) {
        return;
      }

      scrollTo(direction * element.clientWidth * 0.85);
    },
    [scrollTo],
  );

  return { scrollRef, canScrollPrev, canScrollNext, scrollBy, scrollPage };
}
