import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  // Add this line
  app.enableCors(); //This tells the browser to allow requests from any origin.
  // when we can create the like this way [app.enableCors({origin:'https:localhost:5173//my-lms-frontend.com})], it is more specific that allow only this request.
  
  // --- Add this line ---
  // app.useGlobalPipes(new ValidationPipe({
  //   whitelist: true, // Automatically strip non-DTO properties
  // }));

  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
