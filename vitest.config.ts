import tsconfigPaths from "vite-tsconfig-paths";
import { defineConfig } from "vitest/config";

export default defineConfig({
  plugins: [tsconfigPaths()],
  test: {
    globals: true,
    dir: "src",
    coverage: {
      provider: "v8",
      reporter: ["text", "html"],
    },

    projects: [
      {
        extends: true,
        test: {
          name: "unit",
          dir: "src/use-cases",
        },
      },
      {
        extends: true,
        test: {
          name: "e2e",
          dir: "src/infra/controllers",
          environment: "./prisma/vitest-environment/prisma-test-environment.ts",
        },
      },
    ],
  },
});
