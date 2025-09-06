import { Module } from '@nestjs/common';
import { UploadController } from './upload.controller';
import { UploadService } from './upload.service';
import { MulterModule } from '@nestjs/platform-express';

@Module({
    imports:[MulterModule.register({
        dest: './upload/image'
    })],
    controllers:[UploadController],
    providers:[UploadService],
    exports:[UploadModule]
})
export class UploadModule {}
