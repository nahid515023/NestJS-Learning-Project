import { Injectable, UnauthorizedException } from '@nestjs/common';
import { UsersService } from 'src/users/users.service';
import { SinginDto } from '../dtos/signin.dto';
import { HashingProviders } from './hashing.provider';
import { GenerateTokensProvider } from './generate-tokens.provider';

@Injectable()
export class SingInProvider {
  constructor(
    private readonly usersService: UsersService,
    private readonly hashingProviders: HashingProviders,
    private readonly generateTokensProvider: GenerateTokensProvider,
  ) {}
  async signIn(signinDto: SinginDto) {
    const user = await this.usersService.findOneByEmail(signinDto.email);

    if (
      !(await this.hashingProviders.comparePassword(
        signinDto.password,
        user.password,
      ))
    ) {
      throw new UnauthorizedException('Incorrect Password');
    }
    return await this.generateTokensProvider.generateTokens(user);
  }
}
