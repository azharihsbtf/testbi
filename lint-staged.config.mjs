// Runs on staged files only (see .husky/pre-commit).
// Each package's ESLint config lives in that package, so ESLint runs through
// `npm run lint:fix -w <package>`, which executes from the package directory.
export default {
  "apps/api/**/*.ts": ["npm run lint:fix -w api --", "prettier --write --ignore-unknown"],
  "apps/web/**/*.{ts,tsx,js,jsx}": [
    "npm run lint:fix -w web --",
    "prettier --write --ignore-unknown",
  ],
  "packages/shared/**/*.ts": [
    "npm run lint:fix -w @testbi/shared --",
    "prettier --write --ignore-unknown",
  ],
  // Everything else Prettier understands. No overlap with the patterns above,
  // so two tasks never rewrite the same file at once.
  "*.{mjs,json,md,css,yml,yaml}": "prettier --write --ignore-unknown",
};
