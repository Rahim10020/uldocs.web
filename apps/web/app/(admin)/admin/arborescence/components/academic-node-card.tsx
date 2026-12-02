import { ChevronRight } from "lucide-react";
import type { Route } from "next";
import Link from "next/link";
import type { AcademicNode } from "@/lib/admin-academic-tree";
import { cn } from "@/lib/utils";
import { AcademicDocBadge } from "./academic-doc-badge";

/** Carte de navigation du drill-down mobile. */
export function AcademicNodeCard({
  node,
  href,
  count,
  path,
  onSelect,
  className,
}: {
  node: AcademicNode;
  href: string;
  count: number;
  path?: string;
  onSelect?: () => void;
  className?: string;
}) {
  return (
    <Link
      href={href as Route}
      onClick={onSelect}
      className={cn(
        "flex min-h-18 w-full items-start justify-between gap-4 border border-black-40 bg-white p-3 text-left transition-[border-color,opacity,transform] duration-200 ease-out hover:border-black-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-40 active:scale-[0.99] motion-reduce:transition-none",
        className,
      )}
    >
      <span className="min-w-0">
        <span className="block truncate text-base font-medium text-black">
          {node.nom}
        </span>
        {path ? (
          <span className="mt-1 block truncate text-xs text-black-50">
            {path}
          </span>
        ) : null}
        <AcademicDocBadge count={count} className="mt-2" />
      </span>

      <ChevronRight
        aria-hidden
        className="mt-1 size-5 shrink-0 text-black-60"
      />
    </Link>
  );
}
