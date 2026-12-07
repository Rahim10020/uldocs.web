"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { ChevronLeft, FileQuestion, Lock, RefreshCw } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { type ReactNode, useId } from "react";
import { Controller, useForm, useWatch } from "react-hook-form";
import type { DocumentDetail, FaculteTree } from "shared";
import { ProfileLocked } from "@/components/shared/profile-locked";
import { AuthSelect } from "@/components/ui/auth-select";
import { Button, ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { FloatingInput } from "@/components/ui/floating-input";
import { TEXT_FIELD_FOCUS_CLASS } from "@/components/ui/form-field";
import { Skeleton } from "@/components/ui/skeleton";
import { useAcademicTree } from "@/hooks/use-academic-tree";
import { useDocument } from "@/hooks/use-document";
import { useSession } from "@/hooks/use-session";
import { useUpdateDocument } from "@/hooks/use-update-document";
import {
  getAcademicCascadeOptions,
  resolveAcademicSelectionByUe,
} from "@/lib/academic-selection";
import { ApiError } from "@/lib/api/client";
import { isDocumentOwner } from "@/lib/document-detail";
import {
  DOCUMENT_DESCRIPTION_MAX_LENGTH,
  DOCUMENT_TITLE_MAX_LENGTH,
  type DocumentEditValues,
  documentEditSchema,
  toDocumentUpdatePayload,
} from "@/lib/document-edit-schema";
import { TYPE_DOCUMENT_OPTIONS } from "@/lib/document-labels";
import { academicYearOptions } from "@/lib/document-upload";
import { routes } from "@/lib/routes";
import { cn } from "@/lib/utils";

export type DocumentEditContext = "owner" | "admin";

function EditDocumentShell({
  context,
  children,
}: {
  context: DocumentEditContext;
  children: ReactNode;
}) {
  if (context === "admin") {
    return <div className="mx-auto w-full max-w-xl">{children}</div>;
  }

  return (
    <Container className="py-8 sm:py-12">
      <div className="mx-auto max-w-xl">{children}</div>
    </Container>
  );
}

/** Écran de modification des métadonnées d'un document. */
export function EditDocumentContent({
  documentId,
  context = "owner",
}: {
  documentId: number;
  context?: DocumentEditContext;
}) {
  const { user, isAuthenticated, isLoading, isAdmin } = useSession();
  const docQuery = useDocument(documentId);

  if (isLoading || (isAuthenticated && docQuery.isPending)) {
    return <EditDocumentSkeleton context={context} />;
  }

  if (context === "admin" && !isAdmin) {
    return (
      <Container className="py-20">
        <div className="mx-auto flex max-w-md flex-col items-center text-center">
          <span className="flex size-12 items-center justify-center text-black-60">
            <Lock aria-hidden className="size-5" />
          </span>
          <h1 className="mt-4 text-2xl font-bold text-black">
            Action non autorisée
          </h1>
          <p className="mt-2 text-sm text-black-60">
            Cette page est réservée aux administrateurs.
          </p>
          <ButtonLink href={routes.adminDocuments} className="mt-6">
            Retour à l'administration
          </ButtonLink>
        </div>
      </Container>
    );
  }

  if (context === "owner" && (!isAuthenticated || !user)) {
    return (
      <Container className="py-8 sm:py-12">
        <ProfileLocked
          nextPath={routes.documentEdit(documentId)}
          title="Connecte-toi pour modifier ce document"
          description="Seuls les auteurs peuvent modifier les informations de leurs documents."
        />
      </Container>
    );
  }

  if (docQuery.isError || !docQuery.data) {
    const notFound =
      docQuery.error instanceof ApiError && docQuery.error.status === 404;

    return (
      <Container className="py-20">
        <div className="mx-auto flex max-w-md flex-col items-center text-center">
          <FileQuestion aria-hidden className="size-10 text-black-30" />
          <h1 className="mt-4 text-2xl font-bold text-black">
            {notFound
              ? "Document introuvable"
              : "Impossible de charger le document"}
          </h1>
          <p className="mt-2 text-sm text-black-60">
            {notFound
              ? "Ce document n'existe pas ou a été retiré de la plateforme."
              : "Une erreur est survenue pendant le chargement. Réessaie dans un instant."}
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
            <ButtonLink href={routes.documents}>
              Parcourir les documents
            </ButtonLink>
            {notFound ? null : (
              <Button
                type="button"
                variant="secondary"
                onClick={() => void docQuery.refetch()}
              >
                <RefreshCw aria-hidden className="size-4" />
                Réessayer
              </Button>
            )}
          </div>
        </div>
      </Container>
    );
  }

  const doc = docQuery.data;

  if (context === "owner" && (!user || !isDocumentOwner(user, doc))) {
    return (
      <Container className="py-20">
        <div className="mx-auto flex max-w-md flex-col items-center text-center">
          <span className="flex size-12 items-center justify-center text-black-60">
            <Lock aria-hidden className="size-5" />
          </span>
          <h1 className="mt-4 text-2xl font-bold text-black">
            Action non autorisée
          </h1>
          <p className="mt-2 text-sm text-black-60">
            Tu ne peux modifier que les documents que tu as téléversés.
          </p>
          <ButtonLink href={routes.document(doc.id)} className="mt-6">
            Retour au document
          </ButtonLink>
        </div>
      </Container>
    );
  }

  return <EditDocumentPanel document={doc} context={context} />;
}

function EditDocumentPanel({
  document: doc,
  context,
}: {
  document: DocumentDetail;
  context: DocumentEditContext;
}) {
  const tree = useAcademicTree();
  const facultes = tree.data ?? [];
  const returnHref =
    context === "admin" ? routes.adminDocuments : routes.document(doc.id);
  const returnLabel =
    context === "admin" ? "Retour aux documents" : "Retour au document";

  return (
    <EditDocumentShell context={context}>
      <Link
        href={returnHref}
        className="inline-flex items-center gap-2 text-sm font-medium text-black-60 transition-colors hover:text-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-40"
      >
        <ChevronLeft aria-hidden className="size-5" />
        {returnLabel}
      </Link>

      <div className="mt-4 p-5 sm:p-8">
        <h1 className="text-2xl font-bold tracking-tight text-black sm:text-3xl">
          Modifier le document
        </h1>
        <p className="mt-2 text-sm text-black-60">
          Mets à jour le titre, la description et le classement académique.
        </p>

        {tree.isPending ? (
          <EditDocumentFormSkeleton />
        ) : tree.isError ? (
          <div className="mt-6 rounded-md bg-surface p-6 text-center">
            <p className="text-sm text-black-70">
              Impossible de charger les informations académiques.
            </p>
            <Button
              type="button"
              variant="secondary"
              className="mt-4"
              onClick={() => void tree.refetch()}
            >
              <RefreshCw aria-hidden className="size-4" />
              Réessayer
            </Button>
          </div>
        ) : (
          <EditDocumentForm
            document={doc}
            facultes={facultes}
            context={context}
          />
        )}
      </div>
    </EditDocumentShell>
  );
}

function EditDocumentForm({
  document: doc,
  facultes,
  context,
}: {
  document: DocumentDetail;
  facultes: FaculteTree[];
  context: DocumentEditContext;
}) {
  const router = useRouter();
  const returnHref =
    context === "admin" ? routes.adminDocuments : routes.document(doc.id);
  const mutation = useUpdateDocument();
  const descriptionId = useId();
  const descriptionErrorId = `${descriptionId}-error`;
  const initialSelection = resolveAcademicSelectionByUe(facultes, doc.ue.id);

  const {
    register,
    handleSubmit,
    control,
    setValue,
    formState: { errors },
  } = useForm<DocumentEditValues>({
    resolver: zodResolver(documentEditSchema),
    defaultValues: {
      titre: doc.titre,
      description: doc.description ?? "",
      type: doc.type,
      faculteId: initialSelection?.faculteId ?? "",
      filiereId: initialSelection?.filiereId ?? "",
      niveauId: initialSelection?.niveauId ?? "",
      semestreId: initialSelection?.semestreId ?? "",
      ueId: initialSelection?.ueId ?? "",
      anneeAcademique: doc.anneeAcademique,
    },
  });

  const faculteId = useWatch({ control, name: "faculteId" });
  const filiereId = useWatch({ control, name: "filiereId" });
  const niveauId = useWatch({ control, name: "niveauId" });
  const semestreId = useWatch({ control, name: "semestreId" });

  const {
    faculteOptions,
    filiereOptions,
    niveauOptions,
    semestreOptions,
    ueOptions,
  } = getAcademicCascadeOptions(facultes, {
    faculteId,
    filiereId,
    niveauId,
    semestreId,
  });

  const years = academicYearOptions();
  if (!years.includes(doc.anneeAcademique)) {
    years.push(doc.anneeAcademique);
  }
  const yearOptions = years.map((year) => ({ value: year, label: year }));

  const onSubmit = handleSubmit(async (values) => {
    await mutation.mutateAsync({
      id: doc.id,
      payload: toDocumentUpdatePayload(values),
    });

    router.push(returnHref);
    router.refresh();
  });

  return (
    <form onSubmit={onSubmit} className="mt-6 space-y-5" noValidate>
      <FloatingInput
        label="Titre du document"
        maxLength={DOCUMENT_TITLE_MAX_LENGTH}
        required
        error={errors.titre?.message}
        {...register("titre")}
      />

      <div>
        <label
          htmlFor={descriptionId}
          className="mb-1.5 block text-sm font-semibold text-black"
        >
          Description (optionnel)
        </label>
        <textarea
          id={descriptionId}
          rows={4}
          maxLength={DOCUMENT_DESCRIPTION_MAX_LENGTH}
          placeholder="Précise le contenu, le chapitre ou les consignes…"
          aria-invalid={Boolean(errors.description)}
          aria-describedby={errors.description ? descriptionErrorId : undefined}
          className={cn(
            "w-full rounded-md border border-black-30 bg-white px-4 py-3 text-md text-black outline-none transition-colors placeholder:text-black-40",
            TEXT_FIELD_FOCUS_CLASS,
            errors.description && "border-error focus:border-error",
          )}
          {...register("description")}
        />
        {errors.description?.message ? (
          <p id={descriptionErrorId} className="mt-1.5 text-sm text-error">
            {errors.description.message}
          </p>
        ) : null}
      </div>

      <fieldset>
        <legend className="text-sm font-semibold text-black">
          Type de document
          <span aria-hidden> *</span>
        </legend>
        <div className="mt-3 flex flex-wrap gap-x-6 gap-y-3">
          {TYPE_DOCUMENT_OPTIONS.map((option) => (
            <label
              key={option.value}
              className="inline-flex cursor-pointer items-center gap-2 text-sm font-medium text-black"
            >
              <input
                type="radio"
                value={option.value}
                {...register("type")}
                className="size-4 accent-primary"
              />
              {option.label}
            </label>
          ))}
        </div>
        {errors.type?.message ? (
          <p className="mt-1.5 text-sm text-error">{errors.type.message}</p>
        ) : null}
      </fieldset>

      <fieldset className="space-y-4">
        <legend className="text-sm font-semibold text-black">
          Classement académique
        </legend>

        <Controller
          control={control}
          name="faculteId"
          render={({ field }) => (
            <AuthSelect
              label="Faculté"
              value={field.value}
              options={faculteOptions}
              onChange={(value) => {
                field.onChange(value);
                setValue("filiereId", "");
                setValue("niveauId", "");
                setValue("semestreId", "");
                setValue("ueId", "");
              }}
              placeholder="Choisir une faculté"
              error={errors.faculteId?.message}
              required
            />
          )}
        />

        <Controller
          control={control}
          name="filiereId"
          render={({ field }) => (
            <AuthSelect
              label="Filière"
              value={field.value}
              options={filiereOptions}
              onChange={(value) => {
                field.onChange(value);
                setValue("niveauId", "");
                setValue("semestreId", "");
                setValue("ueId", "");
              }}
              placeholder={
                faculteId
                  ? "Choisir une filière"
                  : "Choisis d'abord une faculté"
              }
              disabled={!faculteId}
              error={errors.filiereId?.message}
              required
            />
          )}
        />

        <Controller
          control={control}
          name="niveauId"
          render={({ field }) => (
            <AuthSelect
              label="Niveau"
              value={field.value}
              options={niveauOptions}
              onChange={(value) => {
                field.onChange(value);
                setValue("semestreId", "");
                setValue("ueId", "");
              }}
              placeholder={
                filiereId ? "Choisir un niveau" : "Choisis d'abord une filière"
              }
              disabled={!filiereId}
              error={errors.niveauId?.message}
              required
            />
          )}
        />

        <Controller
          control={control}
          name="semestreId"
          render={({ field }) => (
            <AuthSelect
              label="Semestre"
              value={field.value}
              options={semestreOptions}
              onChange={(value) => {
                field.onChange(value);
                setValue("ueId", "");
              }}
              placeholder={
                niveauId ? "Choisir un semestre" : "Choisis d'abord un niveau"
              }
              disabled={!niveauId}
              error={errors.semestreId?.message}
              required
            />
          )}
        />

        <Controller
          control={control}
          name="ueId"
          render={({ field }) => (
            <AuthSelect
              label="Matière (UE)"
              value={field.value}
              options={ueOptions}
              onChange={field.onChange}
              placeholder={
                semestreId
                  ? "Choisir une matière"
                  : "Choisis d'abord un semestre"
              }
              disabled={!semestreId}
              error={errors.ueId?.message}
              required
            />
          )}
        />

        <Controller
          control={control}
          name="anneeAcademique"
          render={({ field }) => (
            <AuthSelect
              label="Année académique"
              value={field.value}
              options={yearOptions}
              onChange={field.onChange}
              placeholder="Choisir une année"
              error={errors.anneeAcademique?.message}
              required
            />
          )}
        />
      </fieldset>

      {mutation.isError ? (
        <p role="alert" className="text-sm text-error">
          {mutation.error instanceof Error
            ? mutation.error.message
            : "Impossible d'enregistrer les modifications pour le moment."}
        </p>
      ) : null}

      <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:justify-end">
        <ButtonLink
          href={returnHref}
          variant="secondary"
          className="w-full sm:w-auto"
        >
          Annuler
        </ButtonLink>
        <Button
          type="submit"
          disabled={mutation.isPending}
          className="w-full sm:w-auto"
        >
          {mutation.isPending ? "Enregistrement…" : "Enregistrer"}
        </Button>
      </div>
    </form>
  );
}

/** Squelette de chargement pour l'écran de modification de document. */
export function EditDocumentSkeleton({
  context = "owner",
}: {
  context?: DocumentEditContext;
}) {
  return (
    <EditDocumentShell context={context}>
      <Skeleton className="h-5 w-40" />
      <div className="mt-4 space-y-5 p-5 sm:p-8">
        <Skeleton className="h-8 w-64" />
        <Skeleton className="h-4 w-80 max-w-full" />
        <EditDocumentFormSkeleton />
      </div>
    </EditDocumentShell>
  );
}

function EditDocumentFormSkeleton() {
  return (
    <div className="mt-6 space-y-4">
      <Skeleton className="h-12 w-full" />
      <Skeleton className="h-28 w-full" />
      <Skeleton className="h-12 w-full" />
      <Skeleton className="h-12 w-full" />
      <Skeleton className="h-12 w-full" />
    </div>
  );
}
