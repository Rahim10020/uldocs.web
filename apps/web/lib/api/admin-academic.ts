import type {
  AdminFaculteBulkDeletePayload,
  AdminFaculteBulkDeleteResult,
  AdminFaculteCreatePayload,
  AdminFaculteNode,
  AdminFaculteTree,
  AdminFaculteUpdatePayload,
  AdminFiliereCreatePayload,
  AdminFiliereNode,
  AdminFiliereUpdatePayload,
  AdminNiveauCreatePayload,
  AdminNiveauNode,
  AdminNiveauUpdatePayload,
  AdminSemestreCreatePayload,
  AdminSemestreNode,
  AdminSemestreUpdatePayload,
  AdminUeCreatePayload,
  AdminUeNode,
  AdminUeUpdatePayload,
} from "shared";
import { apiFetch } from "./client";
import { endpoints } from "./endpoints";

/** GET /admin/academic/tree */
export function getAdminAcademicTree(): Promise<AdminFaculteTree> {
  return apiFetch<AdminFaculteTree>(endpoints.admin.academic.tree);
}

/** POST /admin/academic/facultes */
export function createAdminFaculte(
  payload: AdminFaculteCreatePayload,
): Promise<AdminFaculteNode> {
  return apiFetch<AdminFaculteNode>(endpoints.admin.academic.facultes, {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

/** PATCH /admin/academic/facultes/:id */
export function updateAdminFaculte(
  id: number,
  payload: AdminFaculteUpdatePayload,
): Promise<AdminFaculteNode> {
  return apiFetch<AdminFaculteNode>(
    `${endpoints.admin.academic.facultes}/${id}`,
    {
      method: "PATCH",
      body: JSON.stringify(payload),
    },
  );
}

/** DELETE /admin/academic/facultes/:id */
export function deleteAdminFaculte(id: number): Promise<void> {
  return apiFetch<void>(`${endpoints.admin.academic.facultes}/${id}`, {
    method: "DELETE",
  });
}

/** POST /admin/academic/facultes/bulk-delete — suppression atomique. */
export function bulkDeleteAdminFacultes(
  payload: AdminFaculteBulkDeletePayload,
): Promise<AdminFaculteBulkDeleteResult> {
  return apiFetch<AdminFaculteBulkDeleteResult>(
    endpoints.admin.academic.bulkDeleteFacultes,
    {
      method: "POST",
      body: JSON.stringify(payload),
    },
  );
}

/** POST /admin/academic/facultes/:id/filieres */
export function createAdminFiliere(
  faculteId: number,
  payload: AdminFiliereCreatePayload,
): Promise<AdminFiliereNode> {
  return apiFetch<AdminFiliereNode>(
    endpoints.admin.academic.faculteFilieres(faculteId),
    {
      method: "POST",
      body: JSON.stringify(payload),
    },
  );
}

/** PATCH /admin/academic/filieres/:id */
export function updateAdminFiliere(
  id: number,
  payload: AdminFiliereUpdatePayload,
): Promise<AdminFiliereNode> {
  return apiFetch<AdminFiliereNode>(
    `${endpoints.admin.academic.filieres}/${id}`,
    {
      method: "PATCH",
      body: JSON.stringify(payload),
    },
  );
}

/** DELETE /admin/academic/filieres/:id */
export function deleteAdminFiliere(id: number): Promise<void> {
  return apiFetch<void>(`${endpoints.admin.academic.filieres}/${id}`, {
    method: "DELETE",
  });
}

/** POST /admin/academic/filieres/:id/niveaux */
export function createAdminNiveau(
  filiereId: number,
  payload: AdminNiveauCreatePayload,
): Promise<AdminNiveauNode> {
  return apiFetch<AdminNiveauNode>(
    endpoints.admin.academic.filiereNiveaux(filiereId),
    {
      method: "POST",
      body: JSON.stringify(payload),
    },
  );
}

/** PATCH /admin/academic/niveaux/:id */
export function updateAdminNiveau(
  id: number,
  payload: AdminNiveauUpdatePayload,
): Promise<AdminNiveauNode> {
  return apiFetch<AdminNiveauNode>(
    `${endpoints.admin.academic.niveaux}/${id}`,
    {
      method: "PATCH",
      body: JSON.stringify(payload),
    },
  );
}

/** DELETE /admin/academic/niveaux/:id */
export function deleteAdminNiveau(id: number): Promise<void> {
  return apiFetch<void>(`${endpoints.admin.academic.niveaux}/${id}`, {
    method: "DELETE",
  });
}

/** POST /admin/academic/niveaux/:id/semestres */
export function createAdminSemestre(
  niveauId: number,
  payload: AdminSemestreCreatePayload,
): Promise<AdminSemestreNode> {
  return apiFetch<AdminSemestreNode>(
    endpoints.admin.academic.niveauSemestres(niveauId),
    {
      method: "POST",
      body: JSON.stringify(payload),
    },
  );
}

/** PATCH /admin/academic/semestres/:id */
export function updateAdminSemestre(
  id: number,
  payload: AdminSemestreUpdatePayload,
): Promise<AdminSemestreNode> {
  return apiFetch<AdminSemestreNode>(
    `${endpoints.admin.academic.semestres}/${id}`,
    {
      method: "PATCH",
      body: JSON.stringify(payload),
    },
  );
}

/** DELETE /admin/academic/semestres/:id */
export function deleteAdminSemestre(id: number): Promise<void> {
  return apiFetch<void>(`${endpoints.admin.academic.semestres}/${id}`, {
    method: "DELETE",
  });
}

/** POST /admin/academic/semestres/:id/ues */
export function createAdminUe(
  semestreId: number,
  payload: AdminUeCreatePayload,
): Promise<AdminUeNode> {
  return apiFetch<AdminUeNode>(
    endpoints.admin.academic.semestreUes(semestreId),
    {
      method: "POST",
      body: JSON.stringify(payload),
    },
  );
}

/** PATCH /admin/academic/ues/:id */
export function updateAdminUe(
  id: number,
  payload: AdminUeUpdatePayload,
): Promise<AdminUeNode> {
  return apiFetch<AdminUeNode>(`${endpoints.admin.academic.ues}/${id}`, {
    method: "PATCH",
    body: JSON.stringify(payload),
  });
}

/** DELETE /admin/academic/ues/:id */
export function deleteAdminUe(id: number): Promise<void> {
  return apiFetch<void>(`${endpoints.admin.academic.ues}/${id}`, {
    method: "DELETE",
  });
}
