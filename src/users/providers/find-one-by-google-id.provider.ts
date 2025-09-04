import { Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { Users } from '../entity/user.entity';
import { InjectRepository } from '@nestjs/typeorm';

@Injectable()
export class FindOneByGoogleIdProvider {
    constructor(
        @InjectRepository(Users)
        private readonly usersRepository : Repository<Users>
    ){}

    async findOneByGoogleId(googleId:string):Promise<Users|null>{
        return await this.usersRepository.findOneBy({googleId});
    }

}
