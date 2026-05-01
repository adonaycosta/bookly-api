import tsconfigPaths from "vite-tsconfig-paths";
import { defineConfig } from "vitest/config";

export default defineConfig({
  plugins: [tsconfigPaths()],
  test: {
    globals: true,
    dir: "src",
    coverage: {
      provider: "v8",
      include: ["src/use-cases/**"],
      exclude: ["tests/**", "**/factories/**"],
      reporter: ["text", "html", "json"],

      thresholds: {
        statements: 90,
        branches: 85,
        functions: 90,
        lines: 90,
      },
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
