"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, ChevronRight, Upload, X } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { FormField, formControlClass } from "@/components/ui/form-field";
import { useSubmitCopyrightReport } from "@/hooks/use-copyright-report";
import { useSession } from "@/hooks/use-session";
import {
  buildCopyrightReportFormData,
  COPYRIGHT_MESSAGE_MAX_LENGTH,
  COPYRIGHT_PROOF_ACCEPT,
  COPYRIGHT_PROOF_MAX_LABEL,
  type CopyrightReportFormOutput,
  type CopyrightReportFormValues,
  copyrightReportSchema,
  validateCopyrightProof,
} from "@/lib/copyright";
import { fileSizeInKiloOctets } from "@/lib/document-upload";
import { formatFileSize } from "@/lib/format";
import { cn } from "@/lib/utils";

export type CopyrightReportStep = 1 | 2 | "success";

type CopyrightReportFlowProps = {
  step: CopyrightReportStep;
  onStepChange: (step: CopyrightReportStep) => void;
  /** Document prérempli quand la demande est lancée depuis sa fiche. */
  initialDocument?: {
    title: string;
    url: string;
  };
  /** Ferme la modale après succès. Absent sur la page. */
  onDone?: () => void;
  /** Annule la demande depuis l'étape 2. */
  onCancel?: () => void;
};

/** Parcours en deux étapes de la demande de retrait pour droit d'auteur. */
export function CopyrightReportFlow({
  step,
  onStepChange,
  initialDocument,
  onDone,
  onCancel,
}: CopyrightReportFlowProps) {
  const nomId = useId();
  const emailId = useId();
  const documentUrlId = useId();
  const titreId = useId();
  const messageId = useId();
  const { user } = useSession();
  const mutation = useSubmitCopyrightReport();
  const [proof, setProof] = useState<File | null>(null);
  const [proofError, setProofError] = useState<string | null>(null);
  const [dragActive, setDragActive] = useState(false);
  const prefilledRef = useRef(false);
  const {
    register,
    handleSubmit,
    trigger,
    reset,
    watch,
    formState: { errors },
  } = useForm<CopyrightReportFormValues, unknown, CopyrightReportFormOutput>({
    resolver: zodResolver(copyrightReportSchema),
    defaultValues: {
      nomComplet: "",
      email: "",
      documentUrl: "",
      titreDocument: "",
      message: "",
      certification: false,
    },
  });

  const documentUrl = watch("documentUrl");

  useEffect(() => {
    if (prefilledRef.current || !user) {
      return;
    }

    reset({
      nomComplet: user.nom,
      email: user.email,
      documentUrl: initialDocument?.url ?? "",
      titreDocument: initialDocument?.title ?? "",
      message: "",
      certification: false,
    });
    prefilledRef.current = true;
  }, [initialDocument, user, reset]);

  async function continueToStepTwo() {
    const valid = await trigger(["nomComplet", "email", "documentUrl"]);

    if (valid) {
      onStepChange(2);
    }
  }

  function handleProofChange(file: File | null) {
    if (!file) {
      setProof(null);
      setProofError(null);
      return;
    }

    const error = validateCopyrightProof(file);

    if (error) {
      setProof(null);
      setProofError(error);
      return;
    }

    setProof(file);
    setProofError(null);
  }

  const onSubmit = handleSubmit(async (values) => {
    try {
      await mutation.mutateAsync(buildCopyrightReportFormData(values, proof));
      onStepChange("success");
    } catch {
      // L'erreur est exposée par `mutation.isError`.
    }
  });

  function resetFlow() {
    mutation.reset();
    reset({
      nomComplet: user?.nom ?? "",
      email: user?.email ?? "",
      documentUrl: initialDocument?.url ?? "",
      titreDocument: initialDocument?.title ?? "",
      message: "",
      certification: false,
    });
    setProof(null);
    setProofError(null);
    onStepChange(1);
  }

  if (step === "success") {
    return (
      <div className="py-2 text-center sm:py-4">
        <span
          aria-hidden
          className="mx-auto flex size-14 items-center justify-center text-primary"
        >
          <CheckCircle2 className="size-7" />
        </span>
        <p className="mt-4 text-sm leading-relaxed text-black-60">
          Ta demande a bien été reçue. Nous la traiterons sous 48 h.
        </p>
        <Button
          type="button"
          onClick={onDone ?? resetFlow}
          className="mt-6 w-full sm:w-auto"
        >
          {onDone ? "Fermer" : "Envoyer une autre demande"}
        </Button>
      </div>
    );
  }

  if (step === 1) {
    return (
      <form
        key="copyright-step-1"
        onSubmit={(event) => {
          event.preventDefault();
          void continueToStepTwo();
        }}
        className="space-y-5"
        noValidate
      >
        <p className="text-sm leading-relaxed text-black-60">
          Si tu es l’auteur d’un document (cours, mémoire, etc.) ou son
          représentant légal, et que tu n’as pas autorisé sa diffusion sur UL
          Docs, remplis ce formulaire. Nous traiterons ta demande sous 48 h.
        </p>

        <FormField
          id={nomId}
          label="Nom complet"
          required
          error={errors.nomComplet?.message}
        >
          <input
            id={nomId}
            type="text"
            autoComplete="name"
            className={formControlClass}
            {...register("nomComplet")}
          />
        </FormField>

        <FormField
          id={emailId}
          label="Adresse email"
          required
          error={errors.email?.message}
        >
          <input
            id={emailId}
            type="email"
            autoComplete="email"
            className={formControlClass}
            {...register("email")}
          />
        </FormField>

        <FormField
          id={documentUrlId}
          label="Lien du document concerné (URL de la page)"
          required
          error={errors.documentUrl?.message}
        >
          <input
            id={documentUrlId}
            type="url"
            inputMode="url"
            placeholder="https://uldocs.com/documents/…"
            className={formControlClass}
            {...register("documentUrl")}
          />
        </FormField>

        <Button type="submit" className="h-11 w-full rounded-md">
          Continuer
          <ChevronRight aria-hidden className="size-5" />
        </Button>

        <p className="text-center text-sm text-black-60">Étape 1/2</p>
      </form>
    );
  }

  return (
    <form
      key="copyright-step-2"
      onSubmit={onSubmit}
      className="space-y-5"
      noValidate
    >
      <p className="text-sm leading-relaxed text-black-60">
        Lien du document concerné :{" "}
        <span className="break-all text-black">{documentUrl}</span>
      </p>

      <FormField
        id={titreId}
        label="Titre du document"
        required
        error={errors.titreDocument?.message}
      >
        <input
          id={titreId}
          type="text"
          className={formControlClass}
          {...register("titreDocument")}
        />
      </FormField>

      <div>
        <p className="text-sm font-semibold text-black">
          Preuve de propriété (Optionnel mais recommandé)
        </p>
        <div
          className={cn(
            "relative mt-2 rounded-xl border-2 border-dashed px-4 py-6 text-center transition-colors",
            dragActive
              ? "border-primary bg-primary-5"
              : "border-black-80 bg-primary-5",
          )}
        >
          {proof ? (
            <div className="flex flex-col items-center gap-1">
              <p className="wrap-break-word text-sm font-semibold text-black">
                {proof.name}
              </p>
              <p className="text-xs text-black-60">
                {formatFileSize(fileSizeInKiloOctets(proof.size))}
              </p>
              <button
                type="button"
                onClick={() => handleProofChange(null)}
                className="relative z-30 mt-1 inline-flex cursor-pointer items-center gap-1 text-xs font-semibold text-error hover:underline"
              >
                <X aria-hidden className="size-3" />
                Retirer
              </button>
            </div>
          ) : (
            <div className="flex flex-col items-center gap-2 text-black-60">
              <Upload aria-hidden className="size-5" />
              <p className="text-sm">
                Upload de fichier : contrat, capture d&apos;écran de l&apos;ENT
              </p>
              <p className="text-xs text-black-50">
                PDF, JPG ou PNG · {COPYRIGHT_PROOF_MAX_LABEL} max
              </p>
            </div>
          )}

          <input
            type="file"
            accept={COPYRIGHT_PROOF_ACCEPT}
            aria-label="Ajouter une preuve de propriété"
            className="absolute inset-0 z-20 size-full cursor-pointer opacity-0"
            onDragOver={(event) => {
              event.preventDefault();
              setDragActive(true);
            }}
            onDragLeave={() => setDragActive(false)}
            onDrop={(event) => {
              event.preventDefault();
              setDragActive(false);
              const file = event.dataTransfer.files[0];
              if (file) {
                handleProofChange(file);
              }
            }}
            onChange={(event) => {
              const file = event.target.files?.[0] ?? null;
              handleProofChange(file);
              event.target.value = "";
            }}
          />
        </div>
        {proofError ? (
          <p role="alert" className="mt-1 text-xs text-error">
            {proofError}
          </p>
        ) : null}
      </div>

      <FormField
        id={messageId}
        label="Message"
        required
        error={errors.message?.message}
        hint={`Entre 20 et ${COPYRIGHT_MESSAGE_MAX_LENGTH} caractères.`}
      >
        <textarea
          id={messageId}
          rows={5}
          maxLength={COPYRIGHT_MESSAGE_MAX_LENGTH}
          placeholder="Explique brièvement en quoi tu es l’auteur et pourquoi tu demandes le retrait."
          className={cn(formControlClass, "resize-none")}
          {...register("message")}
        />
      </FormField>

      <div>
        <label className="flex cursor-pointer items-start gap-3">
          <input
            type="checkbox"
            className="mt-0.5 size-5 shrink-0 cursor-pointer accent-primary"
            {...register("certification")}
          />
          <span className="text-sm leading-relaxed text-black-70">
            Je certifie sur l&apos;honneur être l&apos;auteur ou le représentant
            légal de cette œuvre.
          </span>
        </label>
        {errors.certification ? (
          <p role="alert" className="mt-2 text-xs text-error">
            {errors.certification.message}
          </p>
        ) : null}
      </div>

      {mutation.isError ? (
        <p role="alert" className="text-sm text-error">
          {mutation.error instanceof Error
            ? mutation.error.message
            : "Impossible d’envoyer la demande pour le moment."}
        </p>
      ) : null}

      <div className="flex flex-col gap-3 sm:flex-row">
        <Button
          type="submit"
          disabled={mutation.isPending}
          className="h-11 w-full flex-none sm:flex-1"
        >
          {mutation.isPending ? "Envoi…" : "Envoyer ma demande de retrait"}
        </Button>
        <Button
          type="button"
          variant="secondary"
          onClick={onCancel ?? (() => onStepChange(1))}
          disabled={mutation.isPending}
          className="h-11 w-full flex-none sm:flex-1"
        >
          Annuler
        </Button>
      </div>

      <p className="text-center text-sm text-black-60">Étape 2/2</p>
    </form>
  );
}
