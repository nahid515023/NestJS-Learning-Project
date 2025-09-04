import { SetMetadata } from '@nestjs/common';
import { AUTH_TYPE_KEY } from '../constants/auth.constants';
import { AuthType } from '../enums/auth-type.enums';

export const AuthTypeGuards = (...authType: AuthType[]) =>
  SetMetadata(AUTH_TYPE_KEY, authType);
