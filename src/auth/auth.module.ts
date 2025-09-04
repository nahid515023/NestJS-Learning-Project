import { forwardRef, Module } from '@nestjs/common';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { HashingProviders } from './providers/hashing.provider';
import { BcryptProviders } from './providers/bcrypt.provider';
import { UsersModule } from 'src/users/users.module';
import { SingInProvider } from './providers/sing-in.provider';
import { JwtModule } from '@nestjs/jwt';
import { GenerateTokensProvider } from './providers/generate-tokens.provider';
import { GenerateRefreshTokensProvider } from './providers/generate-refresh-tokens.provider';
import { GoogleAuthenticationController } from './social/google-authentication.controller';
import { GoogleAuthenticationService } from './social/google-authentication.service';

@Module({
  controllers: [AuthController, GoogleAuthenticationController],
  providers: [
    AuthService,
    {
      provide: HashingProviders,
      useClass: BcryptProviders,
    },
    SingInProvider,
    GenerateTokensProvider,
    GenerateRefreshTokensProvider,
    GoogleAuthenticationService,
  ],
  imports: [
    forwardRef(() => UsersModule),
    JwtModule.register({
      global: true,
    }),
  ],
  exports: [AuthService, HashingProviders],
})
export class AuthModule {}
