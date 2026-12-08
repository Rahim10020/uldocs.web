"use client";

import {
  ArrowDownLeft,
  ArrowUp,
  CircleUserRound,
  ExternalLink,
  Power,
  ShieldAlert,
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { AdminUserActionDialog } from "@/app/(admin)/admin/utilisateurs/components/admin-user-action-dialog";
import { Button, ButtonLink } from "@/components/ui/button";
import { useAcademicTree } from "@/hooks/use-academic-tree";
import { useAdminUser } from "@/hooks/use-admin-user";
import { useAdminUserUpdate } from "@/hooks/use-admin-user-update";
import { useSession } from "@/hooks/use-session";
import type { AdminUserActionKind } from "@/lib/admin-users";
import { ApiError } from "@/lib/api/errors";
import {
  STATUT_DOCUMENT_LABELS,
  TYPE_DOCUMENT_LABELS,
} from "@/lib/document-labels";
import { formatNumber } from "@/lib/format";
import { routes } from "@/lib/routes";
import { getFullRoleLabel, STATUT_UTILISATEUR_LABELS } from "@/lib/user";

const HISTORY_LABELS: Record<string, string> = {
  utilisateur_averti: "Avertissement",
  utilisateur_suspendu: "Compte suspendu",
  utilisateur_reactive: "Compte réactivé",
  utilisateur_banni: "Compte banni",
  role_modifie: "Rôle modifié",
  signalement_traite: "Signalement traité",
};

export function AdminUserDetailContent({ userId }: { userId: number }) {
  const { data, isPending, isError, error, refetch } = useAdminUser(userId);
  const academicTree = useAcademicTree();
  const { user: currentUser } = useSession();
  const updateMutation = useAdminUserUpdate();
  const [pendingAction, setPendingAction] =
    useState<AdminUserActionKind | null>(null);

  if (isPending) {
    return <DetailLoading />;
  }

  if (isError || !data) {
    const isMissing = error instanceof ApiError && error.status === 404;

    return (
      <main className="mx-auto max-w-2xl px-4 py-10">
        <h1 className="text-xl font-semibold text-black">
          {isMissing ? "Utilisateur introuvable" : "Fiche indisponible"}
        </h1>
        <p className="mt-2 text-sm text-black-60">
          {isMissing
            ? "Ce compte n’existe pas ou n’est plus disponible."
            : "Une erreur empêche le chargement de cette fiche."}
        </p>
        {!isMissing ? (
          <Button className="mt-5" onClick={() => void refetch()}>
            Réessayer
          </Button>
        ) : null}
      </main>
    );
  }

  const {
    utilisateur: account,
    statistiques,
    historiqueModeration,
    documentsRecents,
  } = data;
  const faculty = academicTree.data?.find(
    (item) => item.id === account.faculteId,
  );
  const filiere = faculty?.filieres.find(
    (item) => item.id === account.filiereId,
  );
  const protectedAccount =
    account.id === currentUser?.id || account.role === "admin";
  const actions: AdminUserActionKind[] =
    account.statut === "actif"
      ? [
          ...(account.role === "etudiant" ? ["promote" as const] : []),
          "suspend",
          "ban",
        ]
      : account.statut === "suspendu"
        ? ["reactivate", "ban"]
        : [];
  const actionError =
    updateMutation.error instanceof Error ? updateMutation.error.message : null;

  async function confirmAction(raison: string) {
    if (!pendingAction) return;

    const payload =
      pendingAction === "promote"
        ? ({ role: "moderateur", raison } as const)
        : ({
            statut:
              pendingAction === "suspend"
                ? "suspendu"
                : pendingAction === "reactivate"
                  ? "actif"
                  : "supprime",
            raison,
          } as const);

    await updateMutation.mutateAsync({ id: account.id, payload });
  }

  return (
    <>
      <main className="mx-auto max-w-2xl px-4 pb-28 pt-8 sm:pt-10">
        <section aria-labelledby="user-detail-name" className="text-black">
          <h1
            id="user-detail-name"
            className="flex items-center gap-2 text-xl font-semibold"
          >
            <CircleUserRound aria-hidden className="size-7 shrink-0" />
            <span>{account.nom}</span>
          </h1>

          <div className="mt-8 space-y-1 text-sm">
            <p>Statut : {STATUT_UTILISATEUR_LABELS[account.statut]}</p>
          </div>

          <div className="mt-8 space-y-1 text-sm">
            <p>{account.email}</p>
            <p>{faculty?.nom ?? "Faculté non renseignée"}</p>
            <p>{filiere?.nom ?? "Filière non renseignée"}</p>
          </div>

          <section aria-labelledby="user-stats-title" className="mt-8">
            <h2 id="user-stats-title" className="font-semibold">
              Statistiques
            </h2>
            <ul className="mt-1 space-y-1 text-sm">
              <li>- {formatNumber(statistiques.documents)} documents</li>
              <li>
                - {formatNumber(statistiques.telechargements)} téléchargements
              </li>
              <li>
                - {formatNumber(statistiques.signalementsRecus)} signalements
                reçus
              </li>
            </ul>
          </section>

          <section aria-labelledby="user-private-title" className="mt-8">
            <h2 id="user-private-title" className="font-semibold">
              Informations privées et sécurité
            </h2>
            <ul className="mt-1 space-y-1 text-sm">
              <li>Rôle actuel : {getFullRoleLabel(account.role)}</li>
              <li>Inscrit le : {formatDateTime(account.dateInscription)}</li>
              <li>
                Dernière connexion :{" "}
                {account.derniereConnexion
                  ? formatDateTime(account.derniereConnexion)
                  : "Jamais connecté"}
              </li>
              <li>Email vérifié : {account.emailVerifie ? "Oui" : "Non"}</li>
            </ul>
          </section>

          <section aria-labelledby="user-moderation-title" className="mt-8">
            <h2
              id="user-moderation-title"
              className="flex items-center gap-2 font-semibold"
            >
              <ShieldAlert aria-hidden className="size-4" />
              Historique de modération
            </h2>
            {historiqueModeration.length ? (
              <ul className="mt-1 space-y-1 text-sm">
                {historiqueModeration.map((entry) => (
                  <li key={entry.id}>
                    - {formatShortDate(entry.dateAction)} :{" "}
                    {entry.details ||
                      HISTORY_LABELS[entry.action] ||
                      entry.action}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-1 text-sm">Aucun historique de modération.</p>
            )}
          </section>

          <section aria-labelledby="user-documents-title" className="mt-8">
            <h2 id="user-documents-title" className="font-semibold">
              Documents récents
            </h2>
            {documentsRecents.length ? (
              <ul className="mt-1 space-y-1 text-sm">
                {documentsRecents.map((document) => (
                  <li key={document.id}>
                    -{" "}
                    <Link
                      href={routes.document(document.id)}
                      className="underline underline-offset-2"
                    >
                      {document.titre} ({TYPE_DOCUMENT_LABELS[document.type]} ·{" "}
                      {STATUT_DOCUMENT_LABELS[document.statut]})
                    </Link>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-1 text-sm">Aucun document récent.</p>
            )}
          </section>
        </section>
      </main>

      {actions.length ? (
        <aside className="pointer-events-none fixed inset-x-0 bottom-4 z-50 flex justify-center px-3">
          <div className="pointer-events-auto flex max-w-full flex-wrap items-center justify-center gap-1 rounded-md bg-white p-2 shadow-md">
            {actions.map((action, index) => (
              <div
                key={action}
                className={index > 0 ? "border-l border-black-80 pl-1" : ""}
              >
                <Button
                  disabled={protectedAccount || updateMutation.isPending}
                  onClick={() => setPendingAction(action)}
                  className={actionColor(action)}
                  size="sm"
                >
                  {action === "promote" ? (
                    <ArrowUp aria-hidden className="size-4" />
                  ) : action === "suspend" ? (
                    <ArrowDownLeft aria-hidden className="size-4" />
                  ) : action === "ban" ? (
                    <Power aria-hidden className="size-4" />
                  ) : (
                    <Power aria-hidden className="size-4" />
                  )}
                  {actionLabel(action)}
                </Button>
              </div>
            ))}
            <div className="border-l border-black-80 pl-1">
              <ButtonLink
                href={routes.profileById(account.id)}
                variant="ghost"
                size="sm"
                aria-label="Voir le profil public"
                title="Voir le profil public"
                className="size-7 px-0"
              >
                <ExternalLink aria-hidden className="size-4" />
              </ButtonLink>
            </div>
          </div>
        </aside>
      ) : null}

      {pendingAction ? (
        <AdminUserActionDialog
          userName={account.nom}
          action={pendingAction}
          errorMessage={actionError}
          isPending={updateMutation.isPending}
          onConfirm={confirmAction}
          onClose={() => setPendingAction(null)}
        />
      ) : null}
    </>
  );
}

function actionColor(action: AdminUserActionKind): string {
  switch (action) {
    case "promote":
    case "reactivate":
      return "bg-success text-white hover:opacity-90";
    case "suspend":
      return "bg-warning text-white hover:opacity-90";
    case "ban":
      return "bg-error text-white hover:opacity-90";
  }
}

function actionLabel(action: AdminUserActionKind): string {
  switch (action) {
    case "promote":
      return "Promouvoir modérateur";
    case "suspend":
      return "Suspendre";
    case "reactivate":
      return "Réactiver";
    case "ban":
      return "Bannir définitivement";
  }
}

function formatDateTime(value: string): string {
  return new Intl.DateTimeFormat("fr-FR", {
    day: "numeric",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(value));
}

function formatShortDate(value: string): string {
  return new Intl.DateTimeFormat("fr-FR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  }).format(new Date(value));
}

function DetailLoading() {
  return (
    <main
      aria-label="Chargement de la fiche utilisateur"
      className="mx-auto max-w-2xl animate-pulse px-4 pb-28 pt-10"
    >
      <div className="h-6 w-48 rounded bg-black-10" />
      <div className="mt-8 h-3 w-32 rounded bg-black-5" />
      <div className="mt-8 h-24 rounded bg-black-5" />
      <div className="mt-8 h-32 rounded bg-black-5" />
      <div className="mt-8 h-20 rounded bg-black-5" />
    </main>
  );
}
