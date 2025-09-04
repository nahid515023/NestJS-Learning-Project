import { Injectable, OnModuleInit, UnauthorizedException } from '@nestjs/common';
import { OAuth2Client } from 'google-auth-library';
import { ConfigService } from '@nestjs/config';
import { GoogleTokenDto } from './dtos/google-token.dto';
import { UsersService } from 'src/users/users.service';
import { GenerateTokensProvider } from '../providers/generate-tokens.provider';

@Injectable()
export class GoogleAuthenticationService implements OnModuleInit {
    private oauthClient: OAuth2Client;

    constructor(
        private readonly configService:ConfigService,
        private readonly usersService:UsersService,
        private readonly generateTokensProvider:GenerateTokensProvider
    ){}

    onModuleInit() {
        const clientId = this.configService.get('google.client_id');
        const clientSecret = this.configService.get('google.client_secret');
        this.oauthClient = new OAuth2Client(clientId,clientSecret)
    }

    public async authentication(googleTokenDto:GoogleTokenDto){

        const loginTicket = await this.oauthClient.verifyIdToken({
            idToken: googleTokenDto.token,
        })

        console.log(loginTicket)

        const payload = loginTicket.getPayload();
        
        if (!payload) {
            throw new UnauthorizedException('Invalid token payload');
        }

        const user = await this.usersService.findOneByGoogleId(payload.sub)

        if(user){
            return this.generateTokensProvider.generateTokens(user)
        }
 
    }
}
