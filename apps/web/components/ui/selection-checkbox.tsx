"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

/** Case à cocher avec état indéterminé géré au niveau du DOM. */
export function SelectionCheckbox({
  checked,
  indeterminate = false,
  onChange,
  label,
  disabled = false,
  className,
  inputClassName,
}: {
  checked: boolean;
  indeterminate?: boolean;
  onChange: (checked: boolean) => void;
  label: string;
  disabled?: boolean;
  className?: string;
  inputClassName?: string;
}) {
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.indeterminate = indeterminate && !checked;
    }
  }, [checked, indeterminate]);

  return (
    <label
      className={cn(
        "flex size-11 shrink-0 items-center justify-center",
        disabled ? "cursor-not-allowed" : "cursor-pointer",
        className,
      )}
    >
      <input
        ref={inputRef}
        type="checkbox"
        checked={checked}
        disabled={disabled}
        onChange={(event) => onChange(event.target.checked)}
        aria-label={label}
        className={cn(
          "size-6 cursor-pointer accent-black disabled:cursor-not-allowed",
          inputClassName,
        )}
      />
    </label>
  );
}
