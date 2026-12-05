import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { ApiError } from "@/lib/api/errors";
import {
  cancelMockTwoFactorSetup,
  createMockTwoFactorSetup,
  getMockTwoFactorStatus,
  verifyMockTwoFactorSetup,
} from "@/lib/mocks/two-factor";

const store = new Map<string, string>();

beforeEach(() => {
  store.clear();
  vi.stubGlobal("window", {
    localStorage: {
      getItem: (key: string) => store.get(key) ?? null,
      setItem: (key: string, value: string) => store.set(key, value),
    },
  });
});

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("mock 2FA admin", () => {
  it("ne l'active qu'après la vérification et renvoie cinq codes de secours", () => {
    const setup = createMockTwoFactorSetup(501);

    expect(setup.manualKey).toBe("JBSW Y3DP EHPK 3PXP");
    expect(setup.qrCodeImageUrl).toBe("/mock-2fa-qr.png");
    expect(getMockTwoFactorStatus(501)).toEqual({ enabled: false });

    const result = verifyMockTwoFactorSetup(501, {
      setupId: setup.setupId,
      code: "123456",
    });

    expect(result.enabled).toBe(true);
    expect(result.recoveryCodes).toHaveLength(5);
    expect(getMockTwoFactorStatus(501)).toEqual({ enabled: true });
  });

  it("refuse un code mal formé sans consommer la configuration", () => {
    const setup = createMockTwoFactorSetup(502);

    expect(() =>
      verifyMockTwoFactorSetup(502, {
        setupId: setup.setupId,
        code: "12A",
      }),
    ).toThrow(ApiError);
    expect(getMockTwoFactorStatus(502)).toEqual({ enabled: false });

    expect(
      verifyMockTwoFactorSetup(502, {
        setupId: setup.setupId,
        code: "654321",
      }).enabled,
    ).toBe(true);
  });

  it("annule et invalide la configuration provisoire", () => {
    const setup = createMockTwoFactorSetup(503);
    cancelMockTwoFactorSetup(503);

    expect(() =>
      verifyMockTwoFactorSetup(503, {
        setupId: setup.setupId,
        code: "123456",
      }),
    ).toThrow(ApiError);
    expect(getMockTwoFactorStatus(503)).toEqual({ enabled: false });
  });
});
