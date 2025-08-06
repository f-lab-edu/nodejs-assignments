import { ArgsType, Field } from '@nestjs/graphql';
import { IsNotEmpty, IsString, Length } from 'class-validator';

@ArgsType()
export class GetDeviceByDeviceIdArgs {
  @Field({ description: '조회할 디바이스의 고유 식별자' })
  @IsNotEmpty({ message: '디바이스 식별자는 필수입니다' })
  @IsString({ message: '디바이스 식별자는 문자열이어야 합니다' })
  @Length(3, 100, { message: '디바이스 식별자는 3-100자 사이여야 합니다' })
  deviceId: string;
}