"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2 } from "lucide-react";
import { useId, useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { useSession } from "@/hooks/use-session";
import { useSubmitProblemReport } from "@/hooks/use-support";
import {
  PROBLEM_DETAILS_MAX_LENGTH,
  PROBLEM_DOCUMENT_URL_MAX_LENGTH,
  PROBLEM_EMAIL_MAX_LENGTH,
  type ProblemReportFormOutput,
  type ProblemReportFormValues,
  problemReportSchema,
  SUJET_PROBLEME_OPTIONS,
  toProblemReportPayload,
} from "@/lib/support";
import { cn } from "@/lib/utils";

type ProblemReportFormProps = {
  /** Prévenu après l'envoi réussi, pour adapter le titre de la modale. */
  onSubmittedChange?: (submitted: boolean) => void;
  /** Ferme la modale (bouton Annuler et écran de succès). */
  onDone?: () => void;
};

/** Formulaire partagé par la modale et la page « Signaler un problème ». */
export function ProblemReportForm({
  onSubmittedChange,
  onDone,
}: ProblemReportFormProps) {
  const detailsId = useId();
  const emailId = useId();
  const documentUrlId = useId();
  const [submitted, setSubmitted] = useState(false);
  const [website, setWebsite] = useState("");
  const { user } = useSession();
  const mutation = useSubmitProblemReport();
  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors },
  } = useForm<ProblemReportFormValues, unknown, ProblemReportFormOutput>({
    resolver: zodResolver(problemReportSchema),
    defaultValues: {
      sujet: "",
      details: "",
      email: "",
      documentUrl: "",
    },
  });

  const selectedSujet = useWatch({ control, name: "sujet" });

  const onSubmit = handleSubmit(async (values) => {
    if (website.trim() !== "") {
      setSubmitted(true);
      onSubmittedChange?.(true);
      return;
    }

    try {
      await mutation.mutateAsync(toProblemReportPayload(values, Boolean(user)));
      setSubmitted(true);
      onSubmittedChange?.(true);
    } catch {
      // L'erreur est exposée par `mutation.isError`.
    }
  });

  function reportAnotherProblem() {
    setSubmitted(false);
    onSubmittedChange?.(false);
    mutation.reset();
    reset();
  }

  if (submitted) {
    return (
      <div className="py-2 text-center sm:py-4">
        <span
          aria-hidden
          className="mx-auto flex size-14 items-center justify-center text-primary"
        >
          <CheckCircle2 className="size-7" />
        </span>
        <h3 className="mt-4 text-xl font-bold text-black">Merci !</h3>
        <p className="mt-2 text-sm leading-relaxed text-black-60">
          Ton signalement a bien été envoyé. Notre équipe va l&apos;examiner.
        </p>
        <Button
          type="button"
          onClick={onDone ?? reportAnotherProblem}
          className="mt-6 w-full sm:w-auto"
        >
          {onDone ? "Fermer" : "Envoyer un autre signalement"}
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-6" noValidate>
      <div aria-hidden className="hidden">
        <label htmlFor={`${detailsId}-website`}>Site web</label>
        <input
          id={`${detailsId}-website`}
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(event) => setWebsite(event.target.value)}
        />
      </div>

      <fieldset>
        <legend className="text-sm font-semibold text-black">Sujet*</legend>
        <div className="mt-3 space-y-3">
          {SUJET_PROBLEME_OPTIONS.map((option) => {
            const selected = selectedSujet === option.value;

            return (
              <label
                key={option.value}
                className="flex w-fit cursor-pointer items-center gap-3 rounded-sm text-sm text-black"
              >
                <input
                  type="radio"
                  value={option.value}
                  {...register("sujet")}
                  className="sr-only"
                />
                <span
                  aria-hidden
                  className={cn(
                    "flex size-5 shrink-0 items-center justify-center rounded-full border-2 transition-colors",
                    selected ? "border-black" : "border-black-40",
                  )}
                >
                  {selected ? (
                    <span className="size-2.5 rounded-full bg-black" />
                  ) : null}
                </span>
                {option.label}
              </label>
            );
          })}
        </div>
        {errors.sujet ? (
          <p role="alert" className="mt-2 text-sm text-error">
            {errors.sujet.message}
          </p>
        ) : null}
      </fieldset>

      {selectedSujet === "document" ? (
        <div>
          <label
            htmlFor={documentUrlId}
            className="text-sm font-semibold text-black"
          >
            Lien du document*
          </label>
          <input
            id={documentUrlId}
            type="url"
            maxLength={PROBLEM_DOCUMENT_URL_MAX_LENGTH}
            placeholder="https://uldocs.tg/documents/…"
            className="mt-2 w-full rounded-md border border-black-20 bg-transparent px-3 py-2 text-sm text-black placeholder:text-black-40 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary-20"
            {...register("documentUrl")}
          />
          {errors.documentUrl ? (
            <p role="alert" className="mt-1 text-xs text-error">
              {errors.documentUrl.message}
            </p>
          ) : null}
        </div>
      ) : null}

      <div>
        <label htmlFor={detailsId} className="text-sm font-semibold text-black">
          Détails du problème*
        </label>
        <textarea
          id={detailsId}
          rows={5}
          maxLength={PROBLEM_DETAILS_MAX_LENGTH}
          placeholder="Décris ce qui se passe…"
          className="mt-2 w-full resize-none rounded-md border border-black-20 bg-transparent px-3 py-2 text-sm text-black placeholder:text-black-40 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary-20"
          {...register("details")}
        />
        {errors.details ? (
          <p role="alert" className="mt-1 text-xs text-error">
            {errors.details.message}
          </p>
        ) : (
          <p className="mt-1 text-xs text-black-50">
            Entre 20 et {PROBLEM_DETAILS_MAX_LENGTH} caractères.
          </p>
        )}
      </div>

      {!user ? (
        <div>
          <label htmlFor={emailId} className="text-sm font-semibold text-black">
            Email (optionnel)
          </label>
          <input
            id={emailId}
            type="email"
            maxLength={PROBLEM_EMAIL_MAX_LENGTH}
            autoComplete="email"
            placeholder="toi@exemple.com"
            className="mt-2 w-full rounded-md border border-black-20 bg-transparent px-3 py-2 text-sm text-black placeholder:text-black-40 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary-20"
            {...register("email")}
          />
          {errors.email ? (
            <p role="alert" className="mt-1 text-xs text-error">
              {errors.email.message}
            </p>
          ) : (
            <p className="mt-1 text-xs text-black-50">
              Pour te recontacter si besoin.
            </p>
          )}
        </div>
      ) : null}

      {mutation.isError ? (
        <p role="alert" className="text-sm text-error">
          {mutation.error instanceof Error
            ? mutation.error.message
            : "Impossible d’envoyer le signalement pour le moment."}
        </p>
      ) : null}

      <div className="flex justify-center gap-3 pt-1">
        <Button
          type="submit"
          disabled={mutation.isPending}
          className="h-11 min-w-0 flex-1 rounded-md sm:min-w-32 sm:flex-none"
        >
          {mutation.isPending ? "Envoi…" : "Envoyer le signalement"}
        </Button>
        {onDone ? (
          <Button
            type="button"
            variant="secondary"
            onClick={onDone}
            disabled={mutation.isPending}
            className="h-11 min-w-0 flex-1 rounded-md sm:min-w-32 sm:flex-none"
          >
            Annuler
          </Button>
        ) : null}
      </div>
    </form>
  );
}
