import {
  Body,
  Controller,
  DefaultValuePipe,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { UsersService } from '../users/users.service';
import { PostsService } from './posts.service';
import { ApiOperation, ApiQuery, ApiResponse } from '@nestjs/swagger';
import { CreatePostDto } from './dtos/create-posts.dto';
import { PatchPostDto } from './dtos/patch-post.dto';
import { GetPostsDto } from './dtos/get-posts.dto';
import { Paginated } from 'src/common/pagination/Interfaces/paginated.interface';
import { Posts } from './entity/post.entity';

@Controller('posts')
export class PostsController {
  constructor(
    private readonly usersService: UsersService,
    private readonly postsService: PostsService,
  ) {}

  @ApiOperation({
    summary: 'Fetches a list of registered users on the application',
  })
  @ApiResponse({
    status: 200,
    description: 'Posts fetches successfuly',
  })
  @ApiQuery({
    required: false,
    name: 'limit',
    type: 'number',
    description: 'The number of entries return per query',
    default: 10,
  })
  @ApiQuery({
    required: false,
    name: 'page',
    type: 'number',
    description: 'The number of page showing',
    default: 1,
  })
  @Get('/:userId')
  getPosts(
    @Param('userId') userId: number,
    @Query() postQuery: GetPostsDto,
  ): Promise<Paginated<Posts>> {
    return this.postsService.getAllPosts(userId, postQuery);
  }

  @ApiOperation({
    summary: 'Update a block post',
  })
  @ApiResponse({
    status: 200,
    description: 'You get a 200 response if your post is created successfully',
  })
  @Patch()
  updatePost(@Body() patchPostDto: PatchPostDto) {
    return this.postsService.update(patchPostDto);
  }

  @ApiOperation({
    summary: 'Create a block post',
  })
  @ApiResponse({
    status: 201,
    description: 'You get a 201 response if your post is created successfully',
  })
  @Post()
  createPost(@Body() creatPostDto: CreatePostDto) {
    return this.postsService.create(creatPostDto);
  }

  @ApiOperation({ summary: 'Delete post by postId' })
  @Delete()
  remove(@Query('id') id: number) {
    return this.postsService.remove(id);
  }
}
