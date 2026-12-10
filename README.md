# TestBI

[![CI](https://github.com/azharihsbtf/testbi/actions/workflows/ci.yml/badge.svg)](https://github.com/azharihsbtf/testbi/actions/workflows/ci.yml)

A bilingual (Indonesian/English) practice platform for Bank Indonesia's **PCPM** written selection, built around timed tryouts and an AI tutor that explains concepts on demand.

> **Status: Week 1 of 14, project skeleton (`v0.1.0-setup`).** The monorepo, tooling, database, and CI are in place. There are no user-facing features yet.

## Planned MVP

- Timed tryouts for the Basic Potential Test and the Technical Test, with scoring and answer review
- An AI chatbot tutor that explains the concept behind a question, not just the answer
- A progress dashboard (score trend, accuracy per sub-category)
- A fully bilingual UI (ID/EN)

## Tech stack

| Area     | Choice                                                                           |
| -------- | -------------------------------------------------------------------------------- |
| Frontend | Next.js 16 (App Router), React 19, Tailwind CSS 4, shadcn/ui, next-intl          |
| Backend  | NestJS 12 (ESM), Swagger/OpenAPI                                                 |
| Database | PostgreSQL 17 with Prisma 7 (Docker locally, Neon in production)                 |
| Testing  | Vitest + Supertest (API, real Postgres), Vitest + Testing Library (web, later)   |
| Tooling  | npm workspaces, ESLint 9, Prettier, Husky + lint-staged, GitHub Actions          |
| Planned  | Better Auth, Google Gemini (behind a provider interface), Vercel + Render + Neon |

## Repository layout

```
apps/web         Next.js frontend
apps/api         NestJS backend (Prisma schema and migrations in apps/api/prisma)
packages/shared  Shared TypeScript types and constants
docker/          Local Postgres init scripts
```

## Getting started

**Prerequisites:** Node.js `^20.19` or `>=22.12`, Docker Desktop, Git.

```bash
# 1. Install dependencies (also sets up the git hooks)
npm install

# 2. Start the local Postgres (host port 5433; databases: testbi, testbi_test)
docker compose up -d

# 3. Create the API env file (the defaults match docker-compose.yml)
cp apps/api/.env.example apps/api/.env      # PowerShell: Copy-Item apps\api\.env.example apps\api\.env

# 4. Generate the Prisma client and apply the migrations
npm run prisma:generate -w api
npm run prisma:deploy -w api

# 5. Run the apps
npm run start:dev -w api    # API:  http://localhost:4000   (docs: /api/docs, health: /health)
npm run dev -w web          # Web:  http://localhost:3000
```

To run the integration tests, also apply the migrations to the test database:

```bash
DIRECT_URL="postgresql://testbi:testbi@localhost:5433/testbi_test" npm run prisma:deploy -w api
# PowerShell: $env:DIRECT_URL = "..." ; npm run prisma:deploy -w api ; Remove-Item Env:DIRECT_URL
```

## Useful commands

| Command                   | What it does                                 |
| ------------------------- | -------------------------------------------- |
| `npm run lint`            | ESLint in every workspace                    |
| `npm run typecheck`       | TypeScript check in every workspace          |
| `npm run format`          | Format the whole repo with Prettier          |
| `npm test -w api`         | API unit tests                               |
| `npm run test:e2e -w api` | API integration tests (needs Docker running) |

CI runs the formatting check, lint, and typecheck on every pull request and every push to `main`.

## Contributing workflow

Short-lived feature branches, pull requests (even solo), Conventional Commits, and squash merges. A pre-commit hook formats and lints staged files.
