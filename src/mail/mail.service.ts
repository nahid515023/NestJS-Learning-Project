import { Injectable } from '@nestjs/common';
import { Users } from 'src/users/entity/user.entity';
import { MailerService } from '@nestjs-modules/mailer';

@Injectable()
export class MailService {
    constructor(private readonly mailerService:MailerService){}

    async sendUserWelcome(user:Users):Promise<void>{
        await this.mailerService.sendMail({
            to:user.email,
            from:`Onboarding Team <support@nestjs-blog.com`,
            subject: 'Welcome to NestJs Blog',
            template:'./welcome',
            context:{
                name: user.firstName,
                email: user.email,
                loginUrl: 'http://localhost:3000',
            }
        })
    }
}
