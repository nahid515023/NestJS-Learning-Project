import { Injectable, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { GenerateTokensProvider } from './generate-tokens.provider';
import { RefreshTokenDto } from '../dtos/refresh-token.dto';
import { UsersService } from 'src/users/users.service';
import { Users } from 'src/users/entity/user.entity';
import { ActiveUserData } from '../interfaces/active-user-data';

@Injectable()
export class GenerateRefreshTokensProvider {
  constructor(
    private readonly jwtService: JwtService,
    private readonly configService: ConfigService,
    private readonly generateTokensProvider: GenerateTokensProvider,
    private readonly usersService: UsersService,
  ) {}

  async refreshTokens(refreshTokenDto: RefreshTokenDto) {
    try {
      const { sub } = await this.jwtService.verifyAsync<Pick<ActiveUserData,'sub'>>(
        refreshTokenDto.refreshToken,
        {
          secret: this.configService.get<string>('jwtSecret.refresh'),
          audience: this.configService.get('jwtSecret.audience'),
          issuer: this.configService.get('jwtSecret.issuer'),
        },
      );

      const user = await this.usersService.findOne(sub);

      return await this.generateTokensProvider.generateTokens(user);
    } catch (error) {
        throw new UnauthorizedException()
    }
  }
}
