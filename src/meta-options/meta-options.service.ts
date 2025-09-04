import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { MetaOption } from './Entity/meta-option.entity';
import { MetaOptionDto } from './dtos/create-post-meta-options.dto';

@Injectable()
export class MetaOptionsService {
  constructor(
    @InjectRepository(MetaOption)
    private readonly metaOptionRepository: Repository<MetaOption>,
  ) {}

  async create(metaOptionDto: MetaOptionDto) {
    let data = this.metaOptionRepository.create(metaOptionDto);
    data = await this.metaOptionRepository.save(data);
    return data;
  }
}
