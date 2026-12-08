"use client";

import { useState } from "react";
import { AdminUserActionDialog } from "@/app/(admin)/admin/utilisateurs/components/admin-user-action-dialog";
import { Button } from "@/components/ui/button";
import { useAcademicTree } from "@/hooks/use-academic-tree";
import { useAdminUser } from "@/hooks/use-admin-user";
import { useAdminUserUpdate } from "@/hooks/use-admin-user-update";
import { useSession } from "@/hooks/use-session";
import {
  type AdminUserActionKind,
  getAdminUserActions,
} from "@/lib/admin-users";
import { ApiError } from "@/lib/api/errors";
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
  } = data;
  const faculty = academicTree.data?.find((item) => item.id === user.faculteId);
  const filiere = faculty?.filieres.find((item) => item.id === user.filiereId);
  const protectedAccount = user.id === currentUser?.id || user.role === "admin";
  const actions = getAdminUserActions(user.role, user.statut);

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

    await updateMutation.mutateAsync({ id: user.id, payload });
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
        isPending={updateMutation.isPending}
        onAction={setPendingAction}
      />
      <AdminUserMobileActionRail
        userId={user.id}
        userName={user.nom}
        actions={actions}
        protectedAccount={protectedAccount}
        isPending={updateMutation.isPending}
        onAction={setPendingAction}
      />

      {pendingAction ? (
        <AdminUserActionDialog
          userName={user.nom}
          action={pendingAction}
          errorMessage={
            updateMutation.error instanceof Error
              ? updateMutation.error.message
              : null
          }
          isPending={updateMutation.isPending}
          onConfirm={confirmAction}
          onClose={() => setPendingAction(null)}
        />
      ) : null}
    </>
  );
}
