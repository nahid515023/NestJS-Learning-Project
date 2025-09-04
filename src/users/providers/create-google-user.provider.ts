import { ConflictException, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Users } from '../entity/user.entity';
import { Repository } from 'typeorm';
import { GoogleUser } from '../Interface/create-google-user';

@Injectable()
export class CreateGoogleUserProvider {
    constructor(
        @InjectRepository(Users)
        private readonly usersRepository: Repository<Users>,
    ){}

    async createGoogleUser(googleUser:GoogleUser){
        try{
            const user = this.usersRepository.create(googleUser);
            return await this.usersRepository.save(user);
        }catch(error){
            throw new ConflictException(error,{
                description: 'Could Not Create A New User'
            })
        }
    }
}
