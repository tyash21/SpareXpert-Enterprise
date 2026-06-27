export interface User {
  id: string;
  employeeId: string;
  username: string;
  fullName: string;
  email: string;
  role: UserRole;
  department: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export type UserRole = 'admin' | 'electrician';

export interface AuthSession {
  user: User;
  token: string;
  expiresAt: string;
}

export interface LoginCredentials {
  username: string;
  password: string;
  rememberMe: boolean;
}

export interface AuthActor {
  name: string;
  id: string;
}
