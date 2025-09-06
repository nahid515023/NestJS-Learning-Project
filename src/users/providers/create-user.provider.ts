import {
  ConflictException,
  Injectable,
  RequestTimeoutException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { CreateUserDtos } from 'src/users/dtos/create-user.dto';
import { Users } from 'src/users/entity/user.entity';
import { Repository } from 'typeorm';
import { HashingProviders } from 'src/auth/providers/hashing.provider';
import { MailService } from '../../mail/mail.service';

@Injectable()
export class CreateUserProviders {
  constructor(
    @InjectRepository(Users)
    private readonly usersRepository: Repository<Users>,
    private readonly hashingProviders: HashingProviders,
    private readonly mailService:MailService
  ) {}

  async create(
    createUserDtos: CreateUserDtos,
  ): Promise<Omit<Users, 'password'>> {
    let user: Users | null = null;

    try {
      user = await this.usersRepository.findOneBy({
        email: createUserDtos.email,
      });
    } catch (error) {
      throw new RequestTimeoutException(
        'Uable to process your request at the moment please try later.',
        {
          description: 'Error connecting to the database.',
        },
      );
    }

    if (user)
      throw new ConflictException(
        'The user already exists, please check your email.',
      );

    const newUserData: CreateUserDtos = {
      ...createUserDtos,
      password: await this.hashingProviders.hashPassword(
        createUserDtos.password,
      ),
    };

    let newUser = this.usersRepository.create(newUserData);

    try {
      newUser = await this.usersRepository.save(newUser);
    } catch (error) {
      throw new RequestTimeoutException(
        'Uable to process your request at the moment please try later.',
        {
          description: 'Error connecting to the database.',
        },
      );
    }

    try{
      await this.mailService.sendUserWelcome(newUser);
    }catch(error){
      throw new RequestTimeoutException(error);
    }
    return newUser;
  }
}
