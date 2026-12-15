"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import type {
  LoginPayload,
  TwoFactorChallengePayload,
  Utilisateur,
} from "shared";
import {
  completeTwoFactorLogin,
  isTwoFactorChallenge,
  login,
} from "@/lib/api/auth";
import { queryKeys } from "@/lib/query-keys";

function useSignedIn() {
  const queryClient = useQueryClient();

  return (user: Utilisateur) => {
    queryClient.setQueryData(queryKeys.auth.me, user);
    void queryClient.invalidateQueries({
      queryKey: queryKeys.documents.all,
    });
  };
}

/** Connexion par mot de passe ; un administrateur avec 2FA reçoit un défi. */
export function useLogin() {
  const signedIn = useSignedIn();

  return useMutation({
    mutationFn: (payload: LoginPayload) => login(payload),
    onSuccess: (result) => {
      if (!isTwoFactorChallenge(result)) {
        signedIn(result);
      }
    },
  });
}

/** Seconde étape de la connexion d'un administrateur (code 2FA). */
export function useTwoFactorLogin() {
  const signedIn = useSignedIn();

  return useMutation({
    mutationFn: (payload: TwoFactorChallengePayload) =>
      completeTwoFactorLogin(payload),
    onSuccess: signedIn,
  });
}
