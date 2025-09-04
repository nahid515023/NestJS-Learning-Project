import { IsJSON, IsNotEmpty, IsString } from 'class-validator';

export class MetaOptionDto {
  @IsNotEmpty()
  @IsJSON()
  metaValue: string;
}
