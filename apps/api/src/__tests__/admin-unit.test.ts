import { describe, expect, it } from "vitest";
import { statsPointDates } from "../services/admin-store.js";

describe("statsPointDates", () => {
  const now = new Date("2026-12-15T18:30:00.000Z");

  it("donne un point par jour, du plus ancien à aujourd'hui (UTC)", () => {
    const dates = statsPointDates("7d", now);

    expect(dates).toHaveLength(7);
    expect(dates[0]?.toISOString()).toBe("2026-12-09T00:00:00.000Z");
    expect(dates[6]?.toISOString()).toBe("2026-12-15T00:00:00.000Z");
    expect(statsPointDates("30d", now)).toHaveLength(30);
  });

  it("donne un point par mois sur douze mois", () => {
    const dates = statsPointDates("12m", now);

    expect(dates).toHaveLength(12);
    expect(dates[0]?.toISOString()).toBe("2026-01-01T00:00:00.000Z");
    expect(dates[11]?.toISOString()).toBe("2026-12-01T00:00:00.000Z");
  });
});
