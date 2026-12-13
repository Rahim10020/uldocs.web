// @vitest-environment jsdom
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { ModerationDecisionForm } from "@/app/(main)/moderation/[id]/components/moderation-decision-form";
import { useModerationDecision } from "@/hooks/use-moderation-decision";
import {
  MODERATION_DECISION_OPTIONS,
  MODERATION_REASON_MAX_LENGTH,
} from "@/lib/reports";

vi.mock("@/hooks/use-moderation-decision", () => ({
  useModerationDecision: vi.fn(),
}));

const mockedDecision = vi.mocked(useModerationDecision);
const mutateAsync = vi.fn();

function mockDecision(overrides: Record<string, unknown> = {}) {
  mockedDecision.mockReturnValue({
    mutateAsync,
    isPending: false,
    isError: false,
    error: null,
    ...overrides,
  } as unknown as ReturnType<typeof useModerationDecision>);
}

function renderForm() {
  render(<ModerationDecisionForm reportId={42} context="general" />);
}

describe("ModerationDecisionForm", () => {
  beforeEach(() => {
    mutateAsync.mockReset();
    mutateAsync.mockResolvedValue({ id: 42 });
    mockedDecision.mockReset();
    mockDecision();
  });

  it("affiche toutes les décisions possibles", () => {
    renderForm();

    for (const option of MODERATION_DECISION_OPTIONS) {
      expect(screen.getByLabelText(option.label)).toBeInTheDocument();
    }
  });

  it("adapte le libellé du champ quand l'action est un avertissement", async () => {
    const user = userEvent.setup();
    renderForm();

    expect(screen.getByLabelText("Raison (obligatoire)")).toBeInTheDocument();

    await user.click(screen.getByLabelText("Avertir l'uploader"));

    expect(
      screen.getByLabelText("Message d'avertissement (obligatoire)"),
    ).toBeInTheDocument();
    expect(
      screen.getByPlaceholderText("Message à envoyer à l'uploader…"),
    ).toBeInTheDocument();
  });

  it("affiche l'erreur quand aucune action n'est choisie", async () => {
    const user = userEvent.setup();
    renderForm();

    await user.click(
      screen.getByRole("button", { name: "Confirmer l'action" }),
    );

    expect(
      await screen.findByText("Choisis une action à appliquer."),
    ).toBeInTheDocument();
    expect(mutateAsync).not.toHaveBeenCalled();
  });

  it("envoie une décision valide", async () => {
    const user = userEvent.setup();
    renderForm();

    await user.click(screen.getByLabelText("Retirer le document"));
    await user.type(
      screen.getByLabelText("Raison (obligatoire)"),
      "Contenu illégal signalé",
    );
    await user.click(
      screen.getByRole("button", { name: "Confirmer l'action" }),
    );

    await waitFor(() =>
      expect(mutateAsync).toHaveBeenCalledWith({
        reportId: 42,
        action: "retirer",
        raison: "Contenu illégal signalé",
      }),
    );
  });

  it("désactive le bouton pendant l'envoi", () => {
    mockDecision({ isPending: true });
    renderForm();

    expect(screen.getByRole("button", { name: "Envoi…" })).toBeDisabled();
  });

  it("affiche l'erreur de mutation", () => {
    mockDecision({
      isError: true,
      error: new Error("La décision n'a pas pu être appliquée."),
    });
    renderForm();

    expect(
      screen.getByText("La décision n'a pas pu être appliquée."),
    ).toBeInTheDocument();
  });

  it("comptabilise les caractères saisis", async () => {
    const user = userEvent.setup();
    renderForm();

    await user.type(screen.getByLabelText("Raison (obligatoire)"), "abc");

    expect(
      screen.getByText(`3/${MODERATION_REASON_MAX_LENGTH}`),
    ).toBeInTheDocument();
  });
});
