import { LANGUES } from "shared";
import { describe, expect, it } from "vitest";
import {
  getFirstName,
  getInitial,
  getRoleLabel,
  isLangue,
  LANGUE_LABELS,
  LANGUE_OPTIONS,
} from "@/lib/user";

describe("utilitaires utilisateur", () => {
  it("extrait le premier prénom en ignorant les espaces superflus", () => {
    expect(getFirstName("  Akouvi   Mensah ")).toBe("Akouvi");
  });

  it("renvoie le nom complet quand il n’y a pas d’espace", () => {
    expect(getFirstName("Akouvi")).toBe("Akouvi");
  });

  it("renvoie l’initiale en majuscule", () => {
    expect(getInitial("akouvi")).toBe("A");
    expect(getInitial("émeline")).toBe("É");
  });

  it("renvoie un libellé pour les rôles privilégiés", () => {
    expect(getRoleLabel("moderateur")).toBe("Modérateur");
    expect(getRoleLabel("admin")).toBe("Admin");
    expect(getRoleLabel("etudiant")).toBeNull();
  });

  it("dérive les options de langue de la liste partagée", () => {
    expect(LANGUE_OPTIONS.map((option) => option.value)).toEqual([...LANGUES]);
    expect(LANGUE_LABELS.fr).toBe("Français");
  });

  it("reconnaît uniquement les langues prises en charge", () => {
    expect(isLangue("fr")).toBe(true);
    expect(isLangue("en")).toBe(false);
  });
});
