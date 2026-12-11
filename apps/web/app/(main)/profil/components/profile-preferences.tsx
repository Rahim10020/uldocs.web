"use client";

import type { UpdateUserPreferencesPayload } from "shared";
import { AuthSelect } from "@/components/ui/auth-select";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Toggle } from "@/components/ui/toggle";
import {
  useUpdateUserPreferences,
  useUserPreferences,
} from "@/hooks/use-user-preferences";
import { isLangue, LANGUE_OPTIONS } from "@/lib/user";
import { cn } from "@/lib/utils";

/** Langue et notifications du compte, persistées via l'API. */
export function ProfilePreferences({ userId }: { userId: number | undefined }) {
  const preferencesQuery = useUserPreferences(userId);
  const updateMutation = useUpdateUserPreferences(userId);
  const preferences = preferencesQuery.data;

  function save(payload: UpdateUserPreferencesPayload) {
    updateMutation.mutate(payload);
  }

  if (preferencesQuery.isError) {
    return (
      <section aria-labelledby="profile-preferences-title">
        <h2
          id="profile-preferences-title"
          className="text-xl font-semibold text-black"
        >
          Préférences
        </h2>
        <div className="mt-4 max-w-md">
          <p role="alert" className="text-sm text-black-70">
            Impossible de charger tes préférences.
          </p>
          <Button
            variant="secondary"
            size="sm"
            className="mt-3"
            onClick={() => void preferencesQuery.refetch()}
            disabled={preferencesQuery.isFetching}
          >
            {preferencesQuery.isFetching ? "Chargement…" : "Réessayer"}
          </Button>
        </div>
      </section>
    );
  }

  if (!preferences) {
    return (
      <div className="max-w-3xl space-y-12">
        <section aria-labelledby="profile-language-title">
          <h2
            id="profile-language-title"
            className="text-xl font-semibold text-black"
          >
            Langue
          </h2>
          <Skeleton className="mt-4 h-12 w-full max-w-md" />
        </section>
        <section aria-labelledby="profile-notifications-title">
          <h2
            id="profile-notifications-title"
            className="text-xl font-semibold text-black"
          >
            Notifications
          </h2>
          <div className="mt-4 space-y-4">
            <Skeleton className="h-6 w-full" />
            <Skeleton className="h-6 w-full" />
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="max-w-3xl space-y-12">
      <section aria-labelledby="profile-language-title">
        <h2
          id="profile-language-title"
          className="text-xl font-semibold text-black"
        >
          Langue
        </h2>
        <p className="mt-1 text-sm text-black-60">
          L’interface est disponible en français uniquement pour le moment.
        </p>
        <div className="mt-4 max-w-md">
          <AuthSelect
            label="Langue du compte"
            value={preferences.langue}
            options={LANGUE_OPTIONS}
            onChange={(value) => {
              if (isLangue(value) && value !== preferences.langue) {
                save({ langue: value });
              }
            }}
            placeholder="Choisir une langue"
            disabled={updateMutation.isPending}
          />
        </div>
      </section>

      <section aria-labelledby="profile-notifications-title">
        <h2
          id="profile-notifications-title"
          className="text-xl font-semibold text-black"
        >
          Notifications
        </h2>
        <div className="mt-4 space-y-4">
          <Toggle
            checked={preferences.notifications.newDocuments}
            label="Recevoir un email quand un nouveau document est ajouté dans ma filière."
            disabled={updateMutation.isPending}
            onChange={(checked) =>
              save({ notifications: { newDocuments: checked } })
            }
          />
          <Toggle
            checked={preferences.notifications.documentInteractions}
            label="Recevoir un email quand quelqu’un commente ou note mes documents."
            disabled={updateMutation.isPending}
            onChange={(checked) =>
              save({ notifications: { documentInteractions: checked } })
            }
          />
        </div>
        <p
          role={updateMutation.isError ? "alert" : "status"}
          aria-live="polite"
          className={cn(
            "mt-3 text-sm",
            updateMutation.isError ? "text-error" : "text-black-60",
          )}
        >
          {updateMutation.isPending
            ? "Enregistrement…"
            : updateMutation.isError
              ? "Impossible d’enregistrer tes préférences."
              : updateMutation.isSuccess
                ? "Préférences enregistrées."
                : ""}
        </p>
      </section>
    </div>
  );
}
