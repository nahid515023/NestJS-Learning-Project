import { Global, Module } from '@nestjs/common';
import { MailService } from './mail.service';
import { MailerModule } from '@nestjs-modules/mailer';
import { ConfigService } from '@nestjs/config';
import { join } from 'node:path';
import {EjsAdapter} from '@nestjs-modules/mailer/dist/adapters/ejs.adapter'
import { strict } from 'node:assert';

@Global()
@Module({
  imports:[
    MailerModule.forRootAsync({
      inject:[ConfigService],
      useFactory: async(config:ConfigService)=>({
        transport:{
          host: config.get('smtp.host'),
          port: config.get('smtp.port'),
          auth:{
            user:config.get('smtp.username'),
            pass: config.get('smtp.password')
          }
        },
        defaults:{
          from: `My Blog <no-reply@nestjs-blog.com>`
        },
        template:{
          dir: join(__dirname,'templates'),
          adapter: new EjsAdapter(),
          options:{
            strict: false,
          }
        }
      }),
  
    })
  ],
  providers: [MailService],
  exports:[MailService]
})
export class MailModule {}
