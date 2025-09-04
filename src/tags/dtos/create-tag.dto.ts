import { ApiProperty } from '@nestjs/swagger';
import {
  IsJSON,
  IsNotEmpty,
  IsOptional,
  IsString,
  IsUrl,
  MaxLength,
  MinLength,
} from 'class-validator';

export class CreateTagDto {
  @ApiProperty()
  @IsNotEmpty()
  @MaxLength(256)
  @MinLength(3)
  @IsString()
  name: string;

  @ApiProperty()
  @IsNotEmpty()
  @MaxLength(512)
  @MinLength(3)
  @IsString()
  slug: string;

  @ApiProperty()
  @IsOptional()
  @IsString()
  description?: string;

  @ApiProperty()
  @IsOptional()
  @IsJSON()
  schema?: string;

  @ApiProperty()
  @IsNotEmpty()
  @MaxLength(1024)
  @MinLength(3)
  @IsUrl()
  @IsOptional()
  featuredImageUrl?: string;
}
