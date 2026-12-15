// @vitest-environment jsdom
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { DocumentRemovedNotice } from "@/app/(main)/documents/[id]/components/document-removed-notice";

describe("DocumentRemovedNotice", () => {
  it("affiche la raison et la date du retrait", () => {
    render(
      <DocumentRemovedNotice
        raison="Contenu protégé par le droit d'auteur."
        date="2026-12-10T09:00:00.000Z"
      />,
    );

    expect(
      screen.getByRole("heading", { name: "Document retiré" }),
    ).toBeInTheDocument();
    expect(
      screen.getByText("Contenu protégé par le droit d'auteur."),
    ).toBeInTheDocument();
    expect(
      screen.getByText(/Retiré de la plateforme le 10 décembre 2026/),
    ).toBeInTheDocument();
  });

  it("reste lisible sans raison connue", () => {
    render(<DocumentRemovedNotice />);

    expect(
      screen.getByRole("heading", { name: "Document retiré" }),
    ).toBeInTheDocument();
    expect(screen.queryByText(/Raison/)).toBeNull();
  });
});
