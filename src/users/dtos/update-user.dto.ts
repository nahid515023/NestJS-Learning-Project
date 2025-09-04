import { PartialType } from '@nestjs/swagger';
import { CreateUserDtos } from './create-user.dto';

export class UpdateUserDto extends PartialType(CreateUserDtos) {}
