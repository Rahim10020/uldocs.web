"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import type {
  AdminFaculteBulkDeletePayload,
  AdminFaculteBulkDeleteResult,
  AdminFaculteCreatePayload,
  AdminFaculteUpdatePayload,
  AdminFiliereCreatePayload,
  AdminFiliereUpdatePayload,
  AdminNiveauCreatePayload,
  AdminNiveauUpdatePayload,
  AdminSemestreCreatePayload,
  AdminSemestreUpdatePayload,
  AdminUeCreatePayload,
  AdminUeUpdatePayload,
} from "shared";
import {
  bulkDeleteAdminFacultes,
  createAdminFaculte,
  createAdminFiliere,
  createAdminNiveau,
  createAdminSemestre,
  createAdminUe,
  deleteAdminFaculte,
  deleteAdminFiliere,
  deleteAdminNiveau,
  deleteAdminSemestre,
  deleteAdminUe,
  updateAdminFaculte,
  updateAdminFiliere,
  updateAdminNiveau,
  updateAdminSemestre,
  updateAdminUe,
} from "@/lib/api/admin-academic";
import { queryKeys } from "@/lib/query-keys";

function useAcademicMutation<TVariables, TResult>(
  mutationFn: (variables: TVariables) => Promise<TResult>,
) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn,
    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({
          queryKey: queryKeys.admin.academicTree,
        }),
        queryClient.invalidateQueries({
          queryKey: queryKeys.academic.tree,
        }),
      ]);
    },
  });
}

export function useCreateAdminFaculte() {
  return useAcademicMutation((payload: AdminFaculteCreatePayload) =>
    createAdminFaculte(payload),
  );
}

export function useUpdateAdminFaculte() {
  return useAcademicMutation(
    ({ id, payload }: { id: number; payload: AdminFaculteUpdatePayload }) =>
      updateAdminFaculte(id, payload),
  );
}

export function useDeleteAdminFaculte() {
  return useAcademicMutation((id: number) => deleteAdminFaculte(id));
}

export function useBulkDeleteAdminFacultes() {
  return useAcademicMutation(
    (
      payload: AdminFaculteBulkDeletePayload,
    ): Promise<AdminFaculteBulkDeleteResult> =>
      bulkDeleteAdminFacultes(payload),
  );
}

export function useCreateAdminFiliere() {
  return useAcademicMutation(
    ({
      faculteId,
      payload,
    }: {
      faculteId: number;
      payload: AdminFiliereCreatePayload;
    }) => createAdminFiliere(faculteId, payload),
  );
}

export function useUpdateAdminFiliere() {
  return useAcademicMutation(
    ({ id, payload }: { id: number; payload: AdminFiliereUpdatePayload }) =>
      updateAdminFiliere(id, payload),
  );
}

export function useDeleteAdminFiliere() {
  return useAcademicMutation((id: number) => deleteAdminFiliere(id));
}

export function useCreateAdminNiveau() {
  return useAcademicMutation(
    ({
      filiereId,
      payload,
    }: {
      filiereId: number;
      payload: AdminNiveauCreatePayload;
    }) => createAdminNiveau(filiereId, payload),
  );
}

export function useUpdateAdminNiveau() {
  return useAcademicMutation(
    ({ id, payload }: { id: number; payload: AdminNiveauUpdatePayload }) =>
      updateAdminNiveau(id, payload),
  );
}

export function useDeleteAdminNiveau() {
  return useAcademicMutation((id: number) => deleteAdminNiveau(id));
}

export function useCreateAdminSemestre() {
  return useAcademicMutation(
    ({
      niveauId,
      payload,
    }: {
      niveauId: number;
      payload: AdminSemestreCreatePayload;
    }) => createAdminSemestre(niveauId, payload),
  );
}

export function useUpdateAdminSemestre() {
  return useAcademicMutation(
    ({ id, payload }: { id: number; payload: AdminSemestreUpdatePayload }) =>
      updateAdminSemestre(id, payload),
  );
}

export function useDeleteAdminSemestre() {
  return useAcademicMutation((id: number) => deleteAdminSemestre(id));
}

export function useCreateAdminUe() {
  return useAcademicMutation(
    ({
      semestreId,
      payload,
    }: {
      semestreId: number;
      payload: AdminUeCreatePayload;
    }) => createAdminUe(semestreId, payload),
  );
}

export function useUpdateAdminUe() {
  return useAcademicMutation(
    ({ id, payload }: { id: number; payload: AdminUeUpdatePayload }) =>
      updateAdminUe(id, payload),
  );
}

export function useDeleteAdminUe() {
  return useAcademicMutation((id: number) => deleteAdminUe(id));
}
