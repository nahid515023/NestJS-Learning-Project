import { USER_ROLE_KEY } from '../constants/auth.constants';
import { UserRole } from '../Entity/user.entity';
import { SetMetadata } from '@nestjs/common';

export const Roles = (...roles: UserRole[]) =>
  SetMetadata(USER_ROLE_KEY, roles);
