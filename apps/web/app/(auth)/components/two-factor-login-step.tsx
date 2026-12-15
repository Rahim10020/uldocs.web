"use client";

import { ChevronLeft } from "lucide-react";
import { type FormEvent, useState } from "react";
import { FloatingInput } from "@/components/ui/floating-input";
import { LoadingDots } from "@/components/ui/loading-dots";
import { emptyOtpCode, OtpCodeInput } from "@/components/ui/otp-code-input";
import { useTwoFactorLogin } from "@/hooks/use-login";
import { hasApiErrorCode, RATE_LIMITED_MESSAGE } from "@/lib/api/errors";

/** Le défi a expiré ou a été annulé : retour au mot de passe. */
export const TWO_FACTOR_RESTART_MESSAGE =
  "Ta vérification a expiré ou a échoué trop de fois. Reconnecte-toi avec ton mot de passe.";

function challengeErrorMessage(error: unknown, recovery: boolean): string {
  if (hasApiErrorCode(error, "VALIDATION_ERROR")) {
    return recovery
      ? "Ce code de secours est invalide ou a déjà été utilisé."
      : "Le code est invalide ou expiré. Vérifie le code dans ton application.";
  }

  if (hasApiErrorCode(error, "FORBIDDEN")) {
    return "Ce compte est suspendu. Contacte l’équipe UL Docs si tu penses qu’il s’agit d’une erreur.";
  }

  if (hasApiErrorCode(error, "RATE_LIMITED")) {
    return RATE_LIMITED_MESSAGE;
  }

  return "Impossible de vérifier le code pour le moment. Réessaie.";
}

/**
 * Seconde étape de la connexion d'un administrateur dont la double
 * authentification est active : code de l'application ou code de secours.
 */
export function TwoFactorLoginStep({
  onSuccess,
  onRestart,
}: {
  onSuccess: () => void;
  /** Revenir au mot de passe, avec un message si la vérification est perdue. */
  onRestart: (message: string | null) => void;
}) {
  const challenge = useTwoFactorLogin();
  const [recovery, setRecovery] = useState(false);
  const [digits, setDigits] = useState<string[]>(emptyOtpCode);
  const [recoveryCode, setRecoveryCode] = useState("");
  const [error, setError] = useState<string | null>(null);

  const trimmed = recovery ? recoveryCode.trim() : digits.join("");
  const canSubmit = recovery
    ? trimmed.replace(/[\s-]/g, "").length === 12
    : digits.every(Boolean);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!canSubmit || challenge.isPending) return;
    setError(null);

    try {
      await challenge.mutateAsync({ code: trimmed });
      onSuccess();
    } catch (caught) {
      if (hasApiErrorCode(caught, "UNAUTHORIZED")) {
        onRestart(TWO_FACTOR_RESTART_MESSAGE);
        return;
      }
      setError(challengeErrorMessage(caught, recovery));
    }
  }

  function toggleRecovery() {
    setRecovery((value) => !value);
    setDigits(emptyOtpCode());
    setRecoveryCode("");
    setError(null);
  }

  return (
    <form noValidate onSubmit={onSubmit} className="space-y-5">
      <div>
        <h2 className="text-lg font-semibold text-black">
          Vérification en deux étapes
        </h2>
        <p className="mt-1 text-sm text-black-60">
          {recovery
            ? "Saisis l’un de tes codes de secours. Chaque code ne sert qu’une fois."
            : "Saisis le code à 6 chiffres généré par ton application d’authentification."}
        </p>
      </div>

      {error ? (
        <div
          role="alert"
          className="rounded-md border border-error px-4 py-3 text-sm text-error"
        >
          {error}
        </div>
      ) : null}

      {recovery ? (
        <FloatingInput
          label="Code de secours"
          value={recoveryCode}
          onChange={(event) =>
            setRecoveryCode(event.target.value.toUpperCase().slice(0, 16))
          }
          autoComplete="off"
          autoCapitalize="characters"
          spellCheck={false}
          required
        />
      ) : (
        <OtpCodeInput
          value={digits}
          onChange={(next) => {
            setDigits(next);
            setError(null);
          }}
        />
      )}

      <button
        type="submit"
        disabled={!canSubmit || challenge.isPending}
        aria-busy={challenge.isPending}
        className="inline-flex cursor-pointer h-12 w-full items-center justify-center rounded-md bg-primary px-6 text-md font-semibold text-white transition-colors hover:bg-primary-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-40 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-70"
      >
        {challenge.isPending ? (
          <>
            <LoadingDots />
            <span className="sr-only">Vérification en cours</span>
          </>
        ) : (
          "Vérifier"
        )}
      </button>

      <div className="flex flex-wrap items-center justify-between gap-3 text-sm">
        <button
          type="button"
          onClick={() => onRestart(null)}
          className="inline-flex min-h-11 cursor-pointer items-center gap-1 text-black-70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-40"
        >
          <ChevronLeft aria-hidden className="size-4" />
          Retour
        </button>
        <button
          type="button"
          onClick={toggleRecovery}
          className="min-h-11 cursor-pointer font-semibold text-primary transition-colors hover:text-primary-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-40"
        >
          {recovery
            ? "Utiliser l’application d’authentification"
            : "Utiliser un code de secours"}
        </button>
      </div>
    </form>
  );
}
