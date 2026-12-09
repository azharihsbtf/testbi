import js from "@eslint/js";
import { defineConfig, globalIgnores } from "eslint/config";
import prettier from "eslint-config-prettier/flat";
import tseslint from "typescript-eslint";

/**
 * Shared ESLint rules for the non-Next packages (apps/api, packages/shared).
 * apps/web builds on eslint-config-next and only adds the Prettier part.
 * Prettier owns formatting; the `prettier` entry (last) disables any lint rule that conflicts.
 */
export const baseConfig = defineConfig([
  globalIgnores(["dist/**", "coverage/**", "src/generated/**"]),
  js.configs.recommended,
  tseslint.configs.recommended,
  prettier,
]);
