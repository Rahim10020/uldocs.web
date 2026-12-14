"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { AuthDialog } from "@/app/(auth)/components/auth-dialog";
import { AuthLink } from "@/app/(auth)/components/auth-link";
import { LoadingDots } from "@/components/ui/loading-dots";
import { PasswordInput } from "@/components/ui/password-input";
import { useResetPassword } from "@/hooks/use-reset-password";
import { hasApiErrorCode, RATE_LIMITED_MESSAGE } from "@/lib/api/errors";
import {
  type ResetPasswordFormValues,
  resetPasswordSchema,
} from "@/lib/auth-schemas";
import { routes } from "@/lib/routes";

type Stage = "form" | "invalid" | "done";

const PRIMARY_LINK_CLASS =
  "inline-flex h-12 w-full items-center justify-center rounded-md bg-primary px-6 text-md font-semibold text-white transition-colors hover:bg-primary-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-40 focus-visible:ring-offset-2";

const STAGE_COPY: Record<Stage, { title: string; description: string }> = {
  form: {
    title: "Choisir un nouveau mot de passe",
    description:
      "Choisis un nouveau mot de passe d’au moins 8 caractères. Tu devras ensuite te reconnecter.",
  },
  invalid: {
    title: "Lien expiré",
    description:
      "Un lien de réinitialisation est valable 1 heure et ne sert qu’une seule fois.",
  },
  done: {
    title: "Mot de passe modifié",
    description:
      "Ton mot de passe a été modifié. Connecte-toi avec ton nouveau mot de passe.",
  },
};

/** Page ouverte depuis le lien reçu par email (`?token=…`). */
export function ResetPasswordScreen({ token }: { token: string | null }) {
  const router = useRouter();
  const resetMutation = useResetPassword();
  const [stage, setStage] = useState<Stage>(token ? "form" : "invalid");
  const [apiError, setApiError] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ResetPasswordFormValues>({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: { motDePasse: "", confirmation: "" },
    mode: "onSubmit",
  });

  const isLoading = isSubmitting || resetMutation.isPending;

  async function onSubmit(values: ResetPasswordFormValues) {
    if (!token) {
      setStage("invalid");
      return;
    }

    setApiError(null);

    try {
      await resetMutation.mutateAsync({ token, motDePasse: values.motDePasse });
      setStage("done");
    } catch (error) {
      if (hasApiErrorCode(error, "VALIDATION_ERROR")) {
        setStage("invalid");
        return;
      }

      setApiError(
        hasApiErrorCode(error, "RATE_LIMITED")
          ? RATE_LIMITED_MESSAGE
          : "Impossible d’enregistrer le mot de passe pour le moment. Réessaie.",
      );
    }
  }

  const copy = STAGE_COPY[stage];

  return (
    <AuthDialog
      title={copy.title}
      description={copy.description}
      image
      onClose={() => router.push(routes.home)}
    >
      {stage === "invalid" ? (
        <div className="space-y-5">
          <div
            role="alert"
            className="rounded-md border border-error px-4 py-3 text-sm text-error"
          >
            Ce lien est invalide ou a expiré.
          </div>
          <AuthLink
            href={routes.forgotPassword}
            mode="page"
            className={PRIMARY_LINK_CLASS}
          >
            Demander un nouveau lien
          </AuthLink>
        </div>
      ) : null}

      {stage === "done" ? (
        <AuthLink
          href={routes.login}
          mode="page"
          className={PRIMARY_LINK_CLASS}
        >
          Se connecter
        </AuthLink>
      ) : null}

      {stage === "form" ? (
        <form
          noValidate
          onSubmit={handleSubmit(onSubmit)}
          className="space-y-5"
        >
          {apiError ? (
            <div
              role="alert"
              className="rounded-md border border-error px-4 py-3 text-sm text-error"
            >
              {apiError}
            </div>
          ) : null}

          <PasswordInput
            label="Nouveau mot de passe"
            autoComplete="new-password"
            required
            error={errors.motDePasse?.message}
            {...register("motDePasse")}
          />

          <PasswordInput
            label="Confirmation du mot de passe"
            autoComplete="new-password"
            required
            error={errors.confirmation?.message}
            {...register("confirmation")}
          />

          <button
            type="submit"
            disabled={isLoading}
            aria-busy={isLoading}
            className="inline-flex h-12 w-full cursor-pointer items-center justify-center rounded-md bg-primary px-6 text-md font-semibold text-white transition-colors hover:bg-primary-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-40 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-70"
          >
            {isLoading ? (
              <>
                <LoadingDots />
                <span className="sr-only">Enregistrement en cours</span>
              </>
            ) : (
              "Enregistrer le mot de passe"
            )}
          </button>
        </form>
      ) : null}
    </AuthDialog>
  );
}
