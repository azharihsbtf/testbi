import { PrismaService } from "../src/common/prisma.service.js";

// Integration test against a real Postgres.
// Defaults to the local Docker test database; CI will override TEST_DATABASE_URL.
const TEST_DATABASE_URL =
  process.env.TEST_DATABASE_URL ?? "postgresql://testbi:testbi@localhost:5433/testbi_test";

describe("PrismaService (real test database)", () => {
  let prisma: PrismaService;

  beforeAll(async () => {
    vi.stubEnv("DATABASE_URL", TEST_DATABASE_URL);
    prisma = new PrismaService();
    await prisma.onModuleInit();
  });

  afterAll(async () => {
    await prisma.onModuleDestroy();
    vi.unstubAllEnvs();
  });

  it("connects and runs a query", async () => {
    const rows = await prisma.$queryRaw<{ ok: number }[]>`SELECT 1 AS ok`;
    expect(rows[0].ok).toBe(1);
  });

  it("has the baseline migration applied", async () => {
    const rows = await prisma.$queryRaw<{ migration_name: string }[]>`
      SELECT migration_name FROM _prisma_migrations`;
    expect(rows.map((r) => r.migration_name)).toContain("20261201000000_init");
  });
});
