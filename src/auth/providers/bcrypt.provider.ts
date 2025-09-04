import { Injectable } from '@nestjs/common';
import { HashingProviders } from './hashing.provider';
import * as bcrypt from 'bcrypt';

@Injectable()
export class BcryptProviders implements HashingProviders {
  async hashPassword(data: string | Buffer): Promise<string> {
    const salt = await bcrypt.genSalt();
    return bcrypt.hash(data, salt);
  }
  async comparePassword(
    data: string | Buffer,
    encrypted: string,
  ): Promise<boolean> {
    return await bcrypt.compare(data, encrypted);
  }
}
