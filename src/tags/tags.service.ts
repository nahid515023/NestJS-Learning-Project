import { Injectable } from '@nestjs/common';
import { In, Repository } from 'typeorm';
import { Tags } from './entity/tag.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { CreateTagDto } from './dtos/create-tag.dto';

@Injectable()
export class TagsService {
  constructor(
    @InjectRepository(Tags)
    private readonly tagsRepository: Repository<Tags>,
  ) {}

  async create(createTagDto: CreateTagDto) {
    const newTag = this.tagsRepository.create(createTagDto);
    return await this.tagsRepository.save(newTag);
  }

  async findMultipleTags(tags?: number[]) {
    if (!tags) return [];
    const results = await this.tagsRepository.find({
      where: {
        id: In(tags),
      },
    });
    return results;
  }

  async getAllTags() {
    const results = await this.tagsRepository.find();
    return results;
  }

  async delete(id: number) {
    await this.tagsRepository.delete({ id });
    return {
      delete: true,
      id: id,
    };
  }

  async softDelete(id: number) {
    await this.tagsRepository.softDelete({ id });
    return {
      delete: true,
      id: id,
    };
  }
}
