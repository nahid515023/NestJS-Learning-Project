import { IsEmail, IsNotEmpty, MinLength } from 'class-validator';

export class LoginUserDto {
  @IsNotEmpty({ message: 'Email is not empty!' })
  @IsEmail({}, { message: 'Give me valid email!' })
  email: string;

  @IsNotEmpty({ message: 'Password is not empty!' })
  @MinLength(8, { message: 'Minimum length is 8 characters!' })
  password: string;
}
