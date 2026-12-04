import { ChevronLeft } from "lucide-react";
import type { Route } from "next";
import Link from "next/link";
import { cn } from "@/lib/utils";

type MobileBackButtonProps = {
  label: string;
  className?: string;
} & (
  | { href: Route; replace?: boolean; onClick?: never }
  | { onClick: () => void; href?: never; replace?: never }
);

/** Bouton retour rond, fixé au centre vertical sur les vues mobiles. */
export function MobileBackButton({
  label,
  className,
  ...navigation
}: MobileBackButtonProps) {
  const classes = cn(
    "fixed left-3 top-1/2 z-60 flex size-13 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-black-20 bg-white text-black shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-40 lg:hidden",
    className,
  );
  const icon = <ChevronLeft aria-hidden className="size-7" />;

  if ("href" in navigation && navigation.href) {
    return (
      <Link
        href={navigation.href}
        replace={navigation.replace}
        aria-label={label}
        className={classes}
      >
        {icon}
      </Link>
    );
  }

  return (
    <button
      type="button"
      onClick={navigation.onClick}
      aria-label={label}
      className={classes}
    >
      {icon}
    </button>
  );
}
