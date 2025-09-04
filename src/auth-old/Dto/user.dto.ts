import { IsEmail, IsNotEmpty, MaxLength, MinLength } from 'class-validator';

export class CreateUserDto {
  @IsNotEmpty({ message: 'Name is not empty!' })
  @MaxLength(50, { message: 'Maximum length is 50 characters!' })
  @MinLength(2, { message: 'Minimum length is 2 characters!' })
  name: string;

  @IsNotEmpty({ message: 'Email is not empty!' })
  @IsEmail({}, { message: 'Give me valid email!' })
  email: string;

  @IsNotEmpty({ message: 'Password is not empty!' })
  @MinLength(8, { message: 'Minimum length is 8 characters!' })
  password: string;
}
