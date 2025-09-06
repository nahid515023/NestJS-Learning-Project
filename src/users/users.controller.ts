import {
  Body,
  ClassSerializerInterceptor,
  Controller,
  DefaultValuePipe,
  Get,
  Param,
  Patch,
  Post,
  Query,
  UseInterceptors,
} from '@nestjs/common';
import { CreateUserDtos } from './dtos/create-user.dto';
import { UpdateUserDto } from './dtos/update-user.dto';
import { UsersService } from './users.service';
import { Users } from './entity/user.entity';
import { CreateManyUsersDto } from './dtos/create-many-users.dto';
import { AuthType } from 'src/auth/enums/auth-type.enum';
import { Auth } from 'src/auth/decorator/auth.decorator';
import { ActiveUser } from 'src/auth/decorator/active-user.decorator';
import type { ActiveUserData } from 'src/auth/interfaces/active-user-data';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get()
  getUser(
    @Query('limit', new DefaultValuePipe(10)) limit: number,
    @Query('page', new DefaultValuePipe(1)) page: number,
    @ActiveUser() user: ActiveUserData,
  ): Promise<Users[]> {
    console.log(user);
    return this.usersService.getUser(limit, page);
  }

  @Auth(AuthType.None)
  @UseInterceptors(ClassSerializerInterceptor)
  @Post()
  createUsers(
    @Body() createUserDto: CreateUserDtos,
  ): Promise<Omit<Users, 'password'>> {
    return this.usersService.create(createUserDto);
  }

  @Post('create-many')
  createManyUsers(@Body() createManyUsersDto: CreateManyUsersDto) {
    return this.usersService.createMany(createManyUsersDto);
  }

  @Auth(AuthType.None)
  @Patch(':id')
  updateUsers(@Body() updateUserDto: UpdateUserDto, @Param('id') id: number) {
    return {
      id,
      ...updateUserDto,
    };
  }
}
