"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect, useRef, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { NIVEAUX_SCOLARITE, SEMESTRES_PAR_NIVEAU } from "shared";
import { AuthSelect } from "@/components/ui/auth-select";
import { Button } from "@/components/ui/button";
import { TEXT_FIELD_FOCUS_CLASS } from "@/components/ui/form-field";
import { Modal } from "@/components/ui/modal";
import {
  CATEGORIE_FACULTE_OPTIONS,
  NIVEAU_OPTIONS,
  NODE_KIND_ADD_LABELS,
  NODE_KIND_EDIT_LABELS,
} from "@/lib/academic-labels";
import {
  type AdminAcademicEntityValues,
  getAdminAcademicEntitySchema,
} from "@/lib/admin-academic";
import type { AcademicNode, NodeKind } from "@/lib/admin-academic-tree";
import { getMotionDuration } from "@/lib/utils";

const INPUT_CLASS =
  "mt-1 h-11 w-full rounded-md border border-black-20 bg-transparent px-3 text-sm text-black outline-none " +
  TEXT_FIELD_FOCUS_CLASS;

/** Dialogue de création et d'édition d'un nœud académique. */
export function EntityDialog({
  kind,
  node,
  parent,
  error,
  isPending,
  onClose,
  onSubmit,
}: {
  kind: NodeKind;
  node: AcademicNode | null;
  parent?: AcademicNode;
  error: string | null;
  isPending: boolean;
  onClose: () => void;
  onSubmit: (values: AdminAcademicEntityValues) => Promise<boolean>;
}) {
  const isEdit = node !== null;
  const [isOpen, setIsOpen] = useState(true);
  const closeTimerRef = useRef<number | null>(null);
  const title = isEdit
    ? NODE_KIND_EDIT_LABELS[kind]
    : NODE_KIND_ADD_LABELS[kind];
  const {
    control,
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<AdminAcademicEntityValues>({
    resolver: zodResolver(getAdminAcademicEntitySchema(kind)),
    defaultValues: {
      nom: node?.nom ?? (kind === "niveau" ? "L1" : ""),
      code: node?.code ?? "",
      categorie: node?.categorie ?? "faculte",
      description: node?.description ?? "",
      niveaux: node?.niveaux ?? [],
    },
  });

  useEffect(
    () => () => {
      if (closeTimerRef.current !== null) {
        window.clearTimeout(closeTimerRef.current);
      }
    },
    [],
  );

  function dismiss() {
    if (!isOpen || closeTimerRef.current !== null) return;
    setIsOpen(false);
    closeTimerRef.current = window.setTimeout(onClose, getMotionDuration(200));
  }

  return (
    <Modal
      open={isOpen}
      onClose={onClose}
      title={title}
      description={parent ? `Rattaché à ${parent.nom}` : undefined}
      dismissible={!isPending}
    >
      <form
        onSubmit={handleSubmit(async (values) => {
          if (await onSubmit(values)) dismiss();
        })}
        noValidate
      >
        {kind === "niveau" ? (
          <Controller
            control={control}
            name="nom"
            render={({ field }) => (
              <AuthSelect
                label="Niveau"
                placeholder="Choisir un niveau"
                value={field.value}
                options={NIVEAU_OPTIONS}
                onChange={field.onChange}
                triggerClassName="bg-transparent"
                error={errors.nom?.message}
                required
              />
            )}
          />
        ) : (
          <label className="block text-sm font-semibold text-black">
            Nom
            <input
              {...register("nom")}
              aria-invalid={Boolean(errors.nom)}
              className={INPUT_CLASS}
            />
          </label>
        )}
        {kind !== "niveau" && errors.nom ? (
          <p className="mt-1 text-sm text-error">{errors.nom.message}</p>
        ) : null}

        {kind === "structure" || kind === "filiere" || kind === "ue" ? (
          <label className="mt-4 block text-sm font-semibold text-black">
            Code{kind === "structure" ? " (obligatoire)" : " (facultatif)"}
            <input
              {...register("code")}
              aria-invalid={Boolean(errors.code)}
              className={INPUT_CLASS}
            />
          </label>
        ) : null}
        {errors.code ? (
          <p className="mt-1 text-sm text-error">{errors.code.message}</p>
        ) : null}

        {kind === "structure" ? (
          <>
            <div className="mt-4">
              <Controller
                control={control}
                name="categorie"
                render={({ field }) => (
                  <AuthSelect
                    label="Catégorie"
                    placeholder="Choisir une catégorie"
                    value={field.value}
                    options={CATEGORIE_FACULTE_OPTIONS}
                    onChange={field.onChange}
                    triggerClassName="bg-transparent"
                    error={errors.categorie?.message}
                    required
                  />
                )}
              />
            </div>

            <label className="mt-4 block text-sm font-semibold text-black">
              Description (facultative)
              <textarea
                {...register("description")}
                rows={3}
                aria-invalid={Boolean(errors.description)}
                className={`mt-1 w-full rounded-md border border-black-20 bg-transparent p-3 text-sm text-black outline-none ${TEXT_FIELD_FOCUS_CLASS}`}
              />
            </label>
            {errors.description ? (
              <p className="mt-1 text-sm text-error">
                {errors.description.message}
              </p>
            ) : null}
          </>
        ) : null}

        {kind === "filiere" && !isEdit ? (
          <fieldset className="mt-4">
            <legend className="text-sm font-semibold text-black">
              Niveaux à créer (semestres standard inclus)
            </legend>
            <div className="mt-2 grid grid-cols-3 gap-2">
              {NIVEAUX_SCOLARITE.map((niveau) => (
                <label
                  key={niveau}
                  className="flex cursor-pointer items-center gap-2 rounded border border-black-10 p-2 text-sm text-black has-checked:border-primary has-checked:bg-primary-5"
                >
                  <input
                    type="checkbox"
                    value={niveau}
                    {...register("niveaux")}
                  />
                  {niveau}
                  <span className="sr-only">
                    {SEMESTRES_PAR_NIVEAU[niveau].join(" et ")}
                  </span>
                </label>
              ))}
            </div>
          </fieldset>
        ) : null}

        {error ? (
          <p
            role="alert"
            className="mt-4 rounded bg-black-5 p-3 text-sm text-error"
          >
            {error}
          </p>
        ) : null}

        <div className="mt-6 flex justify-end gap-2">
          <Button variant="secondary" onClick={dismiss} disabled={isPending}>
            Annuler
          </Button>
          <Button type="submit" disabled={isPending}>
            {isPending ? "Enregistrement…" : isEdit ? "Enregistrer" : "Créer"}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
