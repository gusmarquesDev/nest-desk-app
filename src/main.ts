import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
   app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,            // remove campos que não estão no DTO
      forbidNonWhitelisted: true, // erro 400 se mandar campo a mais
      transform: true,            // converte tipos (string do param -> number, etc.)
    }),
  );
  await app.listen(process.env.PORT ?? 3000);
}
await bootstrap();
