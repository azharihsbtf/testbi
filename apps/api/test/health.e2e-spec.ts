import { Test } from "@nestjs/testing";
import type { INestApplication } from "@nestjs/common";
import request from "supertest";
import { AppModule } from "../src/app.module.js";
import { configureApp } from "../src/app.setup.js";
import { PrismaService } from "../src/common/prisma.service.js";

describe("Routing (e2e)", () => {
  let app: INestApplication;

  beforeAll(async () => {
    const moduleRef = await Test.createTestingModule({ imports: [AppModule] })
      // Routing tests don't touch the database, so swap in an empty stand-in.
      .overrideProvider(PrismaService)
      .useValue({})
      .compile();
    app = moduleRef.createNestApplication();
    configureApp(app);
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  it("serves GET /health outside the /api prefix", async () => {
    await request(app.getHttpServer()).get("/health").expect(200).expect({ status: "ok" });
  });

  it("does not serve /api/health", async () => {
    await request(app.getHttpServer()).get("/api/health").expect(404);
  });
});
