import {
  Body,
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Post,
} from '@nestjs/common';
import { MetaOptionsService } from './meta-options.service';
import { MetaOptionDto } from './dtos/create-post-meta-options.dto';

@Controller('meta-options')
export class MetaOptionsController {
  constructor(private readonly metaOptionsService: MetaOptionsService) {}
  @Post()
  @HttpCode(HttpStatus.CREATED)
  create(@Body() metaOptionDto: MetaOptionDto) {
    return this.metaOptionsService.create(metaOptionDto);
  }
}
