"use client";

import { type LucideIcon, MoreHorizontal, MoreVertical } from "lucide-react";
import type { Route } from "next";
import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { BottomSheet } from "@/components/ui/bottom-sheet";
import { useMediaQuery } from "@/hooks/use-media-query";
import { usePresence } from "@/hooks/use-presence";
import { cn } from "@/lib/utils";

export type ActionMenuItem = {
  key: string;
  label: string;
  icon: LucideIcon;
  href?: string;
  onSelect?: () => void;
  tone?: "default" | "error";
};

type ActionMenuProps = {
  items: ActionMenuItem[];
  /** Orientation de l'icône trois points. */
  orientation?: "horizontal" | "vertical";
  /** Direction d'ouverture du popover desktop. */
  placement?: "up" | "down";
  triggerLabel?: string;
  sheetTitle?: string;
  /** Contexte affiché sous le titre de la feuille mobile. */
  sheetDescription?: string;
  className?: string;
  triggerClassName?: string;
};

/**
 * Coquille de menu d'actions : popover sur desktop, feuille sur mobile.
 * Ferme au clic extérieur et à Échap, puis restaure le focus sur le trigger.
 */
export function ActionMenu({
  items,
  orientation = "horizontal",
  placement = "down",
  triggerLabel = "Options",
  sheetTitle = "Options",
  sheetDescription,
  className,
  triggerClassName,
}: ActionMenuProps) {
  const [open, setOpen] = useState(false);
  const { isPresent, isVisible } = usePresence(open);
  const isMobile = useMediaQuery("(max-width: 639px)");
  const menuId = useId();
  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const sheetRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) {
      return;
    }

    function onPointerDown(event: PointerEvent) {
      const target = event.target as Node;

      if (
        !containerRef.current?.contains(target) &&
        !sheetRef.current?.contains(target)
      ) {
        setOpen(false);
      }
    }

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        setOpen(false);
        triggerRef.current?.focus();
      }
    }

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const Icon = orientation === "vertical" ? MoreVertical : MoreHorizontal;

  function handleSelect(item: ActionMenuItem) {
    setOpen(false);
    item.onSelect?.();
  }

  return (
    <div ref={containerRef} className={cn("relative", className)}>
      <button
        ref={triggerRef}
        type="button"
        aria-expanded={open}
        aria-controls={menuId}
        aria-haspopup="menu"
        aria-label={triggerLabel}
        title={triggerLabel}
        onClick={() => setOpen((previous) => !previous)}
        className={cn(
          "flex size-8 shrink-0 cursor-pointer items-center justify-center rounded text-black-60 transition-colors hover:bg-black-5 hover:text-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-40",
          triggerClassName,
        )}
      >
        <Icon aria-hidden className="size-5" />
      </button>

      {isPresent ? (
        <div
          id={menuId}
          role="menu"
          aria-hidden={!isVisible}
          inert={!isVisible}
          className={cn(
            "absolute right-0 z-50 hidden w-56 overflow-hidden rounded-md border border-black-10 bg-white py-1 shadow-lg transition-[opacity,transform] duration-150 ease-out motion-reduce:transition-none sm:block",
            placement === "up"
              ? "bottom-full mb-1 origin-bottom-right"
              : "top-full mt-1 origin-top-right",
            isVisible
              ? "scale-100 opacity-100"
              : "pointer-events-none scale-95 opacity-0",
          )}
        >
          {items.map((item) => (
            <DesktopItem
              key={item.key}
              item={item}
              onSelect={() => handleSelect(item)}
            />
          ))}
        </div>
      ) : null}

      {isMobile ? (
        <BottomSheet
          open={open}
          onClose={() => setOpen(false)}
          title={sheetTitle}
          description={sheetDescription}
          size="sm"
          breakpoint="sm"
          overlayClassName="z-80"
          panelRef={sheetRef}
          contentClassName="divide-y divide-black-10"
          portal
        >
          {items.map((item) => (
            <MobileItem
              key={item.key}
              item={item}
              onSelect={() => handleSelect(item)}
            />
          ))}
        </BottomSheet>
      ) : null}
    </div>
  );
}

function itemStyles(item: ActionMenuItem, mobile: boolean) {
  return cn(
    "flex w-full items-center gap-2.5 text-left font-medium transition-colors hover:bg-black-5 focus-visible:bg-black-5 focus-visible:outline-none",
    mobile ? "gap-3 px-4 py-3.5 text-md" : "px-3.5 py-2.5 text-sm",
    item.tone === "error" ? "text-error" : "text-black",
    !item.href && "cursor-pointer",
  );
}

function ItemIcon({ item, mobile }: { item: ActionMenuItem; mobile: boolean }) {
  const Icon = item.icon;

  return (
    <Icon
      aria-hidden
      className={cn(
        mobile ? "size-5" : "size-4",
        item.tone === "error" ? "text-error" : "text-black-60",
      )}
    />
  );
}

function DesktopItem({
  item,
  onSelect,
}: {
  item: ActionMenuItem;
  onSelect: () => void;
}) {
  if (item.href) {
    return (
      <Link
        href={item.href as Route}
        role="menuitem"
        onClick={onSelect}
        className={itemStyles(item, false)}
      >
        <ItemIcon item={item} mobile={false} />
        <span>{item.label}</span>
      </Link>
    );
  }

  return (
    <button
      type="button"
      role="menuitem"
      onClick={onSelect}
      className={itemStyles(item, false)}
    >
      <ItemIcon item={item} mobile={false} />
      <span>{item.label}</span>
    </button>
  );
}

function MobileItem({
  item,
  onSelect,
}: {
  item: ActionMenuItem;
  onSelect: () => void;
}) {
  if (item.href) {
    return (
      <Link
        href={item.href as Route}
        onClick={onSelect}
        className={itemStyles(item, true)}
      >
        <ItemIcon item={item} mobile />
        <span>{item.label}</span>
      </Link>
    );
  }

  return (
    <button type="button" onClick={onSelect} className={itemStyles(item, true)}>
      <ItemIcon item={item} mobile />
      <span>{item.label}</span>
    </button>
  );
}
