import { ArgsType, Field } from '@nestjs/graphql';
import { IsNotEmpty, IsString, Matches } from 'class-validator';

@ArgsType()
export class GetUserDevicesArgs {
  @Field({ description: '조회할 사용자 ID' })
  @IsNotEmpty({ message: '사용자 ID는 필수입니다' })
  @IsString({ message: '사용자 ID는 문자열이어야 합니다' })
  @Matches(/^[a-zA-Z0-9-_]+$/, { 
    message: '사용자 ID는 영문, 숫자, 하이픈, 언더스코어만 포함할 수 있습니다' 
  })
  userId: string;
}