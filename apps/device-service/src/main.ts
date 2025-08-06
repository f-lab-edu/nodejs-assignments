import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  
  // Validation 설정
  app.useGlobalPipes(new ValidationPipe({
    whitelist: true, // DTO에 정의되지 않은 속성은 제거
    forbidNonWhitelisted: true, // DTO에 정의되지 않은 속성이 있으면 에러
    transform: true, // 요청 데이터를 DTO 타입으로 자동 변환
    transformOptions: {
      enableImplicitConversion: true, // 암시적 타입 변환 허용
    },
  }));
  
  // CORS 설정
  app.enableCors();
  
  // 글로벌 프리픽스 설정
  app.setGlobalPrefix('api/v1');
  
  const port = process.env.PORT || 3002;
  await app.listen(port);
  
  console.log(`🚀 Device Service is running on: http://localhost:${port}`);
}

bootstrap();