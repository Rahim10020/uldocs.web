"use client";

import { useRef } from "react";
import { TEXT_FIELD_FOCUS_CLASS } from "@/components/ui/form-field";

/** Un code vide de six cases, pour `OtpCodeInput`. */
export function emptyOtpCode(): string[] {
  return Array(6).fill("");
}

/**
 * Saisie d'un code à six chiffres en six cases (2FA) : collage d'un code
 * entier, déplacement au clavier et retour arrière d'une case à l'autre.
 */
export function OtpCodeInput({
  value,
  onChange,
}: {
  value: string[];
  onChange: (code: string[]) => void;
}) {
  const inputs = Array.from({ length: 6 }, (_, index) => index);
  const refs = useRef<Array<HTMLInputElement | null>>([]);

  function setDigits(startIndex: number, raw: string) {
    const next = [...value];
    if (raw === "") {
      next[startIndex] = "";
      onChange(next);
      return;
    }
    const digits = raw.replace(/\D/g, "").slice(0, 6 - startIndex);
    for (let index = 0; index < digits.length; index += 1) {
      next[startIndex + index] = digits[index] ?? "";
    }
    onChange(next);
    const nextFocus = Math.min(startIndex + digits.length, 5);
    refs.current[nextFocus]?.focus();
  }

  return (
    <fieldset
      aria-label="Code de vérification à six chiffres"
      className="flex justify-center gap-1.5 border-0 p-0 sm:gap-2"
    >
      {inputs.map((index) => (
        <input
          key={index}
          ref={(element) => {
            refs.current[index] = element;
          }}
          type="text"
          inputMode="numeric"
          autoComplete={index === 0 ? "one-time-code" : "off"}
          aria-label={`Chiffre ${index + 1} sur 6`}
          maxLength={6}
          value={value[index] ?? ""}
          onChange={(event) => setDigits(index, event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Backspace" && !value[index] && index > 0) {
              refs.current[index - 1]?.focus();
            } else if (event.key === "ArrowLeft" && index > 0) {
              event.preventDefault();
              refs.current[index - 1]?.focus();
            } else if (event.key === "ArrowRight" && index < 5) {
              event.preventDefault();
              refs.current[index + 1]?.focus();
            }
          }}
          onPaste={(event) => {
            const pasted = event.clipboardData.getData("text");
            if (/\d/.test(pasted)) {
              event.preventDefault();
              setDigits(index, pasted);
            }
          }}
          className={`size-11 rounded-xl border-2 border-black-30 bg-transparent text-center text-lg font-semibold text-black outline-none sm:size-12 ${TEXT_FIELD_FOCUS_CLASS}`}
        />
      ))}
    </fieldset>
  );
}
