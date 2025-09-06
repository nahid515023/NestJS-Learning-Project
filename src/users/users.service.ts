import {
  ConflictException,
  Injectable,
  RequestTimeoutException,
} from '@nestjs/common';
import { Repository } from 'typeorm';
import { Users } from './entity/user.entity';
import { CreateUserDtos } from './dtos/create-user.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { UsersCreateManyProvider } from './providers/users-create-many.provider';
import { CreateManyUsersDto } from './dtos/create-many-users.dto';
import { CreateUserProviders } from './providers/create-user.provider';
import { FindOneUserByEmailProvider } from './providers/find-one-user-by-email.provider';
import { FindOneByGoogleIdProvider } from './providers/find-one-by-google-id.provider';
import { GoogleUser } from './Interface/create-google-user';
import { CreateGoogleUserProvider } from './providers/create-google-user.provider';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(Users)
    private readonly usersRepository: Repository<Users>,
    private readonly usersCreateManyProvider: UsersCreateManyProvider,
    private readonly createUserProviders: CreateUserProviders,
    private readonly findOneUserByEmailProvider: FindOneUserByEmailProvider,
    private readonly findOneByGoogleIdProvider: FindOneByGoogleIdProvider,
    private readonly createGoogleUserProvider: CreateGoogleUserProvider,
  ) {}

  async create(
    createUserDtos: CreateUserDtos,
  ): Promise<Omit<Users, 'password'>> {
    return this.createUserProviders.create(createUserDtos);
  }

  async getUser(limit: number, page: number): Promise<Users[]> {
    const user = await this.usersRepository.find();
    return user;
  }

  async findOne(userid: number): Promise<Users> {
    let user: Users | null = null;

    try {
      user = await this.usersRepository.findOneBy({
        id: userid,
      });
    } catch (error) {
      throw new RequestTimeoutException(
        'Uable to process your request at the moment please try later.',
        {
          description: 'Error connecting to the database.',
        },
      );
    }

    if (!user) throw new ConflictException('User is not found.');

    return user;
  }

  async createMany(createManyUsersDto: CreateManyUsersDto) {
    return await this.usersCreateManyProvider.createMany(createManyUsersDto);
  }

  async findOneByEmail(email: string): Promise<Users> {
    return await this.findOneUserByEmailProvider.findOneByEmail(email);
  }

  async findOneByGoogleId(googleId: string): Promise<Users | null> {
    return await this.findOneByGoogleIdProvider.findOneByGoogleId(googleId);
  }

  async createUserByGoogle(googleUser: GoogleUser) {
    return await this.createGoogleUserProvider.createGoogleUser(googleUser);
  }
}
