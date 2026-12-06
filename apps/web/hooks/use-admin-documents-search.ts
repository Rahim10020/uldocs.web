"use client";

import { useCallback, useMemo, useState } from "react";
import type { TriDocuments, TypeDocument } from "shared";
import {
  buildAdminDocumentsParams,
  countActiveAdminDocumentFilters,
  hasActiveAdminDocumentFilters,
} from "@/lib/admin-documents";

/** État local des filtres de la liste admin des documents. */
export function useAdminDocumentsSearch() {
  const [query, setQueryState] = useState("");
  const [faculteId, setFaculteIdState] = useState<number | "">("");
  const [type, setTypeState] = useState<TypeDocument | "">("");
  const [anneeAcademique, setAnneeAcademiqueState] = useState("");
  const [tri, setTriState] = useState<TriDocuments>("pertinence");
  const [page, setPage] = useState(1);

  const setQuery = useCallback((value: string) => {
    setQueryState(value);
    setPage(1);
  }, []);

  const setFaculteId = useCallback((value: string) => {
    setFaculteIdState(value ? Number(value) : "");
    setPage(1);
  }, []);

  const setType = useCallback((value: string) => {
    setTypeState(value as TypeDocument | "");
    setPage(1);
  }, []);

  const setAnneeAcademique = useCallback((value: string) => {
    setAnneeAcademiqueState(value);
    setPage(1);
  }, []);

  const setTri = useCallback((value: string) => {
    setTriState((value as TriDocuments) || "pertinence");
    setPage(1);
  }, []);

  const resetFilters = useCallback(() => {
    setQueryState("");
    setFaculteIdState("");
    setTypeState("");
    setAnneeAcademiqueState("");
    setTriState("pertinence");
    setPage(1);
  }, []);

  const params = useMemo(
    () =>
      buildAdminDocumentsParams({
        query,
        faculteId,
        type,
        anneeAcademique,
        tri,
        page,
      }),
    [anneeAcademique, faculteId, page, query, tri, type],
  );

  const activeFilterCount = countActiveAdminDocumentFilters({
    query,
    faculteId,
    type,
    anneeAcademique,
    tri,
    page,
  });
  const hasFilters = hasActiveAdminDocumentFilters({
    query,
    faculteId,
    type,
    anneeAcademique,
    tri,
    page,
  });

  return {
    query,
    faculteId,
    type,
    anneeAcademique,
    tri,
    page,
    params,
    activeFilterCount,
    hasFilters,
    setQuery,
    setFaculteId,
    setType,
    setAnneeAcademique,
    setTri,
    setPage,
    resetFilters,
  };
}
