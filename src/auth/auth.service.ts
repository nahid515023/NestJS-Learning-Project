import { Injectable } from '@nestjs/common';
import { SinginDto } from './dtos/signin.dto';
import { SingInProvider } from './providers/sing-in.provider';
import { RefreshTokenDto } from './dtos/refresh-token.dto';
import { GenerateRefreshTokensProvider } from './providers/generate-refresh-tokens.provider';

@Injectable()
export class AuthService {
  constructor(
    private readonly singInProvider: SingInProvider,
    private readonly generateRefreshTokensProvider: GenerateRefreshTokensProvider,
  ) {}

  async signIn(signinDto: SinginDto) {
    return this.singInProvider.signIn(signinDto);
  }

  async refresh(refreshTokenDto: RefreshTokenDto) {
    return await this.generateRefreshTokensProvider.refreshTokens(
      refreshTokenDto,
    );
  }
}
