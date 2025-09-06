import { Controller, Post, UploadedFile, UploadedFiles, UseInterceptors } from '@nestjs/common';
import { FilesInterceptor } from '@nestjs/platform-express';
import { Auth } from 'src/auth/decorator/auth.decorator';
import { AuthType } from 'src/auth/enums/auth-type.enum';
import { FileValidationPipe } from './file-validation.pipe';

@Auth(AuthType.None)
@Controller('upload')
export class UploadController {
    @Post()
    @UseInterceptors(FilesInterceptor('files', 10)) // Allow up to 10 files
    uploadFile(@UploadedFiles() files: Array<Express.Multer.File>){
        console.log('upload completed',files)
        return files
    }
}
