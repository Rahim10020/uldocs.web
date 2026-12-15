"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { AuthLink } from "@/app/(auth)/components/auth-link";
import { TwoFactorLoginStep } from "@/app/(auth)/components/two-factor-login-step";
import { FloatingInput } from "@/components/ui/floating-input";
import { LoadingDots } from "@/components/ui/loading-dots";
import { PasswordInput } from "@/components/ui/password-input";
import { useLogin } from "@/hooks/use-login";
import { isTwoFactorChallenge } from "@/lib/api/auth";
import { hasApiErrorCode, RATE_LIMITED_MESSAGE } from "@/lib/api/errors";
import { type LoginFormValues, loginSchema } from "@/lib/auth-schemas";
import { withNextPath } from "@/lib/next-path";
import { routes } from "@/lib/routes";
import type { AuthMode } from "@/types/auth";

function loginErrorMessage(error: unknown): string {
  if (hasApiErrorCode(error, "UNAUTHORIZED")) {
    return "Email ou mot de passe incorrect.";
  }

  if (hasApiErrorCode(error, "FORBIDDEN")) {
    return "Ce compte est suspendu. Contacte l’équipe UL Docs si tu penses qu’il s’agit d’une erreur.";
  }

  if (hasApiErrorCode(error, "RATE_LIMITED")) {
    return RATE_LIMITED_MESSAGE;
  }

  return "Impossible de te connecter pour le moment. Réessaie.";
}

export function LoginForm({
  onSuccess,
  mode,
  nextPath,
}: {
  onSuccess: () => void;
  mode: AuthMode;
  nextPath: string | null;
}) {
  const loginMutation = useLogin();
  const [apiError, setApiError] = useState<string | null>(null);
  const [twoFactorStep, setTwoFactorStep] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      motDePasse: "",
    },
    mode: "onSubmit",
  });

  const isLoading = isSubmitting || loginMutation.isPending;

  async function onSubmit(values: LoginFormValues) {
    setApiError(null);

    try {
      const result = await loginMutation.mutateAsync(values);
      if (isTwoFactorChallenge(result)) {
        setTwoFactorStep(true);
        return;
      }
      onSuccess();
    } catch (error) {
      setApiError(loginErrorMessage(error));
    }
  }

  if (twoFactorStep) {
    return (
      <TwoFactorLoginStep
        onSuccess={onSuccess}
        onRestart={(message) => {
          setTwoFactorStep(false);
          setApiError(message);
        }}
      />
    );
  }

  return (
    <form noValidate onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      {apiError ? (
        <div
          role="alert"
          className="rounded-md border border-error px-4 py-3 text-sm text-error"
        >
          {apiError}
        </div>
      ) : null}

      <FloatingInput
        label="Adresse e-mail"
        type="email"
        autoComplete="email"
        required
        error={errors.email?.message}
        {...register("email")}
      />

      <div>
        <PasswordInput
          label="Mot de passe"
          autoComplete="current-password"
          required
          error={errors.motDePasse?.message}
          {...register("motDePasse")}
        />
        <div className="mt-2 text-right">
          <AuthLink
            href={withNextPath(routes.forgotPassword, nextPath)}
            mode={mode}
            className="text-sm font-semibold text-primary transition-colors hover:text-primary-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-40"
          >
            Mot de passe oublié ?
          </AuthLink>
        </div>
      </div>

      <button
        type="submit"
        disabled={isLoading}
        aria-busy={isLoading}
        className="inline-flex cursor-pointer h-12 w-full items-center justify-center rounded-md bg-primary px-6 text-md font-semibold text-white transition-colors hover:bg-primary-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-40 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-70"
      >
        {isLoading ? (
          <>
            <LoadingDots />
            <span className="sr-only">Connexion en cours</span>
          </>
        ) : (
          "Se connecter"
        )}
      </button>

      <p className="text-center text-sm text-black-60">
        Pas encore de compte ?{" "}
        <AuthLink
          href={withNextPath(routes.register, nextPath)}
          mode={mode}
          className="font-semibold text-primary transition-colors hover:text-primary-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-40"
        >
          S&apos;inscrire
        </AuthLink>
      </p>
    </form>
  );
}
