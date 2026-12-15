"use client";

import { useState } from "react";
import { AdminUserActionDialog } from "@/app/(admin)/admin/utilisateurs/components/admin-user-action-dialog";
import { Button } from "@/components/ui/button";
import { useAcademicTree } from "@/hooks/use-academic-tree";
import { useAdminUser } from "@/hooks/use-admin-user";
import {
  useAdminUserTwoFactorReset,
  useAdminUserUpdate,
} from "@/hooks/use-admin-user-update";
import { useSession } from "@/hooks/use-session";
import {
  type AdminUserActionKind,
  canResetTwoFactor,
  getAdminUserActions,
  getAdminUserUpdatePayload,
} from "@/lib/admin-users";
import { ApiError, hasApiErrorCode } from "@/lib/api/errors";
import { AdminUserDesktopActionBar } from "./admin-user-desktop-action-bar";
import { AdminUserDetailIdentity } from "./admin-user-detail-identity";
import { AdminUserDetailSkeleton } from "./admin-user-detail-skeleton";
import { AdminUserDetailStatistics } from "./admin-user-detail-statistics";
import { AdminUserMobileActionRail } from "./admin-user-mobile-action-rail";
import { AdminUserModerationHistory } from "./admin-user-moderation-history";
import { AdminUserPrivateInformation } from "./admin-user-private-information";
import { AdminUserRecentDocuments } from "./admin-user-recent-documents";

export function AdminUserDetailContent({ userId }: { userId: number }) {
  const { data, isPending, isError, error, refetch } = useAdminUser(userId);
  const academicTree = useAcademicTree();
  const { user: currentUser } = useSession();
  const updateMutation = useAdminUserUpdate();
  const resetMutation = useAdminUserTwoFactorReset();
  const [pendingAction, setPendingAction] =
    useState<AdminUserActionKind | null>(null);

  if (isPending) {
    return <AdminUserDetailSkeleton />;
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
    utilisateur: user,
    statistiques,
    historiqueModeration,
    documentsRecents,
    deuxFacteursActive,
  } = data;
  const faculty = academicTree.data?.find((item) => item.id === user.faculteId);
  const filiere = faculty?.filieres.find((item) => item.id === user.filiereId);
  const protectedAccount = user.id === currentUser?.id || user.role === "admin";
  const actions: AdminUserActionKind[] = [
    ...getAdminUserActions(user.role, user.statut),
    ...(canResetTwoFactor(user.id, currentUser?.id, deuxFacteursActive)
      ? (["reset_2fa"] as const)
      : []),
  ];
  const isMutating = updateMutation.isPending || resetMutation.isPending;

  async function confirmAction(raison: string) {
    if (!pendingAction) return;

    if (pendingAction === "reset_2fa") {
      await resetMutation.mutateAsync({ id: user.id, raison });
      return;
    }

    await updateMutation.mutateAsync({
      id: user.id,
      payload: getAdminUserUpdatePayload(pendingAction, raison),
    });
  }

  function dialogErrorMessage(): string | null {
    if (pendingAction === "reset_2fa") {
      if (!resetMutation.error) return null;
      return hasApiErrorCode(resetMutation.error, "CONFLICT")
        ? "La double authentification de ce compte n’est plus active."
        : "Impossible de réinitialiser la double authentification pour le moment.";
    }

    return updateMutation.error instanceof Error
      ? updateMutation.error.message
      : null;
  }

  function closeDialog() {
    setPendingAction(null);
    resetMutation.reset();
  }

  return (
    <>
      <main className="mx-auto max-w-2xl px-4 pb-32 pr-16 pt-8 sm:px-4 sm:pt-10">
        <AdminUserDetailIdentity
          user={user}
          facultyName={faculty?.nom ?? null}
          filiereName={filiere?.nom ?? null}
        />
        <AdminUserDetailStatistics statistics={statistiques} />
        <AdminUserPrivateInformation user={user} />
        <AdminUserModerationHistory entries={historiqueModeration} />
        <AdminUserRecentDocuments documents={documentsRecents} />
      </main>

      <AdminUserDesktopActionBar
        userId={user.id}
        actions={actions}
        protectedAccount={protectedAccount}
        isPending={isMutating}
        onAction={setPendingAction}
      />
      <AdminUserMobileActionRail
        userId={user.id}
        userName={user.nom}
        actions={actions}
        protectedAccount={protectedAccount}
        isPending={isMutating}
        onAction={setPendingAction}
      />

      {pendingAction ? (
        <AdminUserActionDialog
          userName={user.nom}
          action={pendingAction}
          errorMessage={dialogErrorMessage()}
          isPending={isMutating}
          onConfirm={confirmAction}
          onClose={closeDialog}
        />
      ) : null}
    </>
  );
}
