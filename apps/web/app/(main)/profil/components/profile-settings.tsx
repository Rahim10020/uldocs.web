"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Trash2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { type FormEvent, useState } from "react";
import { ConfirmDialog } from "@/components/shared/confirm-dialog";
import { FloatingInput } from "@/components/ui/floating-input";
import { PasswordInput } from "@/components/ui/password-input";
import { Toggle } from "@/components/ui/toggle";
import { useSession } from "@/hooks/use-session";
import { changePassword, deleteMyAccount } from "@/lib/api/auth";
import { ApiError } from "@/lib/api/errors";
import { queryKeys } from "@/lib/query-keys";
import { routes } from "@/lib/routes";

const INITIAL_NOTIFICATIONS = {
  newDocuments: true,
  documentInteractions: true,
};

/** Préférences et sécurité du compte personnel. */
export function ProfileSettings() {
  const { user } = useSession();
  const queryClient = useQueryClient();
  const router = useRouter();
  const passwordMutation = useMutation({ mutationFn: changePassword });
  const deleteMutation = useMutation({
    mutationFn: deleteMyAccount,
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: queryKeys.auth.me });
      router.replace(routes.login);
    },
  });
  const [notifications, setNotifications] = useState(INITIAL_NOTIFICATIONS);
  const [notificationMessage, setNotificationMessage] = useState<string | null>(
    null,
  );
  const [passwordMessage, setPasswordMessage] = useState<string | null>(null);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [deleteMessage, setDeleteMessage] = useState<string | null>(null);

  function toggleNotification(key: keyof typeof notifications) {
    setNotifications((current) => ({ ...current, [key]: !current[key] }));
    setNotificationMessage(
      "Les préférences seront enregistrées lorsque l’API du compte sera disponible.",
    );
  }

  function handlePasswordSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);

    if (formData.get("newPassword") !== formData.get("confirmPassword")) {
      setPasswordMessage("Les nouveaux mots de passe ne correspondent pas.");
      return;
    }

    const currentPassword = String(formData.get("currentPassword") ?? "");
    const newPassword = String(formData.get("newPassword") ?? "");
    if (newPassword.length < 8) {
      setPasswordMessage(
        "Le nouveau mot de passe doit contenir au moins 8 caractères.",
      );
      return;
    }
    setPasswordMessage(null);
    passwordMutation.mutate(
      { currentPassword, newPassword },
      {
        onSuccess: () => {
          form.reset();
          setPasswordMessage("Mot de passe mis à jour.");
        },
        onError: () =>
          setPasswordMessage(
            "Impossible de mettre à jour le mot de passe. Vérifie ton mot de passe actuel.",
          ),
      },
    );
  }

  return (
    <div className="max-w-3xl space-y-12">
      <section aria-labelledby="profile-notifications-title">
        <h2
          id="profile-notifications-title"
          className="text-xl font-semibold text-black"
        >
          Notifications
        </h2>
        <div className="mt-4 space-y-4">
          <Toggle
            checked={notifications.newDocuments}
            label="Recevoir un email quand un nouveau document est ajouté dans ma filière."
            onChange={() => toggleNotification("newDocuments")}
          />
          <Toggle
            checked={notifications.documentInteractions}
            label="Recevoir un email quand quelqu’un commente ou note mes documents."
            onChange={() => toggleNotification("documentInteractions")}
          />
        </div>
        {notificationMessage ? (
          <p role="status" className="mt-3 text-sm text-black-60">
            {notificationMessage}
          </p>
        ) : null}
      </section>

      <section aria-labelledby="profile-security-title">
        <h2
          id="profile-security-title"
          className="text-xl font-semibold text-black"
        >
          Sécurité
        </h2>
        <div className="mt-4 max-w-md">
          <FloatingInput
            label="Adresse email"
            type="email"
            value={user?.email ?? ""}
            readOnly
          />
          <p className="mt-2 text-sm text-black-60">
            L’adresse email sert à la connexion et ne peut pas être modifiée
            ici.
          </p>
        </div>
        <form
          className="mt-4 max-w-md space-y-4"
          onSubmit={handlePasswordSubmit}
        >
          <PasswordInput
            label="Mot de passe actuel"
            name="currentPassword"
            autoComplete="current-password"
            required
          />
          <PasswordInput
            label="Nouveau mot de passe"
            name="newPassword"
            autoComplete="new-password"
            required
          />
          <PasswordInput
            label="Confirmer le nouveau mot de passe"
            name="confirmPassword"
            autoComplete="new-password"
            required
          />
          <button
            type="submit"
            disabled={passwordMutation.isPending}
            className="inline-flex min-h-11 w-full cursor-pointer items-center justify-center rounded-md bg-primary px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-primary-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-40 focus-visible:ring-offset-2 sm:w-auto"
          >
            {passwordMutation.isPending
              ? "Mise à jour…"
              : "Mettre à jour le mot de passe"}
          </button>
          {passwordMessage ? (
            <p role="status" className="text-sm text-black-60">
              {passwordMessage}
            </p>
          ) : null}
        </form>
      </section>

      <section aria-labelledby="profile-danger-title" className="pb-4">
        <h2
          id="profile-danger-title"
          className="text-xl font-semibold text-black"
        >
          Zone de danger
        </h2>
        <div className="mt-4">
          <h3 className="font-semibold text-error">Supprimer mon compte</h3>
          <p className="mt-2 max-w-md text-sm leading-relaxed text-black-70">
            La suppression de ton compte est définitive. Tous tes documents
            seront retirés de la plateforme.
          </p>
          <button
            type="button"
            onClick={() => {
              setDeleteMessage(null);
              setDeleteOpen(true);
            }}
            className="mt-4 inline-flex min-h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-md bg-error px-5 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-40 focus-visible:ring-offset-2 sm:w-auto"
          >
            <Trash2 aria-hidden className="size-4" />
            Supprimer mon compte
          </button>
          {deleteMessage ? (
            <p role="status" className="mt-3 text-sm text-black-60">
              {deleteMessage}
            </p>
          ) : null}
        </div>
      </section>

      <ConfirmDialog
        open={deleteOpen}
        title="Supprimer ton compte ?"
        description="Cette action est définitive. Tu seras déconnecté. Le dernier administrateur actif ne peut pas supprimer son compte."
        confirmLabel="Confirmer la suppression"
        tone="error"
        icon={Trash2}
        isPending={deleteMutation.isPending}
        pendingLabel="Suppression…"
        errorMessage={
          deleteMutation.error ? "La suppression n’a pas abouti." : null
        }
        onClose={() => setDeleteOpen(false)}
        onConfirm={() => {
          deleteMutation.mutate(undefined, {
            onSuccess: () => setDeleteOpen(false),
            onError: (error) => {
              setDeleteOpen(false);
              setDeleteMessage(
                error instanceof ApiError && error.status === 409
                  ? "Le dernier compte administrateur actif ne peut pas être supprimé."
                  : "Impossible de supprimer le compte. Réessaie.",
              );
            },
          });
        }}
      />
    </div>
  );
}
