import { describe, expect, it } from "vitest";
import {
  generateRecoveryCodes,
  hashRecoveryCode,
  normalizeRecoveryCode,
  RECOVERY_CODE_COUNT,
} from "../utils/recovery-codes.js";
import {
  decryptSecret,
  encryptSecret,
  parseSecretKey,
} from "../utils/secret-box.js";
import {
  base32Decode,
  base32Encode,
  formatManualKey,
  generateTotpSecret,
  hotp,
  matchTotp,
  otpauthUri,
  totpStep,
} from "../utils/totp.js";

// Secret des vecteurs de test des RFC 4226 et 6238 (HMAC-SHA1).
const RFC_SECRET = Buffer.from("12345678901234567890", "ascii");
const RFC_SECRET_B32 = base32Encode(RFC_SECRET);

describe("TOTP (RFC 4226 / 6238)", () => {
  it("reproduit les vecteurs HOTP de la RFC 4226", () => {
    const expected = [
      "755224",
      "287082",
      "359152",
      "969429",
      "338314",
      "254676",
      "287922",
      "162583",
      "399871",
      "520489",
    ];

    expect(expected.map((_, counter) => hotp(RFC_SECRET, counter))).toEqual(
      expected,
    );
  });

  it.each([
    [59, "287082"],
    [1111111109, "081804"],
    [1111111111, "050471"],
    [1234567890, "005924"],
    [2000000000, "279037"],
    [20000000000, "353130"],
  ])("reproduit le vecteur TOTP de la RFC 6238 à T=%i", (seconds, code) => {
    const now = new Date(seconds * 1000);
    expect(hotp(RFC_SECRET, totpStep(now))).toBe(code);
    expect(matchTotp(RFC_SECRET_B32, code, now, null)).toBe(totpStep(now));
  });

  it("tolère une période d'écart et pas davantage", () => {
    const now = new Date(1_700_000_000_000);
    const step = totpStep(now);
    const codeAt = (delta: number) => hotp(RFC_SECRET, step + delta);

    expect(matchTotp(RFC_SECRET_B32, codeAt(-1), now, null)).toBe(step - 1);
    expect(matchTotp(RFC_SECRET_B32, codeAt(1), now, null)).toBe(step + 1);
    expect(matchTotp(RFC_SECRET_B32, codeAt(-2), now, null)).toBeNull();
    expect(matchTotp(RFC_SECRET_B32, codeAt(2), now, null)).toBeNull();
  });

  it("refuse un code d'une période déjà utilisée", () => {
    const now = new Date(1_700_000_000_000);
    const step = totpStep(now);
    const code = hotp(RFC_SECRET, step);

    expect(matchTotp(RFC_SECRET_B32, code, now, step)).toBeNull();
    expect(matchTotp(RFC_SECRET_B32, code, now, step - 1)).toBe(step);
  });

  it("refuse ce qui n'est pas six chiffres", () => {
    const now = new Date();
    for (const code of ["", "12345", "1234567", "12a456", " 123456"]) {
      expect(matchTotp(RFC_SECRET_B32, code, now, null)).toBeNull();
    }
  });

  it("encode et décode le base32 sans perte", () => {
    expect(base32Encode(Buffer.from("foobar"))).toBe("MZXW6YTBOI");
    expect(base32Decode("mzxw 6ytb-oi").toString()).toBe("foobar");

    const secret = generateTotpSecret();
    expect(secret).toMatch(/^[A-Z2-7]{32}$/);
    expect(base32Encode(base32Decode(secret))).toBe(secret);
    expect(formatManualKey("ABCDEFGHIJ")).toBe("ABCD EFGH IJ");
  });

  it("construit l'URI otpauth lue par les applications", () => {
    const uri = new URL(
      otpauthUri({ issuer: "UL Docs", account: "a@b.tg", secret: "ABC" }),
    );

    expect(uri.protocol).toBe("otpauth:");
    expect(uri.host).toBe("totp");
    expect(decodeURIComponent(uri.pathname)).toBe("/UL Docs:a@b.tg");
    expect(uri.searchParams.get("secret")).toBe("ABC");
    expect(uri.searchParams.get("issuer")).toBe("UL Docs");
    expect(uri.searchParams.get("digits")).toBe("6");
    expect(uri.searchParams.get("period")).toBe("30");
  });
});

describe("chiffrement du secret", () => {
  const key = parseSecretKey(Buffer.alloc(32, 7).toString("base64"));

  it("refuse une clé qui n'a pas 32 octets", () => {
    expect(parseSecretKey("")).toBeNull();
    expect(parseSecretKey(Buffer.alloc(16).toString("base64"))).toBeNull();
    expect(key).not.toBeNull();
  });

  it("déchiffre ce qu'il chiffre, avec un IV différent à chaque fois", () => {
    if (!key) throw new Error("clé de test");
    const a = encryptSecret("JBSWY3DPEHPK3PXP", key);
    const b = encryptSecret("JBSWY3DPEHPK3PXP", key);

    expect(a).not.toBe(b);
    expect(a).not.toContain("JBSWY3DPEHPK3PXP");
    expect(decryptSecret(a, key)).toBe("JBSWY3DPEHPK3PXP");
  });

  it("rejette un contenu altéré ou une autre clé", () => {
    if (!key) throw new Error("clé de test");
    const blob = encryptSecret("secret", key);
    const [version, iv, tag, data] = blob.split(":");
    const altered = [version, iv, tag, `${data?.slice(0, -2)}AA`].join(":");

    expect(() => decryptSecret(altered, key)).toThrow();
    expect(() => decryptSecret(blob, Buffer.alloc(32, 1))).toThrow();
    expect(() => decryptSecret("n'importe quoi", key)).toThrow();
  });
});

describe("codes de secours", () => {
  it("génère cinq codes distincts au format XXXX-XXXX-XXXX", () => {
    const codes = generateRecoveryCodes();

    expect(codes).toHaveLength(RECOVERY_CODE_COUNT);
    expect(new Set(codes).size).toBe(RECOVERY_CODE_COUNT);
    for (const code of codes) {
      expect(code).toMatch(/^[A-Z2-9]{4}-[A-Z2-9]{4}-[A-Z2-9]{4}$/);
    }
  });

  it("ignore la casse, les espaces et les tirets", () => {
    expect(normalizeRecoveryCode(" abcd-efgh-2345 ")).toBe("ABCDEFGH2345");
    expect(hashRecoveryCode("abcd efgh 2345")).toBe(
      hashRecoveryCode("ABCD-EFGH-2345"),
    );
    expect(normalizeRecoveryCode("123456")).toBeNull();
    expect(normalizeRecoveryCode("ABCD-EFGH-234")).toBeNull();
  });
});
