"use client";

import { type FormEvent, useState } from "react";
import { Button } from "@/components/ui/button";
import { FloatingInput } from "@/components/ui/floating-input";
import { Modal } from "@/components/ui/modal";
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

/** Désactivation de la 2FA : mot de passe et code (application ou secours). */
export function AdminTwoFactorDisable() {
  const { disable } = useAdminTwoFactorMutations();
  const [open, setOpen] = useState(false);
  const [password, setPassword] = useState("");
  const [code, setCode] = useState("");
  const [error, setError] = useState<string | null>(null);

  function close() {
    setOpen(false);
    setPassword("");
    setCode("");
    setError(null);
    disable.reset();
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!password || !code.trim() || disable.isPending) return;
    setError(null);

    try {
      await disable.mutateAsync({ motDePasse: password, code: code.trim() });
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
        description="Ton compte ne sera plus protégé que par ton mot de passe. Tes codes de secours actuels ne fonctionneront plus."
        closeLabel="Fermer"
      >
        <form noValidate onSubmit={onSubmit} className="space-y-4 pb-1">
          {error ? (
            <p
              role="alert"
              className="rounded-md border border-error px-4 py-3 text-sm text-error"
            >
              {error}
            </p>
          ) : null}
          <PasswordInput
            label="Mot de passe"
            autoComplete="current-password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            required
          />
          <FloatingInput
            label="Code de l’application ou code de secours"
            autoComplete="one-time-code"
            spellCheck={false}
            value={code}
            onChange={(event) => setCode(event.target.value.slice(0, 32))}
            required
          />
          <div className="flex justify-end gap-3 pt-2">
            <Button variant="secondary" onClick={close}>
              Annuler
            </Button>
            <Button
              type="submit"
              disabled={!password || !code.trim() || disable.isPending}
            >
              {disable.isPending ? "Désactivation…" : "Désactiver"}
            </Button>
          </div>
        </form>
      </Modal>
    </>
  );
}
