import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    environment: "node",
    include: ["src/**/*.test.ts"],
    setupFiles: ["src/__tests__/helpers/setup.ts"],
    env: {
      NODE_ENV: "test",
      BCRYPT_COST: "4",
      WEB_ORIGIN: "http://localhost:3000",
      SESSION_SECRET: "secret-de-test",
    },
  },
});
