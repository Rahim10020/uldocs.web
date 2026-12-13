// @vitest-environment jsdom
import { act } from "@testing-library/react";
import type { ActionModeration } from "shared";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { useModerationDecision } from "@/hooks/use-moderation-decision";
import { useModerationForm } from "@/hooks/use-moderation-form";
import { renderHookWithProviders } from "../helpers/render";

vi.mock("@/hooks/use-moderation-decision", () => ({
  useModerationDecision: vi.fn(),
}));

const mockedDecision = vi.mocked(useModerationDecision);
const mutateAsync = vi.fn();

function renderForm(reportId = 42) {
  return renderHookWithProviders(() => useModerationForm(reportId));
}

async function submit(
  result: ReturnType<typeof renderForm>["result"],
  values?: { action?: string; raison?: string },
) {
  if (values?.action !== undefined) {
    result.current.form.setValue(
      "action",
      values.action as ActionModeration | "",
    );
  }

  if (values?.raison !== undefined) {
    result.current.form.setValue("raison", values.raison);
  }

  await act(async () => {
    await result.current.onSubmit();
  });
}

describe("useModerationForm", () => {
  beforeEach(() => {
    mutateAsync.mockReset();
    mutateAsync.mockResolvedValue({ id: 42 });
    mockedDecision.mockReturnValue({
      mutateAsync,
      isError: false,
      error: null,
    } as unknown as ReturnType<typeof useModerationDecision>);
  });

  it("exige le choix d'une action", async () => {
    const { result } = renderForm();

    await submit(result, { raison: "Un motif suffisamment long" });

    expect(result.current.form.getFieldState("action").error?.message).toBe(
      "Choisis une action à appliquer.",
    );
    expect(mutateAsync).not.toHaveBeenCalled();
  });

  it("exige une raison d'au moins dix caractères", async () => {
    const { result } = renderForm();

    await submit(result, { action: "retirer", raison: "court" });

    expect(result.current.form.getFieldState("raison").error?.message).toBe(
      "La raison doit contenir au moins 10 caractères.",
    );
    expect(mutateAsync).not.toHaveBeenCalled();
  });

  it("adapte le message d'erreur pour un avertissement", async () => {
    const { result } = renderForm();

    await submit(result, { action: "avertir", raison: "court" });

    expect(result.current.form.getFieldState("raison").error?.message).toBe(
      "Le message d'avertissement doit contenir au moins 10 caractères.",
    );
  });

  it("envoie la décision avec une raison nettoyée", async () => {
    const { result } = renderForm(42);

    await submit(result, {
      action: "retirer",
      raison: "  Contenu illégal signalé  ",
    });

    expect(mutateAsync).toHaveBeenCalledWith({
      reportId: 42,
      action: "retirer",
      raison: "Contenu illégal signalé",
    });
  });

  it("laisse l'erreur de mutation être exposée sans la propager", async () => {
    mutateAsync.mockRejectedValue(new Error("Modération impossible"));
    const { result } = renderForm();

    await expect(
      submit(result, { action: "retirer", raison: "Contenu illégal signalé" }),
    ).resolves.toBeUndefined();
    expect(mutateAsync).toHaveBeenCalledTimes(1);
  });
});
