"use client";

import { useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import type { CategorieFaculte, NiveauScolarite } from "shared";
import { ErrorPanel } from "@/components/shared/academic-feedback";
import {
  Breadcrumb,
  type BreadcrumbItem,
} from "@/components/shared/breadcrumb";
import { ConfirmDialog } from "@/components/shared/confirm-dialog";
import { Skeleton } from "@/components/ui/skeleton";
import {
  useBulkDeleteAdminFacultes,
  useCreateAdminFaculte,
  useCreateAdminFiliere,
  useCreateAdminNiveau,
  useCreateAdminSemestre,
  useCreateAdminUe,
  useDeleteAdminFaculte,
  useDeleteAdminFiliere,
  useDeleteAdminNiveau,
  useDeleteAdminSemestre,
  useDeleteAdminUe,
  useUpdateAdminFaculte,
  useUpdateAdminFiliere,
  useUpdateAdminNiveau,
  useUpdateAdminSemestre,
  useUpdateAdminUe,
} from "@/hooks/use-admin-academic-mutations";
import { useAdminAcademicTree } from "@/hooks/use-admin-academic-tree";
import type { AdminAcademicEntityValues } from "@/lib/admin-academic";
import {
  type AcademicNode,
  findNode,
  flattenTree,
  type NodeKind,
  normalizeSearch,
  PARENT_KIND,
  resolvePath,
  treeHref,
} from "@/lib/admin-academic-tree";
import { routes } from "@/lib/routes";
import { cn } from "@/lib/utils";
import { AdminFloatingControls } from "./admin-floating-controls";
import { AdminSearchResults } from "./admin-search-results";
import { AdminTreeDesktop } from "./admin-tree-desktop";
import { AdminTreeMobile } from "./admin-tree-mobile";
import { AdminTreeToolbar } from "./admin-tree-toolbar";
import { EntityDialog } from "./entity-dialog";

const SKELETON_KEYS = ["one", "two", "three", "four", "five", "six"];

export function AdminTreeContent() {
  const { data = [], isPending, isError, refetch } = useAdminAcademicTree();
  const searchParams = useSearchParams();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<CategorieFaculte | "">("");
  const [expanded, setExpanded] = useState<Set<string>>(() => new Set());
  const [dialogNode, setDialogNode] = useState<AcademicNode | null>(null);
  const [createKind, setCreateKind] = useState<NodeKind | null>(null);
  const [parentId, setParentId] = useState<number | undefined>();
  const [deleteNode, setDeleteNode] = useState<AcademicNode | null>(null);
  const [selectedStructureIds, setSelectedStructureIds] = useState<number[]>(
    [],
  );
  const [bulkDeleteOpen, setBulkDeleteOpen] = useState(false);
  const [bulkDeleteError, setBulkDeleteError] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);

  const createStructure = useCreateAdminFaculte();
  const createFiliere = useCreateAdminFiliere();
  const createNiveau = useCreateAdminNiveau();
  const createSemestre = useCreateAdminSemestre();
  const createUe = useCreateAdminUe();
  const updateStructure = useUpdateAdminFaculte();
  const updateFiliere = useUpdateAdminFiliere();
  const updateNiveau = useUpdateAdminNiveau();
  const updateSemestre = useUpdateAdminSemestre();
  const updateUe = useUpdateAdminUe();
  const deleteStructure = useDeleteAdminFaculte();
  const bulkDeleteStructures = useBulkDeleteAdminFacultes();
  const deleteFiliere = useDeleteAdminFiliere();
  const deleteNiveau = useDeleteAdminNiveau();
  const deleteSemestre = useDeleteAdminSemestre();
  const deleteUe = useDeleteAdminUe();

  const path = useMemo(
    () => resolvePath(data, new URLSearchParams(searchParams.toString())),
    [data, searchParams],
  );
  const flattened = useMemo(() => flattenTree(data), [data]);
  const normalizedQuery = normalizeSearch(query);
  const matches = useMemo(() => {
    if (!normalizedQuery) {
      return [];
    }

    return flattened.filter(({ node, ancestors, path: nodePath }) => {
      const root = ancestors[0] ?? node;
      if (category && root.categorie !== category) {
        return false;
      }

      const haystack = normalizeSearch(
        `${nodePath} ${node.code ?? ""} ${node.aliases ?? ""}`,
      );
      return haystack.includes(normalizedQuery);
    });
  }, [category, flattened, normalizedQuery]);
  const visibleTree = useMemo(
    () =>
      category
        ? data.filter((structure) => structure.categorie === category)
        : data,
    [category, data],
  );
  const isSearching = normalizedQuery.length > 0;
  const allVisibleStructuresSelected =
    visibleTree.length > 0 &&
    visibleTree.every((structure) =>
      selectedStructureIds.includes(structure.id),
    );

  const breadcrumbItems: BreadcrumbItem[] = [
    { label: "Admin", href: routes.admin },
    ...(path.length
      ? [{ label: "Arborescence", href: treeHref([]) }]
      : [{ label: "Arborescence" }]),
    ...path.map((node, index) => ({
      label: node.nom,
      href:
        index === path.length - 1
          ? undefined
          : treeHref(path.slice(0, index + 1)),
    })),
  ];

  function openCreate(kind: NodeKind, parent?: number) {
    setFormError(null);
    setDialogNode(null);
    setCreateKind(kind);
    setParentId(parent);
  }

  function openEdit(node: AcademicNode) {
    setFormError(null);
    setCreateKind(null);
    setDialogNode(node);
    setParentId(node.parentId);
  }

  function toggleExpanded(key: string) {
    setExpanded((current) => {
      const next = new Set(current);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });
  }

  function toggleStructureSelection() {
    setSelectedStructureIds(
      allVisibleStructuresSelected ? [] : visibleTree.map(({ id }) => id),
    );
  }

  function changeCategory(value: CategorieFaculte | "") {
    setCategory(value);
    setSelectedStructureIds([]);
  }

  async function submitForm(
    values: AdminAcademicEntityValues,
  ): Promise<boolean> {
    const kind = createKind ?? dialogNode?.kind;
    if (!kind) return false;
    setFormError(null);
    const { nom, code, description, categorie, niveaux } = values;

    try {
      if (dialogNode) {
        switch (kind) {
          case "structure":
            await updateStructure.mutateAsync({
              id: dialogNode.id,
              payload: { nom, code, categorie, description },
            });
            break;
          case "filiere":
            await updateFiliere.mutateAsync({
              id: dialogNode.id,
              payload: { nom, code: code || null },
            });
            break;
          case "niveau":
            await updateNiveau.mutateAsync({
              id: dialogNode.id,
              payload: { nom: nom as NiveauScolarite },
            });
            break;
          case "semestre":
            await updateSemestre.mutateAsync({
              id: dialogNode.id,
              payload: { nom },
            });
            break;
          case "ue":
            await updateUe.mutateAsync({
              id: dialogNode.id,
              payload: { nom, code: code || null },
            });
            break;
        }
      } else {
        switch (kind) {
          case "structure":
            await createStructure.mutateAsync({
              nom,
              code,
              categorie,
              description: description || null,
            });
            break;
          case "filiere":
            if (parentId === undefined) throw new Error("Parent introuvable.");
            await createFiliere.mutateAsync({
              faculteId: parentId,
              payload: { nom, code: code || null, niveaux },
            });
            break;
          case "niveau":
            if (parentId === undefined) throw new Error("Parent introuvable.");
            await createNiveau.mutateAsync({
              filiereId: parentId,
              payload: { nom: nom as NiveauScolarite },
            });
            break;
          case "semestre":
            if (parentId === undefined) throw new Error("Parent introuvable.");
            await createSemestre.mutateAsync({
              niveauId: parentId,
              payload: { nom },
            });
            break;
          case "ue":
            if (parentId === undefined) throw new Error("Parent introuvable.");
            await createUe.mutateAsync({
              semestreId: parentId,
              payload: { nom, code: code || null },
            });
            break;
        }

        const parentKind = PARENT_KIND[kind];
        if (parentKind && parentId !== undefined) {
          setExpanded((current) =>
            new Set(current).add(`${parentKind}-${parentId}`),
          );
        }
      }

      return true;
    } catch (error) {
      setFormError(
        error instanceof Error ? error.message : "Une erreur est survenue.",
      );
      return false;
    }
  }

  async function confirmDelete() {
    if (!deleteNode) return;
    try {
      switch (deleteNode.kind) {
        case "structure":
          await deleteStructure.mutateAsync(deleteNode.id);
          break;
        case "filiere":
          await deleteFiliere.mutateAsync(deleteNode.id);
          break;
        case "niveau":
          await deleteNiveau.mutateAsync(deleteNode.id);
          break;
        case "semestre":
          await deleteSemestre.mutateAsync(deleteNode.id);
          break;
        case "ue":
          await deleteUe.mutateAsync(deleteNode.id);
          break;
      }
      setDeleteNode(null);
    } catch (error) {
      setFormError(
        error instanceof Error ? error.message : "Suppression impossible.",
      );
    }
  }

  async function confirmBulkDelete() {
    if (selectedStructureIds.length === 0) return;
    setBulkDeleteError(null);
    try {
      await bulkDeleteStructures.mutateAsync({ ids: selectedStructureIds });
      setSelectedStructureIds([]);
      setBulkDeleteOpen(false);
    } catch (error) {
      setBulkDeleteError(
        error instanceof Error
          ? error.message
          : "La suppression groupée a échoué. Aucune structure n’a été supprimée.",
      );
    }
  }

  const busy =
    createStructure.isPending ||
    createFiliere.isPending ||
    createNiveau.isPending ||
    createSemestre.isPending ||
    createUe.isPending ||
    updateStructure.isPending ||
    updateFiliere.isPending ||
    updateNiveau.isPending ||
    updateSemestre.isPending ||
    updateUe.isPending;
  const deleteBusy =
    deleteStructure.isPending ||
    deleteFiliere.isPending ||
    deleteNiveau.isPending ||
    deleteSemestre.isPending ||
    deleteUe.isPending;
  const activeNode = dialogNode;
  const activeKind = createKind ?? activeNode?.kind;

  return (
    <section className="mx-auto w-full max-w-360">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0">
          <Breadcrumb
            items={breadcrumbItems}
            collapseOnMobile={false}
            className="mb-3 md:hidden"
          />

          <div className={cn(path.length > 0 && "hidden md:block")}>
            <h1 className="text-2xl font-semibold text-black lg:text-3xl">
              Gestion de l'arborescence académique
            </h1>
            <p className="mt-2 max-w-2xl text-sm text-black-60">
              Gère les facultés, filières, niveaux, semestres et UE de
              l&apos;Université de Lomé.
            </p>
          </div>
        </div>
      </header>

      <AdminTreeToolbar
        query={query}
        onQueryChange={setQuery}
        category={category}
        onCategoryChange={changeCategory}
        onAdd={() => openCreate("structure")}
        showAdd={path.length === 0}
      />

      {isSearching ? (
        <AdminSearchResults
          matches={matches}
          query={query}
          onEdit={openEdit}
          onDelete={setDeleteNode}
          onAdd={openCreate}
          onSelect={() => setQuery("")}
        />
      ) : isPending ? (
        <AdminTreeSkeleton />
      ) : isError ? (
        <ErrorPanel
          message="Impossible de charger l’arborescence pour le moment."
          onRetry={() => void refetch()}
        />
      ) : visibleTree.length === 0 ? (
        <div className="mt-6 border border-black-10 bg-white p-8 text-center">
          <p className="text-sm text-black-60">
            Aucune structure ne correspond à ce filtre.
          </p>
        </div>
      ) : (
        <>
          <AdminTreeDesktop
            tree={visibleTree}
            expanded={expanded}
            onToggle={toggleExpanded}
            onEdit={openEdit}
            onDelete={setDeleteNode}
            onAdd={openCreate}
          />
          <AdminTreeMobile
            data={data}
            path={path}
            onEdit={openEdit}
            onDelete={setDeleteNode}
            onAdd={openCreate}
          />
        </>
      )}

      {!isSearching && !isPending && !isError ? (
        <AdminFloatingControls
          selected={allVisibleStructuresSelected}
          canDelete={selectedStructureIds.length > 0}
          canSelect={visibleTree.length > 0}
          onAdd={() => openCreate("structure")}
          onToggleSelection={toggleStructureSelection}
          onDeleteSelected={() => {
            setBulkDeleteError(null);
            setBulkDeleteOpen(true);
          }}
        />
      ) : null}

      {activeKind ? (
        <EntityDialog
          kind={activeKind}
          node={activeNode}
          parent={
            parentId !== undefined
              ? findNode(data, PARENT_KIND[activeKind] ?? "structure", parentId)
              : undefined
          }
          error={formError}
          isPending={busy}
          onClose={() => {
            setDialogNode(null);
            setCreateKind(null);
            setFormError(null);
          }}
          onSubmit={submitForm}
        />
      ) : null}

      <ConfirmDialog
        open={deleteNode !== null}
        title={`Supprimer ${deleteNode?.nom ?? "cet élément"} ?`}
        description="La suppression est refusée si des éléments enfants, des documents ou des utilisateurs y sont encore rattachés."
        confirmLabel="Supprimer"
        pendingLabel="Suppression…"
        tone="error"
        isPending={deleteBusy}
        errorMessage={formError}
        onClose={() => {
          setDeleteNode(null);
          setFormError(null);
        }}
        onConfirm={confirmDelete}
      />

      <ConfirmDialog
        open={bulkDeleteOpen}
        title={`Supprimer ${selectedStructureIds.length} structure${selectedStructureIds.length === 1 ? "" : "s"} ?`}
        description="La suppression est atomique : si une structure sélectionnée contient des filières, des documents ou des utilisateurs, aucune structure ne sera supprimée."
        confirmLabel="Tout supprimer"
        pendingLabel="Suppression…"
        tone="error"
        isPending={bulkDeleteStructures.isPending}
        errorMessage={bulkDeleteError}
        onClose={() => {
          if (bulkDeleteStructures.isPending) return;
          setBulkDeleteOpen(false);
          setBulkDeleteError(null);
        }}
        onConfirm={confirmBulkDelete}
      />
    </section>
  );
}

function AdminTreeSkeleton() {
  return (
    <div
      className="mt-6 space-y-3"
      role="status"
      aria-label="Chargement de l’arborescence"
    >
      {SKELETON_KEYS.map((key) => (
        <Skeleton key={key} className="h-14 w-full" />
      ))}
    </div>
  );
}
