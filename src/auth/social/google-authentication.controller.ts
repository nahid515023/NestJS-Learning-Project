import { Body, Controller, Post } from '@nestjs/common';
import { GoogleAuthenticationService } from './google-authentication.service';
import { GoogleTokenDto } from './dtos/google-token.dto';
import { AuthType } from '../enums/auth-type.enum';
import { Auth } from '../decorator/auth.decorator';

@Auth(AuthType.None)
@Controller('auth/google-authentication')
export class GoogleAuthenticationController {
    constructor(
        private readonly googleAuthenticationService:GoogleAuthenticationService
    ){}

    @Post()
    authenticate(@Body() googleTokenDto:GoogleTokenDto){
        return this.googleAuthenticationService.authentication(googleTokenDto);
    }
}
