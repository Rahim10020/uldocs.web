"use client";

import type { ReactNode } from "react";
import { ScrollArrowButton } from "@/components/ui/scroll-arrow-button";
import { useHorizontalScroll } from "@/hooks/use-horizontal-scroll";
import { cn } from "@/lib/utils";

/**
 * Carrousel horizontal responsive.
 * 2 cartes en mobile, 3 en md, 4 en lg, 5 en xl.
 */
export function Carousel({
  children,
  ariaLabel,
  className,
}: {
  children: ReactNode;
  ariaLabel: string;
  className?: string;
}) {
  const { scrollRef, canScrollPrev, canScrollNext, scrollPage } =
    useHorizontalScroll();

  return (
    <section aria-label={ariaLabel} className={cn("relative", className)}>
      <div
        ref={scrollRef}
        className="grid snap-x snap-mandatory auto-cols-[calc((100%-1rem)/2)] grid-flow-col gap-4 overflow-x-auto pb-1 [scrollbar-width:none] md:auto-cols-[calc((100%-3rem)/3)] md:gap-6 lg:auto-cols-[calc((100%-4.5rem)/4)] xl:auto-cols-[calc((100%-6rem)/5)] [&::-webkit-scrollbar]:hidden *:snap-start"
      >
        {children}
      </div>

      {canScrollPrev ? (
        <ScrollArrowButton
          direction="prev"
          onClick={() => scrollPage(-1)}
          label="Faire défiler vers la gauche"
          className="left-2 z-20 size-14 border-black-10 shadow-md md:-left-4 lg:size-10 xl:-left-10"
          iconClassName="size-6 lg:size-5"
        />
      ) : null}

      {canScrollNext ? (
        <ScrollArrowButton
          direction="next"
          onClick={() => scrollPage(1)}
          label="Faire défiler vers la droite"
          className="right-2 z-20 size-14 border-black-10 shadow-md md:-right-4 lg:size-10 xl:-right-10"
          iconClassName="size-6 lg:size-5"
        />
      ) : null}
    </section>
  );
}
