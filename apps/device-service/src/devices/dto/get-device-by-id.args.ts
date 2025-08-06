import { ArgsType, Field, ID } from '@nestjs/graphql';
import { IsNotEmpty, IsUUID } from 'class-validator';

@ArgsType()
export class GetDeviceByIdArgs {
  @Field(() => ID, { description: '조회할 디바이스의 시스템 ID' })
  @IsNotEmpty({ message: '디바이스 ID는 필수입니다' })
  @IsUUID('4', { message: '올바른 UUID 형식이어야 합니다' })
  id: string;
}