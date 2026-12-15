import { beforeEach, vi } from "vitest";

// Aucune base de données en test : la configuration vit en mémoire et
// reprend ses valeurs par défaut avant chaque test.
vi.mock(
  "../../services/settings-store.js",
  () => import("./fake-settings-store.js"),
);

beforeEach(async () => {
  const fake = await import("./fake-settings-store.js");
  const settings = await import("../../services/settings-service.js");
  fake.resetFakeSettings();
  settings.clearSettingsCache?.();
});
