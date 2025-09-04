import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { Users } from 'src/users/entity/user.entity';
import { ActiveUserData } from '../interfaces/active-user-data';

@Injectable()
export class GenerateTokensProvider {
  constructor(
    private readonly jwtService: JwtService,
    private readonly configService: ConfigService,
  ) {}

  async signToken<T>(
    userId: number,
    expiresIn: string,
    secret: string,
    payload?: T,
  ): Promise<string> {
    return await this.jwtService.signAsync(
      {
        sub: userId,
        ...payload,
      },
      {
        secret,
        expiresIn,
        issuer: this.configService.get('jwtSecret.issuer'),
        audience: this.configService.get('jwtSecret.audience'),
      },
    );
  }

  async generateTokens(user: Users) {
    const accessToken = await this.signToken<Partial<ActiveUserData>>(
      user.id,
      this.configService.get<string>('jwtSecret.token_ttl')!,
      this.configService.get<string>('jwtSecret.access')!,
      { email: user.email },
    );
    const refreshToken = await this.signToken(
      user.id,
      this.configService.get<string>('jwtSecret.refresh_ttl')!,
      this.configService.get<string>('jwtSecret.refresh')!,
    );
    return {
      accessToken,
      refreshToken,
    };
  }
}
