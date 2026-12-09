import { defineConfig } from "eslint/config";
import { baseConfig } from "../../eslint.base.mjs";

export default defineConfig([
  baseConfig,
  {
    // Type-aware rules that catch real bugs in async-heavy NestJS code.
    files: ["**/*.ts"],
    languageOptions: {
      parserOptions: { projectService: true, tsconfigRootDir: import.meta.dirname },
    },
    rules: {
      "@typescript-eslint/no-floating-promises": "error", // a promise nobody awaits
      "@typescript-eslint/no-misused-promises": "error", // async fn where sync is expected
      "@typescript-eslint/await-thenable": "error", // await on a non-promise
    },
  },
]);
