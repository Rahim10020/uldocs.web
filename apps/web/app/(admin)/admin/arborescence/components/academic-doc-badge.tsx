import { formatNumber } from "@/lib/format";
import { cn } from "@/lib/utils";

/** Badge sombre « N docs » utilisé dans l'arbre et sur les cartes mobiles. */
export function AcademicDocBadge({
  count,
  className,
}: {
  count: number;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center rounded-sm bg-black px-2 py-1 text-xs font-semibold leading-none text-white",
        className,
      )}
    >
      {formatNumber(count)} {count === 1 ? "doc" : "docs"}
    </span>
  );
}
