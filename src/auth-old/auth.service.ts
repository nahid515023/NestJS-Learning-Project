import {
  ConflictException,
  Injectable,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import { User } from './Entity/user.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { CreateUserDto } from './Dto/user.dto';
import { LoginUserDto } from './Dto/login.dto';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { ActiveUserData } from './interfaces/active-user-data.interface';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(User)
    private usersRepository: Repository<User>,
    private jwtService: JwtService,
    private configService: ConfigService,
  ) {}

  async register(userData: CreateUserDto): Promise<Omit<User, 'password'>> {
    const isExistUser = await this.usersRepository.findOneBy({
      email: userData.email,
    });
    if (isExistUser) throw new ConflictException('Email is already register!');
    const hashed = await this.hashedPassword(userData.password);
    const newUser = {
      name: userData.name,
      password: hashed,
      email: userData.email,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    const user = this.usersRepository.create(newUser);
    const savedUser = await this.usersRepository.save(user);
    const { password, ...result } = savedUser;
    return result;
  }

  async login(userData: LoginUserDto) {
    const user = await this.usersRepository.findOneBy({
      email: userData.email,
    });
    if (!user) throw new NotFoundException('User is not found!');
    const isValid = await this.verifyPassword(userData.password, user.password);
    if (!isValid) throw new UnauthorizedException('Password is incorret!');
    const { password, ...result } = user;
    const token = this.generateToken(user);
    return {
      result,
      ...token,
    };
  }

  async getAll(user: ActiveUserData) {
    console.log(user);
    return await this.usersRepository.find();
  }

  async refreshToken(token: string) {
    try {
      const refreshSecret = this.configService.get<string>('secret.refresh');
      const payload = await this.jwtService.verify(token, {
        secret: refreshSecret,
      });

      const user = await this.usersRepository.findOneBy({ id: payload.sub });
      if (!user) throw new UnauthorizedException('User not valid!');
      const accessToken = this.generateAccessToken(user);
      return { accessToken };
    } catch {
      throw new UnauthorizedException('Token is invalid!');
    }
  }

  private generateToken(user: User): {
    accessToken: string;
    refreshToken: string;
  } {
    return {
      accessToken: this.generateAccessToken(user),
      refreshToken: this.generateRefreshToken(user),
    };
  }

  private generateAccessToken(user: User): string {
    const payload = {
      sub: user.id,
      email: user.email,
      role: user.role,
    };
    const accessSecret = this.configService.get<string>('secret.access');
    return this.jwtService.sign(payload, {
      secret: accessSecret,
      expiresIn: '15m',
    });
  }

  private generateRefreshToken(user: User): string {
    const payload = {
      sub: user.id,
    };
    const refreshSecret = this.configService.get<string>('secret.refresh');
    return this.jwtService.sign(payload, {
      secret: refreshSecret,
      expiresIn: '7d',
    });
  }

  private async verifyPassword(
    password: string,
    hashedPassword: string,
  ): Promise<boolean> {
    return await bcrypt.compare(password, hashedPassword);
  }

  private async hashedPassword(password: string): Promise<string> {
    return await bcrypt.hash(password, 10);
  }
}
