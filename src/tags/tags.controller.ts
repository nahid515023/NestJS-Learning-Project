import { Body, Controller, Delete, Get, Post, Query } from '@nestjs/common';
import { TagsService } from './tags.service';
import { CreateTagDto } from './dtos/create-tag.dto';

@Controller('tags')
export class TagsController {
  constructor(private readonly tagsService: TagsService) {}

  @Get()
  getAllTags() {
    return this.tagsService.getAllTags();
  }

  @Post()
  create(@Body() createTagDto: CreateTagDto) {
    return this.tagsService.create(createTagDto);
  }

  @Delete()
  delete(@Query('id') id: number) {
    return this.tagsService.delete(id);
  }

  @Delete('soft-delete')
  softDelete(@Query('id') id: number) {
    return this.tagsService.softDelete(id);
  }
}
