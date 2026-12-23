export type UserRole = 'Admin' | 'Sales Manager' | 'Sales Executive';

export interface AuthUser {
  id: string;
  name: string;
  company: string;
  email: string;
  role: UserRole;
  createdAt: string;
}

export interface StoredUserRecord extends AuthUser {
  passwordHash: string;
}

export interface JwtPayload {
  sub: string;
  email: string;
  name: string;
  company: string;
  role: UserRole;
  iat: number;
  exp: number;
}

export interface PasswordResetRecord {
  email: string;
  token: string;
  expiresAt: number;
}
