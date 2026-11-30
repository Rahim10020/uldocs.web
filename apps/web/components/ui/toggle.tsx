"use client";

import { cn } from "@/lib/utils";

type ToggleProps = {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label: string;
  description?: string;
  disabled?: boolean;
  className?: string;
};

/** Interrupteur accessible : toute la ligne bascule l'état. */
export function Toggle({
  checked,
  onChange,
  label,
  description,
  disabled = false,
  className,
}: ToggleProps) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      disabled={disabled}
      onClick={() => onChange(!checked)}
      className={cn(
        "flex w-full cursor-pointer items-start justify-between gap-4 rounded-md text-left text-sm leading-relaxed text-black-80 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-40 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 sm:text-base",
        className,
      )}
    >
      <span className="space-y-1">
        <span className="block">{label}</span>
        {description ? (
          <span className="block text-sm text-black-60">{description}</span>
        ) : null}
      </span>
      <span
        aria-hidden
        className={cn(
          "mt-1 flex h-6 w-11 shrink-0 items-center rounded-full p-0.5 transition-colors",
          checked ? "bg-primary" : "bg-black-20",
        )}
      >
        <span
          className={cn(
            "size-5 rounded-full bg-white shadow-sm transition-transform",
            checked ? "translate-x-5" : "translate-x-0",
          )}
        />
      </span>
    </button>
  );
}
