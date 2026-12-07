import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Focus unifié des champs texte et zones de saisie. */
export const TEXT_FIELD_FOCUS_CLASS =
  "focus:border-black-90 focus:outline-none focus:ring focus:ring-black-90";

/** Classes communes aux champs texte et zones de saisie des formulaires. */
export const formControlClass =
  "w-full rounded-md border border-black-20 bg-transparent px-3 py-2 text-sm text-black outline-none transition-colors placeholder:text-black-40 " +
  TEXT_FIELD_FOCUS_CLASS;

/** Libellé au-dessus d'un champ, avec erreur ou aide. */
export function FormField({
  id,
  label,
  required = false,
  error,
  hint,
  children,
  className,
}: {
  id: string;
  label: string;
  required?: boolean;
  error?: string;
  hint?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("w-full", className)}>
      <label htmlFor={id} className="text-sm font-semibold text-black">
        {label}
        {required ? <span aria-hidden> *</span> : null}
      </label>
      <div className="mt-2">{children}</div>
      {error ? (
        <p role="alert" className="mt-1 text-xs text-error">
          {error}
        </p>
      ) : hint ? (
        <p className="mt-1 text-xs text-black-50">{hint}</p>
      ) : null}
    </div>
  );
}
