import {
  forwardRef,
  Inject,
  Injectable,
  NotFoundException,
  RequestTimeoutException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { UsersService } from 'src/users/users.service';
import { Posts } from './entity/post.entity';
import { Repository } from 'typeorm';
import { CreatePostDto } from './dtos/create-posts.dto';
import { TagsService } from 'src/tags/tags.service';
import { PatchPostDto } from './dtos/patch-post.dto';
import { Tags } from 'src/tags/entity/tag.entity';
import { GetPostsDto } from './dtos/get-posts.dto';
import { PaginationService } from '../common/pagination/pagination.service';
import { Paginated } from 'src/common/pagination/Interfaces/paginated.interface';
import { Users } from 'src/users/entity/user.entity';

@Injectable()
export class PostsService {
  private user: any;

  constructor(
    @Inject(forwardRef(() => UsersService))
    private readonly usersService: UsersService,
    @InjectRepository(Posts)
    private readonly postsRepository: Repository<Posts>,
    private readonly tagsService: TagsService,
    private readonly paginationService: PaginationService,
  ) {}

  async create(createPostDto: CreatePostDto) {
    let author: Users | null = null;
    let tags: Tags[] | null = null;

    try {
      author = await this.usersService.findOne(createPostDto.authorId);
    } catch (err) {
      throw new RequestTimeoutException(
        'Uable to process your request at the moment please try later.',
      );
    }
    if (!author) throw new NotFoundException('Author id is not found!');

    try {
      tags = await this.tagsService.findMultipleTags(createPostDto.tags);
    } catch (err) {
      throw new RequestTimeoutException(
        'Uable to process your request at the moment please try later.',
      );
    }

    let post: Posts = this.postsRepository.create({
      ...createPostDto,
      metaOptions: createPostDto.metaOptions ?? undefined,
      author: author,
      tags: tags,
    });

    try {
      post = await this.postsRepository.save(post);
    } catch (err) {
      throw new RequestTimeoutException(
        'Uable to process your request at the moment please try later.',
      );
    }

    return post;
  }

  async getAllPosts(
    userid: number,
    postQuery: GetPostsDto,
  ): Promise<Paginated<Posts>> {
    const posts = await this.paginationService.paginateQuery<Posts>(
      postQuery,
      this.postsRepository,
    );
    return posts;
  }

  async remove(id: number) {
    try {
      await this.postsRepository.delete(id);
      return {
        delete: true,
        id,
      };
    } catch (err) {
      throw new RequestTimeoutException(
        'Uable to process your request at the moment please try later.',
      );
    }
  }

  async update(patchPostDto: PatchPostDto) {
    let post: Posts | null = null;

    try {
      post = await this.postsRepository.findOneBy({ id: patchPostDto.id });
    } catch (err) {
      throw new RequestTimeoutException(
        'Uable to process your request at the moment please try later.',
      );
    }

    if (!post) throw new NotFoundException('Update post is not found!');

    post.title = patchPostDto.title ?? post.title;
    post.content = patchPostDto.content ?? post.content;
    post.status = patchPostDto.status ?? post.status;
    post.postType = patchPostDto.postType ?? post.postType;
    post.slug = patchPostDto.slug ?? post.slug;
    post.featuredImageUrl =
      patchPostDto.featuredImageUrl ?? post.featuredImageUrl;
    post.publishOn = patchPostDto.publishOn ?? post.publishOn;

    if (patchPostDto.tags) {
      let tags: Tags[] | null = null;
      try {
        tags = await this.tagsService.findMultipleTags(patchPostDto.tags);
      } catch (err) {
        throw new RequestTimeoutException(
          'Uable to process your request at the moment please try later.',
        );
      }
      if (!tags)
        throw new NotFoundException(
          'Please check your tag Ids and ensure they are correct.',
        );
      post.tags = tags;
    }

    try {
      post = await this.postsRepository.save(post);
    } catch (err) {
      throw new RequestTimeoutException(
        'Uable to process your request at the moment please try later.',
      );
    }

    return post;
  }
}
