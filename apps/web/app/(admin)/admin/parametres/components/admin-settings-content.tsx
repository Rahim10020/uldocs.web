"use client";

import { useMutation } from "@tanstack/react-query";
import { Bell, ChevronRight, Cog, LockKeyhole, Save } from "lucide-react";
import { type FormEvent, useState } from "react";
import {
  type AdminSettings,
  FORMATS_DOCUMENT,
  type FormatDocument,
} from "shared";
import { AdminPageGuard } from "@/app/(admin)/components/admin-page-guard";
import { Breadcrumb } from "@/components/shared/breadcrumb";
import { MobileBackButton } from "@/components/shared/mobile-back-button";
import { Button } from "@/components/ui/button";
import { FloatingInput } from "@/components/ui/floating-input";
import { TEXT_FIELD_FOCUS_CLASS } from "@/components/ui/form-field";
import { PasswordInput } from "@/components/ui/password-input";
import { Toggle } from "@/components/ui/toggle";
import {
  useAdminSettings,
  useUpdateAdminSettings,
} from "@/hooks/use-admin-settings";
import { useSession } from "@/hooks/use-session";
import { changePassword } from "@/lib/api/auth";
import { routes } from "@/lib/routes";
import { cn } from "@/lib/utils";
import { AdminTwoFactorSetup } from "./admin-two-factor-setup";

const SECTIONS = [
  { id: "security", label: "Sécurité", icon: LockKeyhole },
  { id: "notifications", label: "Notifications (Admin)", icon: Bell },
  { id: "configuration", label: "Configuration", icon: Cog },
] as const;
type Section = (typeof SECTIONS)[number]["id"];

export function AdminSettingsContent() {
  const query = useAdminSettings();
  const update = useUpdateAdminSettings();
  const [section, setSection] = useState<Section>("security");
  const [mobileDetail, setMobileDetail] = useState(false);
  const [draft, setDraft] = useState<AdminSettings | null>(null);
  const settings = draft ?? query.data;

  function patch<K extends keyof AdminSettings>(
    key: K,
    value: AdminSettings[K],
  ) {
    if (!settings) return;
    setDraft({ ...settings, [key]: value });
  }

  function save() {
    if (!draft) return;
    update.mutate(draft, { onSuccess: () => setDraft(null) });
  }

  return (
    <AdminPageGuard>
      <main className="mx-auto w-full max-w-6xl px-4 py-6 sm:px-6 lg:px-8">
        <Breadcrumb
          items={[
            { label: "Admin", href: routes.admin },
            { label: "Paramètres" },
          ]}
          className="mb-5"
        />
        <h1 className="text-2xl font-bold text-black sm:text-3xl">
          Paramètres
        </h1>
        <p className="mt-2 text-sm text-black-60">
          Gère la sécurité et le fonctionnement de la plateforme.
        </p>

        {query.isPending || !settings ? (
          <div role="status" className="mt-8 space-y-3">
            <div className="h-16 animate-pulse rounded-xl bg-black-5" />
            <div className="h-64 animate-pulse rounded-xl bg-black-5" />
          </div>
        ) : (
          <div className="mt-8 grid gap-6 lg:grid-cols-[250px_minmax(0,1fr)]">
            <nav
              aria-label="Sections des paramètres"
              className={cn(
                "border rounded border-black-10 bg-white p-2",
                mobileDetail && "hidden lg:block",
              )}
            >
              {SECTIONS.map(({ id, label, icon: Icon }) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => {
                    setSection(id);
                    setMobileDetail(true);
                  }}
                  className={cn(
                    "flex min-h-14 lg:min-h-12 w-full cursor-pointer items-center gap-3 px-3 text-left text-md lg:text-sm font-medium transition-colors",
                    section === id
                      ? "text-primary"
                      : "text-black-70 hover:text-black",
                  )}
                >
                  <Icon aria-hidden className="size-5" />
                  {label}
                  <ChevronRight
                    aria-hidden
                    className="ml-auto size-6 lg:hidden"
                  />
                </button>
              ))}
            </nav>

            <section
              className={cn(
                "min-w-0 border-0 lg:border lg:border-black-10 rounded bg-white p-0 sm:p-6",
                !mobileDetail && "hidden lg:block",
              )}
            >
              <MobileBackButton
                onClick={() => setMobileDetail(false)}
                label="Retour aux sections des paramètres"
              />
              {section === "security" ? (
                <SecuritySection />
              ) : section === "notifications" ? (
                <NotificationSection
                  settings={settings}
                  onChange={(value) => patch("adminNotifications", value)}
                />
              ) : (
                <ConfigurationSection settings={settings} onChange={patch} />
              )}
              {section !== "security" ? (
                <div className="mt-8 border-t border-black-10 pt-5">
                  {update.isError ? (
                    <p role="alert" className="mb-3 text-sm text-error">
                      Impossible d&apos;enregistrer les paramètres. Réessaie.
                    </p>
                  ) : null}
                  {update.isSuccess && !draft ? (
                    <p role="status" className="mb-3 text-sm text-success">
                      Paramètres enregistrés.
                    </p>
                  ) : null}
                  <Button onClick={save} disabled={!draft || update.isPending}>
                    <Save aria-hidden className="size-4" />
                    {update.isPending ? "Enregistrement…" : "Enregistrer"}
                  </Button>
                </div>
              ) : null}
            </section>
          </div>
        )}
      </main>
    </AdminPageGuard>
  );
}

function SecuritySection() {
  const { user } = useSession();
  const passwordMutation = useMutation({ mutationFn: changePassword });
  const [passwordMessage, setPasswordMessage] = useState<string | null>(null);

  function submitPassword(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const currentPassword = String(data.get("currentPassword") ?? "");
    const newPassword = String(data.get("newPassword") ?? "");
    const confirmation = String(data.get("confirmPassword") ?? "");
    if (newPassword.length < 8 || newPassword !== confirmation) {
      setPasswordMessage(
        newPassword.length < 8
          ? "Le mot de passe doit contenir au moins 8 caractères."
          : "Les nouveaux mots de passe ne correspondent pas.",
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
    <div>
      <h2 className="text-xl font-semibold text-black">Sécurité</h2>
      <p className="mt-1 text-sm text-black-60">
        Protège l&apos;accès à ton compte administrateur.
      </p>
      <div className="mt-6 max-w-md">
        <FloatingInput
          label="Adresse email"
          type="email"
          value={user?.email ?? ""}
          readOnly
        />
        <p className="mt-2 text-sm text-black-60">
          L&apos;adresse email sert à la connexion et ne peut pas être modifiée
          ici.
        </p>
      </div>
      <div className="mt-6">
        <h3 className="font-semibold text-black">
          Authentification à deux facteurs
        </h3>
        <p className="mt-2 text-sm text-black-60">
          Renforce la sécurité de ton compte administrateur avec une application
          d&apos;authentification.
        </p>
        <div className="mt-4">
          <AdminTwoFactorSetup />
        </div>
      </div>
      <div className="mt-6">
        <h3 className="font-semibold text-black">Mot de passe</h3>
        <form onSubmit={submitPassword} className="mt-4 max-w-md space-y-4">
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
          <Button type="submit" disabled={passwordMutation.isPending}>
            {passwordMutation.isPending
              ? "Mise à jour…"
              : "Mettre à jour le mot de passe"}
          </Button>
          {passwordMessage ? (
            <p role="status" className="text-sm text-black-60">
              {passwordMessage}
            </p>
          ) : null}
        </form>
      </div>
    </div>
  );
}

function NotificationSection({
  settings,
  onChange,
}: {
  settings: AdminSettings;
  onChange: (value: AdminSettings["adminNotifications"]) => void;
}) {
  const rows = [
    [
      "newReports",
      "Nouveaux signalements",
      "Être averti lorsqu’un document est signalé.",
    ],
    [
      "newDocuments",
      "Nouveaux documents",
      "Être averti lorsqu’un document attend une validation.",
    ],
    [
      "userRegistrations",
      "Nouvelles inscriptions",
      "Être averti à chaque création de compte.",
    ],
  ] as const;
  return (
    <div>
      <h2 className="text-xl font-semibold text-black">
        Notifications (Admin)
      </h2>
      <p className="mt-1 text-sm text-black-60">
        Choisis les alertes à recevoir dans l&apos;espace d&apos;administration.
      </p>
      <div className="mt-6 divide-y divide-black-10">
        {rows.map(([key, label, description]) => (
          <div
            key={key}
            className="flex items-start justify-between gap-4 py-4"
          >
            <div>
              <p className="font-medium text-black">{label}</p>
              <p className="mt-1 text-sm text-black-60">{description}</p>
            </div>
            <Toggle
              checked={settings.adminNotifications[key]}
              label={label}
              onChange={() =>
                onChange({
                  ...settings.adminNotifications,
                  [key]: !settings.adminNotifications[key],
                })
              }
            />
          </div>
        ))}
      </div>
    </div>
  );
}

function ConfigurationSection({
  settings,
  onChange,
}: {
  settings: AdminSettings;
  onChange: <K extends keyof AdminSettings>(
    key: K,
    value: AdminSettings[K],
  ) => void;
}) {
  function toggleFormat(format: FormatDocument) {
    const next = settings.allowedFormats.includes(format)
      ? settings.allowedFormats.filter((item) => item !== format)
      : [...settings.allowedFormats, format];
    if (next.length > 0) onChange("allowedFormats", next);
  }

  return (
    <div>
      <h2 className="text-xl font-semibold text-black">Configuration</h2>
      <p className="mt-1 text-sm text-black-60">
        Réglages appliqués aux parcours du site.
      </p>
      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <label className="text-sm font-medium text-black">
          Nom de contact
          <input
            className={`mt-2 min-h-11 w-full rounded-md border border-black-20 px-3 ${TEXT_FIELD_FOCUS_CLASS}`}
            value={settings.contactName}
            onChange={(event) => onChange("contactName", event.target.value)}
          />
        </label>
        <label className="text-sm font-medium text-black">
          Email de contact
          <input
            type="email"
            className={`mt-2 min-h-11 w-full rounded-md border border-black-20 px-3 ${TEXT_FIELD_FOCUS_CLASS}`}
            value={settings.contactEmail}
            onChange={(event) => onChange("contactEmail", event.target.value)}
          />
        </label>
        <label className="text-sm font-medium text-black">
          Taille maximale d&apos;upload (Mo)
          <input
            type="number"
            min={1}
            step={1}
            className={`mt-2 min-h-11 w-full rounded-md border border-black-20 px-3 ${TEXT_FIELD_FOCUS_CLASS}`}
            value={settings.maxUploadSizeMb}
            onChange={(event) =>
              onChange("maxUploadSizeMb", Number(event.target.value))
            }
          />
        </label>
      </div>
      <fieldset className="mt-6">
        <legend className="text-sm font-semibold text-black">
          Formats acceptés
        </legend>
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          {FORMATS_DOCUMENT.map((format) => (
            <label
              key={format}
              className="flex cursor-pointer items-center gap-2 text-sm text-black-70"
            >
              <input
                type="checkbox"
                checked={settings.allowedFormats.includes(format)}
                onChange={() => toggleFormat(format)}
                className="size-4 cursor-pointer accent-black"
              />
              {format === "image" ? "Images (JPG, PNG)" : format.toUpperCase()}
            </label>
          ))}
        </div>
      </fieldset>
      <div className="mt-6 space-y-4 border-t border-black-10 pt-5">
        <Toggle
          checked={settings.registrationsEnabled}
          label="Autoriser les inscriptions"
          onChange={() =>
            onChange("registrationsEnabled", !settings.registrationsEnabled)
          }
        />
        <Toggle
          checked={settings.maintenanceMode}
          label="Activer le mode maintenance"
          onChange={() =>
            onChange("maintenanceMode", !settings.maintenanceMode)
          }
        />
        <Toggle
          checked={settings.manualDocumentValidation}
          label="Validation manuelle des documents"
          onChange={() =>
            onChange(
              "manualDocumentValidation",
              !settings.manualDocumentValidation,
            )
          }
        />
      </div>
    </div>
  );
}
