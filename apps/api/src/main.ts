import "dotenv/config"; // load apps/api/.env into process.env (local development)
import { NestFactory } from "@nestjs/core";
import { DocumentBuilder, SwaggerModule } from "@nestjs/swagger";
import { AppModule } from "./app.module.js";
import { configureApp } from "./app.setup.js";

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  configureApp(app);

  // OpenAPI docs, served at /api/docs.
  const config = new DocumentBuilder()
    .setTitle("TestBI API")
    .setDescription("REST API for the TestBI PCPM practice app.")
    .setVersion("0.1.0")
    .build();
  SwaggerModule.setup("api/docs", app, SwaggerModule.createDocument(app, config));

  // Port 4000 locally so it doesn't clash with Next.js on 3000. Render provides PORT.
  await app.listen(process.env.PORT ?? 4000);
}

void bootstrap();
