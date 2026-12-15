import { describe, expect, it } from "vitest";
import { normalizeSearchText } from "@/lib/search-text";

describe("normalizeSearchText", () => {
  it.each([
    ["  Économie Générale ", "economie generale"],
    ["Œuvre", "oeuvre"],
    ["Cæsar", "caesar"],
    ["ÇA", "ca"],
  ])("%s → %s", (input, expected) => {
    expect(normalizeSearchText(input)).toBe(expected);
  });
});
