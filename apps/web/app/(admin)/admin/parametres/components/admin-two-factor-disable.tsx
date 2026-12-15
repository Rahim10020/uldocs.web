"use client";

import { type FormEvent, useState } from "react";
import { Button } from "@/components/ui/button";
import { FloatingInput } from "@/components/ui/floating-input";
import { Modal } from "@/components/ui/modal";
import { emptyOtpCode, OtpCodeInput } from "@/components/ui/otp-code-input";
import { PasswordInput } from "@/components/ui/password-input";
import { useAdminTwoFactorMutations } from "@/hooks/use-admin-two-factor";
import { hasApiErrorCode, RATE_LIMITED_MESSAGE } from "@/lib/api/errors";

function disableErrorMessage(error: unknown): string {
  if (hasApiErrorCode(error, "VALIDATION_ERROR")) {
    return "Le mot de passe ou le code est incorrect (un code ne sert qu’une fois).";
  }

  if (hasApiErrorCode(error, "CONFLICT")) {
    return "La double authentification est déjà désactivée.";
  }

  if (hasApiErrorCode(error, "RATE_LIMITED")) {
    return RATE_LIMITED_MESSAGE;
  }

  return "Impossible de désactiver la double authentification pour le moment.";
}

/**
 * Désactivation de la 2FA, dans le style du parcours d'activation : mot de
 * passe, puis code à six chiffres (ou code de secours).
 */
export function AdminTwoFactorDisable() {
  const { disable } = useAdminTwoFactorMutations();
  const [open, setOpen] = useState(false);
  const [password, setPassword] = useState("");
  const [recovery, setRecovery] = useState(false);
  const [digits, setDigits] = useState<string[]>(emptyOtpCode);
  const [recoveryCode, setRecoveryCode] = useState("");
  const [error, setError] = useState<string | null>(null);

  const code = recovery ? recoveryCode.trim() : digits.join("");
  const codeComplete = recovery
    ? code.replace(/[\s-]/g, "").length === 12
    : digits.every(Boolean);
  const canSubmit = Boolean(password) && codeComplete && !disable.isPending;

  function close() {
    setOpen(false);
    setPassword("");
    setRecovery(false);
    setDigits(emptyOtpCode());
    setRecoveryCode("");
    setError(null);
    disable.reset();
  }

  function toggleRecovery() {
    setRecovery((value) => !value);
    setDigits(emptyOtpCode());
    setRecoveryCode("");
    setError(null);
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!canSubmit) return;
    setError(null);

    try {
      await disable.mutateAsync({ motDePasse: password, code });
      close();
    } catch (caught) {
      setError(disableErrorMessage(caught));
    }
  }

  return (
    <>
      <Button variant="secondary" onClick={() => setOpen(true)}>
        Désactiver la double authentification
      </Button>
      <Modal
        open={open}
        onClose={close}
        title="Désactiver la double authentification"
        closeLabel="Fermer"
        className="sm:max-w-2xl sm:rounded-none sm:border sm:border-black-70 sm:shadow-none"
      >
        <form noValidate onSubmit={onSubmit} className="mx-auto max-w-md pb-1">
          <p className="text-sm text-black">
            Ton compte ne sera plus protégé que par ton mot de passe. Tes codes
            de secours actuels ne fonctionneront plus.
          </p>
          <ol className="mt-5 space-y-5 text-sm text-black">
            <li className="grid grid-cols-[1.5rem_1fr] gap-2">
              <span>1.</span>
              <span>Confirme ton mot de passe :</span>
            </li>
          </ol>
          <div className="mt-3">
            <PasswordInput
              label="Mot de passe"
              autoComplete="current-password"
              value={password}
              onChange={(event) => {
                setPassword(event.target.value);
                setError(null);
              }}
              required
            />
          </div>
          <div className="mt-6">
            <p className="mb-3 text-sm text-black">
              {recovery
                ? "2. Saisis l’un de tes codes de secours :"
                : "2. Saisis le code à 6 chiffres généré :"}
            </p>
            {recovery ? (
              <FloatingInput
                label="Code de secours"
                value={recoveryCode}
                onChange={(event) => {
                  setRecoveryCode(
                    event.target.value.toUpperCase().slice(0, 16),
                  );
                  setError(null);
                }}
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
              type="button"
              onClick={toggleRecovery}
              className="mt-4 cursor-pointer text-left text-sm font-medium text-black underline underline-offset-2"
            >
              {recovery
                ? "Utiliser l’application d’authentification"
                : "Utiliser un code de secours"}
            </button>
            {error ? (
              <p role="alert" className="mt-3 text-sm text-error">
                {error}
              </p>
            ) : null}
          </div>
          <div className="mt-7 flex justify-center gap-3">
            <Button
              type="submit"
              disabled={!canSubmit}
              className="h-12 min-w-0 flex-1 rounded-md px-2 text-sm sm:min-w-48 sm:flex-none sm:px-6 sm:text-base"
            >
              {disable.isPending ? "Désactivation…" : "Désactiver"}
            </Button>
            <Button
              variant="secondary"
              onClick={close}
              className="h-12 min-w-0 flex-1 rounded-md px-2 text-sm sm:min-w-32 sm:flex-none sm:px-6 sm:text-base"
            >
              Annuler
            </Button>
          </div>
        </form>
      </Modal>
    </>
  );
}
