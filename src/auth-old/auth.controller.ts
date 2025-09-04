import {
  Body,
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Post,
  UseGuards,
} from '@nestjs/common';
import { CreateUserDto } from './Dto/user.dto';
import { AuthService } from './auth.service';
import { LoginUserDto } from './Dto/login.dto';
import { UserRole } from './Entity/user.entity';
import { AuthTypeGuards } from './decorators/authtype.decorator';
import { AuthType } from './enums/auth-type.enums';
import { ActiveUser } from './decorators/active-user-data.decorator';
import type { ActiveUserData } from './interfaces/active-user-data.interface';
import { Roles } from './decorators/roles.decorator';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @AuthTypeGuards(AuthType.Bearer)
  @Roles(UserRole.USER)
  @Get('profile')
  getAll(@ActiveUser() user: ActiveUserData) {
    return this.authService.getAll(user);
  }

  @AuthTypeGuards(AuthType.None)
  @Post('register')
  @HttpCode(HttpStatus.CREATED)
  register(@Body() createUserDto: CreateUserDto) {
    return this.authService.register(createUserDto);
  }

  @AuthTypeGuards(AuthType.None)
  @Post('login')
  @HttpCode(HttpStatus.OK)
  login(@Body() loginUserDto: LoginUserDto) {
    return this.authService.login(loginUserDto);
  }

  @AuthTypeGuards(AuthType.None)
  @Post('refresh')
  refresh(@Body('token') token: string) {
    return this.authService.refreshToken(token);
  }
}
