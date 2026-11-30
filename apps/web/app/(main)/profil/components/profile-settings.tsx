"use client";

import { Trash2 } from "lucide-react";
import { type FormEvent, useState } from "react";
import { ConfirmDialog } from "@/components/shared/confirm-dialog";
import { PasswordInput } from "@/components/ui/password-input";

const INITIAL_NOTIFICATIONS = {
  newDocuments: true,
  documentInteractions: true,
};

/** Préférences et sécurité du compte personnel. */
export function ProfileSettings() {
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
    const formData = new FormData(event.currentTarget);

    if (formData.get("newPassword") !== formData.get("confirmPassword")) {
      setPasswordMessage("Les nouveaux mots de passe ne correspondent pas.");
      return;
    }

    setPasswordMessage(
      "Le changement de mot de passe sera activé lorsque l’API du compte sera disponible.",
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
          <NotificationOption
            checked={notifications.newDocuments}
            label="Recevoir un email quand un nouveau document est ajouté dans ma filière."
            onChange={() => toggleNotification("newDocuments")}
          />
          <NotificationOption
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
            className="inline-flex min-h-11 w-full cursor-pointer items-center justify-center rounded-md bg-primary px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-primary-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-40 focus-visible:ring-offset-2 sm:w-auto"
          >
            Mettre à jour le mot de passe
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
        description="Cette action est définitive. La suppression du compte sera disponible lorsque l’API du compte sera prête."
        confirmLabel="Confirmer la suppression"
        tone="error"
        icon={Trash2}
        onClose={() => setDeleteOpen(false)}
        onConfirm={() => {
          setDeleteOpen(false);
          setDeleteMessage(
            "La suppression du compte n’est pas encore reliée à l’API.",
          );
        }}
      />
    </div>
  );
}

function NotificationOption({
  checked,
  label,
  onChange,
}: {
  checked: boolean;
  label: string;
  onChange: () => void;
}) {
  return (
    <label className="flex cursor-pointer items-start justify-between gap-4 text-sm leading-relaxed text-black-80 sm:text-base">
      <span>{label}</span>
      <input
        type="checkbox"
        checked={checked}
        onChange={onChange}
        className="mt-1 size-5 shrink-0 cursor-pointer accent-black"
      />
    </label>
  );
}
