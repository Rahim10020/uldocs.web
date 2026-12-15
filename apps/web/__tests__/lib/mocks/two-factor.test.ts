import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { ApiError } from "@/lib/api/errors";
import {
  cancelMockTwoFactorSetup,
  completeMockTwoFactorLogin,
  createMockTwoFactorSetup,
  disableMockTwoFactor,
  getMockTwoFactorStatus,
  isMockTwoFactorEnabled,
  resetMockTwoFactor,
  resetMockTwoFactorLogin,
  startMockTwoFactorLogin,
  verifyMockTwoFactorSetup,
} from "@/lib/mocks/two-factor";

const store = new Map<string, string>();

beforeEach(() => {
  store.clear();
  resetMockTwoFactorLogin();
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
    expect(getMockTwoFactorStatus(501)).toEqual({
      enabled: false,
      recoveryCodesRemaining: 0,
    });

    const result = verifyMockTwoFactorSetup(501, {
      setupId: setup.setupId,
      code: "123456",
    });

    expect(result.enabled).toBe(true);
    expect(result.recoveryCodes).toHaveLength(5);
    expect(getMockTwoFactorStatus(501)).toEqual({
      enabled: true,
      recoveryCodesRemaining: 5,
    });
  });

  it("refuse un code mal formé sans consommer la configuration", () => {
    const setup = createMockTwoFactorSetup(502);

    expect(() =>
      verifyMockTwoFactorSetup(502, {
        setupId: setup.setupId,
        code: "12A",
      }),
    ).toThrow(ApiError);
    expect(getMockTwoFactorStatus(502)).toEqual({
      enabled: false,
      recoveryCodesRemaining: 0,
    });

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
    expect(getMockTwoFactorStatus(503)).toEqual({
      enabled: false,
      recoveryCodesRemaining: 0,
    });
  });
});

function enable(adminId: number): string[] {
  const setup = createMockTwoFactorSetup(adminId);
  return verifyMockTwoFactorSetup(adminId, {
    setupId: setup.setupId,
    code: "123456",
  }).recoveryCodes;
}

function errorOf(action: () => unknown): ApiError {
  try {
    action();
  } catch (error) {
    if (error instanceof ApiError) return error;
  }
  throw new Error("ApiError attendue");
}

describe("mock 2FA : connexion", () => {
  it("ne demande rien sans 2FA active", () => {
    expect(startMockTwoFactorLogin(601)).toBe(false);
    expect(errorOf(() => completeMockTwoFactorLogin("123456")).status).toBe(
      401,
    );
  });

  it("accepte un code à six chiffres une fois le mot de passe vérifié", () => {
    enable(602);

    expect(startMockTwoFactorLogin(602)).toBe(true);
    expect(completeMockTwoFactorLogin("123456")).toBe(602);
    // La vérification est consommée.
    expect(errorOf(() => completeMockTwoFactorLogin("123456")).status).toBe(
      401,
    );
  });

  it("consomme un code de secours, quelle que soit la casse", () => {
    const [first] = enable(603);
    startMockTwoFactorLogin(603);

    expect(
      completeMockTwoFactorLogin(
        first?.toLowerCase().replaceAll("-", "") ?? "",
      ),
    ).toBe(603);
    expect(getMockTwoFactorStatus(603).recoveryCodesRemaining).toBe(4);

    startMockTwoFactorLogin(603);
    expect(errorOf(() => completeMockTwoFactorLogin(first ?? "")).status).toBe(
      400,
    );
  });

  it("annule la vérification au cinquième code faux", () => {
    enable(604);
    startMockTwoFactorLogin(604);

    for (let attempt = 1; attempt <= 4; attempt += 1) {
      expect(errorOf(() => completeMockTwoFactorLogin("abc")).status).toBe(400);
    }
    expect(errorOf(() => completeMockTwoFactorLogin("abc")).status).toBe(401);
    expect(errorOf(() => completeMockTwoFactorLogin("123456")).status).toBe(
      401,
    );
  });
});

describe("mock 2FA : désactivation", () => {
  it("exige le mot de passe et un code valide", () => {
    enable(605);

    expect(
      errorOf(() =>
        disableMockTwoFactor(605, { motDePasse: "x", code: "123456" }, false),
      ).code,
    ).toBe("VALIDATION_ERROR");
    expect(
      errorOf(() =>
        disableMockTwoFactor(605, { motDePasse: "x", code: "nope" }, true),
      ).code,
    ).toBe("VALIDATION_ERROR");

    disableMockTwoFactor(605, { motDePasse: "x", code: "123456" }, true);
    expect(getMockTwoFactorStatus(605)).toEqual({
      enabled: false,
      recoveryCodesRemaining: 0,
    });
    expect(
      errorOf(() =>
        disableMockTwoFactor(605, { motDePasse: "x", code: "123456" }, true),
      ).code,
    ).toBe("CONFLICT");
  });
});

describe("mock 2FA : réinitialisation par un autre admin", () => {
  it("retire la 2FA active et annule la connexion en attente", () => {
    enable(606);
    startMockTwoFactorLogin(606);

    expect(resetMockTwoFactor(606)).toBe(true);
    expect(isMockTwoFactorEnabled(606)).toBe(false);
    expect(errorOf(() => completeMockTwoFactorLogin("123456")).status).toBe(
      401,
    );
    expect(resetMockTwoFactor(606)).toBe(false);
  });
});
