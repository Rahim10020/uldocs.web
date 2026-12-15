"use client";

import {
  AlertTriangle,
  ChevronLeft,
  Clipboard,
  Download,
  LoaderCircle,
} from "lucide-react";
import Image from "next/image";
import { useRef, useState } from "react";
import type {
  AdminTwoFactorSetup as AdminTwoFactorSetupData,
  AdminTwoFactorVerifyResponse,
} from "shared";
import { Button } from "@/components/ui/button";
import { TEXT_FIELD_FOCUS_CLASS } from "@/components/ui/form-field";
import { Modal } from "@/components/ui/modal";
import {
  useAdminTwoFactorMutations,
  useAdminTwoFactorStatus,
} from "@/hooks/use-admin-two-factor";
import { AdminTwoFactorDisable } from "./admin-two-factor-disable";

type SetupStep = "qr" | "manual" | "success";

export function recoveryCodesLabel(remaining: number): string {
  if (remaining === 0) {
    return "Plus aucun code de secours. Désactive puis réactive la double authentification pour en obtenir de nouveaux.";
  }
  const count =
    remaining === 1
      ? "1 code de secours restant"
      : `${remaining} codes de secours restants`;
  return remaining <= 2
    ? `${count}. Pense à en régénérer en désactivant puis réactivant la double authentification.`
    : `${count}.`;
}

export function AdminTwoFactorSetup() {
  const status = useAdminTwoFactorStatus();
  const { setup: setupMutation, verify, cancel } = useAdminTwoFactorMutations();
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState<SetupStep>("qr");
  const [setup, setSetup] = useState<AdminTwoFactorSetupData | null>(null);
  const [verification, setVerification] =
    useState<AdminTwoFactorVerifyResponse | null>(null);
  const [code, setCode] = useState<string[]>(Array(6).fill(""));
  const [savedCodes, setSavedCodes] = useState(false);
  const [copyMessage, setCopyMessage] = useState<string | null>(null);

  function beginSetup() {
    setStep("qr");
    setSetup(null);
    setVerification(null);
    setCode(Array(6).fill(""));
    setSavedCodes(false);
    setCopyMessage(null);
    setOpen(true);
    setupMutation.mutate(undefined, {
      onSuccess: setSetup,
    });
  }

  function closeFlow() {
    if (step !== "success") {
      cancel.mutate();
    }
    setSetup(null);
    setVerification(null);
    setCode(Array(6).fill(""));
    setSavedCodes(false);
    setStep("qr");
    setOpen(false);
  }

  function verifyCode() {
    if (!setup || !code.every(Boolean)) return;
    verify.mutate(
      { setupId: setup.setupId, code: code.join("") },
      {
        onSuccess: (result) => {
          setVerification(result);
          setStep("success");
        },
      },
    );
  }

  async function copyText(value: string, successMessage: string) {
    try {
      await navigator.clipboard.writeText(value);
      setCopyMessage(successMessage);
    } catch {
      setCopyMessage("La copie a échoué. Sélectionne le texte pour le copier.");
    }
  }

  function downloadRecoveryCodes() {
    if (!verification) return;
    const file = new Blob(
      [`Codes de secours ulDocs\n\n${verification.recoveryCodes.join("\n")}\n`],
      { type: "text/plain;charset=utf-8" },
    );
    const url = URL.createObjectURL(file);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "uldocs-codes-de-secours-2fa.txt";
    anchor.click();
    URL.revokeObjectURL(url);
  }

  return (
    <>
      {status.data?.enabled ? (
        <div className="space-y-3">
          <p className="text-sm font-semibold text-success">
            Double authentification activée
          </p>
          <p className="text-sm text-black-60">
            {recoveryCodesLabel(status.data.recoveryCodesRemaining)}
          </p>
          <AdminTwoFactorDisable />
        </div>
      ) : (
        <Button onClick={beginSetup} disabled={status.isPending}>
          Activer la double authentification
        </Button>
      )}
      <Modal
        open={open}
        onClose={closeFlow}
        title={
          step === "success"
            ? "2FA activée avec succès !"
            : "Configurer la double authentification"
        }
        closeLabel="Fermer"
        dismissible={step !== "success" || savedCodes}
        className="sm:max-w-2xl sm:rounded-none sm:border sm:border-black-70 sm:shadow-none"
      >
        {step === "success" && verification ? (
          <RecoveryCodesStep
            codes={verification.recoveryCodes}
            saved={savedCodes}
            copyMessage={copyMessage}
            onSavedChange={setSavedCodes}
            onCopy={() =>
              void copyText(
                verification.recoveryCodes.join("\n"),
                "Codes copiés.",
              )
            }
            onDownload={downloadRecoveryCodes}
            onClose={closeFlow}
          />
        ) : step === "manual" ? (
          <ManualKeyStep
            setup={setup}
            code={code}
            error={verify.error !== null}
            errorMessage={
              verify.error
                ? "Le code est invalide ou expiré. Vérifie le code dans ton application."
                : null
            }
            isVerifying={verify.isPending}
            copyMessage={copyMessage}
            onCodeChange={(nextCode) => {
              setCode(nextCode);
              verify.reset();
            }}
            onCopy={() =>
              setup &&
              void copyText(
                setup.manualKey,
                "Clé copiée dans le presse-papiers.",
              )
            }
            onBack={() => setStep("qr")}
            onVerify={verifyCode}
          />
        ) : (
          <QrCodeStep
            setup={setup}
            code={code}
            isLoading={setupMutation.isPending}
            setupError={setupMutation.error !== null}
            error={verify.error !== null}
            isVerifying={verify.isPending}
            onCodeChange={(nextCode) => {
              setCode(nextCode);
              verify.reset();
            }}
            onManual={() => setStep("manual")}
            onVerify={verifyCode}
            onCancel={closeFlow}
            onRetry={beginSetup}
          />
        )}
      </Modal>
    </>
  );
}

function QrCodeStep({
  setup,
  code,
  isLoading,
  setupError,
  error,
  isVerifying,
  onCodeChange,
  onManual,
  onVerify,
  onCancel,
  onRetry,
}: {
  setup: AdminTwoFactorSetupData | null;
  code: string[];
  isLoading: boolean;
  setupError: boolean;
  error: boolean;
  isVerifying: boolean;
  onCodeChange: (code: string[]) => void;
  onManual: () => void;
  onVerify: () => void;
  onCancel: () => void;
  onRetry: () => void;
}) {
  return (
    <div className="mx-auto max-w-md pb-1">
      {setupError ? (
        <div role="alert" className="py-12 text-center">
          <p className="text-sm text-error">
            Impossible de démarrer la configuration 2FA.
          </p>
          <Button className="mt-4" onClick={onRetry}>
            Réessayer
          </Button>
        </div>
      ) : (
        <>
          <ol className="space-y-5 text-sm text-black">
            <li className="grid grid-cols-[1.5rem_1fr] gap-2">
              <span>1.</span>
              <span>
                Télécharge une application comme Google Authenticator sur ton
                téléphone.
              </span>
            </li>
            <li className="grid grid-cols-[1.5rem_1fr] gap-2">
              <span>2.</span>
              <span>Scanne ce QR code avec l&apos;application :</span>
            </li>
          </ol>
          <div className="mt-5 flex min-h-48 items-center justify-center">
            {isLoading || !setup ? (
              <LoaderCircle
                aria-label="Génération du QR code"
                className="size-8 animate-spin text-primary"
              />
            ) : (
              <Image
                src={setup.qrCodeImageUrl}
                alt="QR code de configuration de la double authentification"
                width={200}
                height={200}
                unoptimized
                className="size-48 object-contain"
              />
            )}
          </div>
          <div className="mx-auto mt-4 max-w-sm text-sm">
            <p>Tu es sur ton téléphone ? Tu ne peux pas scanner ce code ?</p>
            <button
              type="button"
              onClick={onManual}
              disabled={!setup}
              className="mt-3 cursor-pointer text-left font-medium text-black underline underline-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
            >
              Saisir la clé manuellement
            </button>
          </div>
          <div className="mt-6">
            <p className="mb-3 text-sm text-black">
              3. Saisis le code à 6 chiffres généré :
            </p>
            <OtpCodeInput value={code} onChange={onCodeChange} />
            {error ? (
              <p role="alert" className="mt-3 text-sm text-error">
                Le code est invalide ou expiré. Vérifie le code dans ton
                application.
              </p>
            ) : null}
          </div>
          <div className="mt-7 flex justify-center gap-3">
            <Button
              onClick={onVerify}
              disabled={!setup || !code.every(Boolean) || isVerifying}
              className="h-12 min-w-0 flex-1 rounded-md px-2 text-sm sm:min-w-48 sm:flex-none sm:px-6 sm:text-base"
            >
              {isVerifying ? "Vérification…" : "Vérifier et activer"}
            </Button>
            <Button
              variant="secondary"
              onClick={onCancel}
              className="h-12 min-w-0 flex-1 rounded-md px-2 text-sm sm:min-w-32 sm:flex-none sm:px-6 sm:text-base"
            >
              Annuler
            </Button>
          </div>
        </>
      )}
    </div>
  );
}

function ManualKeyStep({
  setup,
  code,
  error,
  errorMessage,
  isVerifying,
  copyMessage,
  onCodeChange,
  onCopy,
  onBack,
  onVerify,
}: {
  setup: AdminTwoFactorSetupData | null;
  code: string[];
  error: boolean;
  errorMessage: string | null;
  isVerifying: boolean;
  copyMessage: string | null;
  onCodeChange: (code: string[]) => void;
  onCopy: () => void;
  onBack: () => void;
  onVerify: () => void;
}) {
  return (
    <div className="mx-auto max-w-md pb-1">
      <ol className="space-y-5 text-sm text-black">
        <li className="grid grid-cols-[1.5rem_1fr] gap-2">
          <span>1.</span>
          <span>
            Télécharge une application comme Google Authenticator sur ton
            téléphone.
          </span>
        </li>
        <li className="grid grid-cols-[1.5rem_1fr] gap-2">
          <span>2.</span>
          <span>
            Choisis « Saisir une clé de configuration » (ou « Entrer une clé »
            selon l&apos;application).
          </span>
        </li>
        <li className="grid grid-cols-[1.5rem_1fr] gap-2">
          <span>3.</span>
          <span>Copie et colle cette clé :</span>
        </li>
      </ol>
      <div className="mt-4 rounded-3xl border border-black-30 px-5 py-8 text-center">
        {setup ? (
          <code className="break-all text-base font-semibold tracking-wider text-black">
            {setup.manualKey}
          </code>
        ) : (
          <LoaderCircle
            aria-label="Chargement de la clé"
            className="mx-auto size-6 animate-spin text-primary"
          />
        )}
      </div>
      <button
        type="button"
        onClick={onCopy}
        disabled={!setup}
        className="mt-4 inline-flex cursor-pointer items-center gap-2 text-sm font-medium text-black underline underline-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
      >
        <Clipboard aria-hidden className="size-4" />
        Copier la clé
      </button>
      {copyMessage ? (
        <p role="status" className="mt-2 text-sm text-black-60">
          {copyMessage}
        </p>
      ) : null}
      <div className="mt-6">
        <p className="mb-3 text-sm text-black">
          4. Saisis le code à 6 chiffres généré :
        </p>
        <OtpCodeInput value={code} onChange={onCodeChange} />
        {error && errorMessage ? (
          <p role="alert" className="mt-3 text-sm text-error">
            {errorMessage}
          </p>
        ) : null}
      </div>
      <div className="mt-7 flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex min-h-11 shrink-0 cursor-pointer items-center gap-1 text-xs text-black-70 sm:gap-2 sm:text-sm"
        >
          <ChevronLeft aria-hidden className="size-4 shrink-0" />
          Revenir au QR code
        </button>
        <Button
          onClick={onVerify}
          disabled={!setup || !code.every(Boolean) || isVerifying}
          className="h-12 min-w-0 rounded-md px-3 text-sm sm:min-w-48 sm:px-6 sm:text-base"
        >
          {isVerifying ? "Vérification…" : "Vérifier et activer"}
        </Button>
      </div>
    </div>
  );
}

function RecoveryCodesStep({
  codes,
  saved,
  copyMessage,
  onSavedChange,
  onCopy,
  onDownload,
  onClose,
}: {
  codes: string[];
  saved: boolean;
  copyMessage: string | null;
  onSavedChange: (saved: boolean) => void;
  onCopy: () => void;
  onDownload: () => void;
  onClose: () => void;
}) {
  return (
    <div className="mx-auto max-w-md pb-1">
      <div className="flex gap-3 text-sm text-black">
        <AlertTriangle aria-hidden className="mt-0.5 size-5 shrink-0" />
        <p>
          <strong>IMPORTANT :</strong> Sauvegarde ces codes de secours. Ils te
          permettront de te connecter si tu perds ton téléphone. Chaque code ne
          peut être utilisé qu&apos;une seule fois.
        </p>
      </div>
      <ol className="mt-8 grid grid-cols-2 gap-x-3 gap-y-4 sm:gap-x-8">
        {codes.map((recoveryCode, index) => (
          <li key={recoveryCode} className="flex gap-2 text-sm text-black">
            <span>{index + 1}.</span>
            <code>{recoveryCode}</code>
          </li>
        ))}
      </ol>
      <div className="mt-8 flex gap-2 sm:gap-3">
        <Button
          variant="secondary"
          onClick={onCopy}
          className="h-11 min-w-0 flex-1 whitespace-nowrap rounded-md px-2 text-xs sm:px-4 sm:text-sm"
        >
          <Clipboard aria-hidden className="size-4" />
          Copier les codes
        </Button>
        <Button
          variant="secondary"
          onClick={onDownload}
          className="h-11 min-w-0 flex-1 whitespace-nowrap rounded-md px-2 text-xs sm:px-4 sm:text-sm"
        >
          <Download aria-hidden className="size-4" />
          Télécharger en .txt
        </Button>
      </div>
      {copyMessage ? (
        <p role="status" className="mt-2 text-sm text-black-60">
          {copyMessage}
        </p>
      ) : null}
      <label className="mt-8 flex cursor-pointer items-center gap-3 text-sm text-black">
        <input
          type="checkbox"
          checked={saved}
          onChange={(event) => onSavedChange(event.target.checked)}
          className="size-5 cursor-pointer accent-primary"
        />
        J&apos;ai sauvegardé mes codes.
      </label>
      <div className="mt-6 flex gap-3">
        <Button
          onClick={onClose}
          disabled={!saved}
          className="h-12 min-w-0 flex-1 rounded-md px-2 text-xs sm:min-w-48 sm:text-sm"
        >
          Valider et fermer
        </Button>
        <Button
          variant="secondary"
          onClick={onClose}
          disabled={!saved}
          className="h-12 min-w-0 flex-1 rounded-md px-2 text-sm sm:hidden"
        >
          Annuler
        </Button>
      </div>
    </div>
  );
}

function OtpCodeInput({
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
