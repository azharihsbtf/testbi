import type { INestApplication } from "@nestjs/common";

/**
 * App-wide configuration shared by main.ts and the e2e tests,
 * so tests exercise the same routing as production.
 * Global pipes, filters, and CORS get added here in later weeks.
 */
export function configureApp(app: INestApplication): void {
  // Every route lives under /api, except /health (used by Render and uptime monitors).
  app.setGlobalPrefix("api", { exclude: ["health"] });
}
