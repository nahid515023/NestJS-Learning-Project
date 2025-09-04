import { ApiProperty, PartialType } from '@nestjs/swagger';
import { IsNotEmpty, IsNumber } from 'class-validator';
import { CreatePostDto } from './create-posts.dto';

export class PatchPostDto extends PartialType(CreatePostDto) {
  @ApiProperty()
  @IsNotEmpty()
  @IsNumber()
  id: number;
}
