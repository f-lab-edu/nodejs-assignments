import { InputType, Field } from '@nestjs/graphql';
import { IsNotEmpty, IsString, IsOptional, IsIn, Length, Matches } from 'class-validator';

@InputType()
export class CreateDeviceInput {
  @Field({ description: '디바이스를 등록하는 사용자의 고유 ID' })
  @IsNotEmpty({ message: '사용자 ID는 필수입니다' })
  @IsString({ message: '사용자 ID는 문자열이어야 합니다' })
  @Matches(/^[a-zA-Z0-9-_]+$/, { 
    message: '사용자 ID는 영문, 숫자, 하이픈, 언더스코어만 포함할 수 있습니다' 
  })
  userId: string;
  
  @Field({ description: '디바이스의 고유 식별자 (MAC 주소, UUID 등)' })
  @IsNotEmpty({ message: '디바이스 ID는 필수입니다' })
  @IsString({ message: '디바이스 ID는 문자열이어야 합니다' })
  @Length(3, 100, { message: '디바이스 ID는 3-100자 사이여야 합니다' })
  deviceId: string;
  
  @Field({ description: '사용자가 지정한 디바이스 이름' })
  @IsNotEmpty({ message: '디바이스 이름은 필수입니다' })
  @IsString({ message: '디바이스 이름은 문자열이어야 합니다' })
  @Length(1, 50, { message: '디바이스 이름은 1-50자 사이여야 합니다' })
  deviceName: string;
  
  @Field({ nullable: true, description: '디바이스 종류' })
  @IsOptional()
  @IsString({ message: '디바이스 타입은 문자열이어야 합니다' })
  @IsIn(['mobile', 'desktop', 'tv', 'tablet', 'other'], {
    message: '디바이스 타입은 mobile, desktop, tv, tablet, other 중 하나여야 합니다'
  })
  deviceType?: string;
}