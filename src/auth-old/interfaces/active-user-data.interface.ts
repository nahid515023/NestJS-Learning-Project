import { UserRole } from '../Entity/user.entity';

export interface ActiveUserData {
  sub: string;
  email: string;
  role: UserRole;
}
