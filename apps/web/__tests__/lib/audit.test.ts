import { describe, expect, it } from "vitest";
import {
  AUDIT_ACTION_OPTIONS,
  AUDIT_PERIOD_OPTIONS,
  DEFAULT_AUDIT_PERIOD,
  formatAuditDate,
} from "@/lib/audit";

describe("audit labels and formatting", () => {
  it("exposes every shared audit action as a filter option", () => {
    expect(AUDIT_ACTION_OPTIONS).toHaveLength(12);
    expect(AUDIT_ACTION_OPTIONS[0]).toMatchObject({
      value: "document_cree",
      label: "a importé",
    });
    expect(
      AUDIT_ACTION_OPTIONS.find(({ value }) => value === "document_supprime"),
    ).toMatchObject({ label: "a supprimé" });
  });

  it("offers the two supported periods and defaults to 30 days", () => {
    expect(AUDIT_PERIOD_OPTIONS.map(({ value }) => value)).toEqual([
      "7d",
      "30d",
    ]);
    expect(DEFAULT_AUDIT_PERIOD).toBe("30d");
  });

  it("formats a timestamp as a French date and time", () => {
    expect(formatAuditDate("2026-10-12T14:30:00.000Z")).toBe(
      "12/10/2026 à 14:30",
    );
  });

  it("returns an empty string for an invalid timestamp", () => {
    expect(formatAuditDate("not-a-date")).toBe("");
  });
});
