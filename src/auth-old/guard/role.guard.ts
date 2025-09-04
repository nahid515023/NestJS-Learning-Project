import {
  Injectable,
  CanActivate,
  ExecutionContext,
  UnauthorizedException,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { USER_ROLE_KEY } from '../constants/auth.constants';
import { UserRole } from '../Entity/user.entity';
import { ActiveUserData } from '../interfaces/active-user-data.interface';

@Injectable()
export class RoleGuard implements CanActivate {
  constructor(private reflector: Reflector) {}
  canActivate(context: ExecutionContext): boolean {
    const roles: UserRole[] = this.reflector.getAllAndOverride(USER_ROLE_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);
    if (!roles) return true;

    const request = context.switchToHttp().getRequest();
    const user: ActiveUserData = request.user;

    if (roles.includes(user.role)) return true;

    throw new UnauthorizedException();
  }
}
