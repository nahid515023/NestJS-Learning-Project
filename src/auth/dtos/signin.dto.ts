import { ApiProperty } from '@nestjs/swagger';
import {
  IsEmail,
  IsNotEmpty,
  IsString,
  MaxLength,
  MinLength,
} from 'class-validator';

export class SinginDto {
  @ApiProperty({
    type: 'string',
    example: 'example@email.com',
  })
  @IsNotEmpty()
  @IsEmail()
  email: string;

  @ApiProperty({
    type: 'string',
    description: 'Password at last 8 cherater.',
  })
  @IsNotEmpty()
  @IsString()
  @MaxLength(96)
  @MinLength(8)
  password: string;
}
