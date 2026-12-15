import { beforeEach, vi } from "vitest";

// Aucune base de données en test : la configuration vit en mémoire et
// reprend ses valeurs par défaut avant chaque test.
vi.mock(
  "../../services/settings-store.js",
  () => import("./fake-settings-store.js"),
);

// Idem pour la 2FA : un stockage en mémoire, vidé avant chaque test.
vi.mock(
  "../../services/two-factor-store.js",
  () => import("./fake-two-factor-store.js"),
);

beforeEach(async () => {
  (await import("./fake-two-factor-store.js")).resetFakeTwoFactor();
  const fake = await import("./fake-settings-store.js");
  const settings = await import("../../services/settings-service.js");
  fake.resetFakeSettings();
  settings.clearSettingsCache?.();
});
