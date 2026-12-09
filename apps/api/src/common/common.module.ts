import { Global, Module } from "@nestjs/common";
import { HealthController } from "./health.controller.js";
import { PrismaService } from "./prisma.service.js";

/**
 * Cross-cutting pieces: health check and the shared database client now;
 * filters, pipes, and interceptors later. @Global makes PrismaService
 * injectable everywhere without importing CommonModule in each feature.
 */
@Global()
@Module({
  controllers: [HealthController],
  providers: [PrismaService],
  exports: [PrismaService],
})
export class CommonModule {}
