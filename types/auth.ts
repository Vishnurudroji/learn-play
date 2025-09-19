export type UserRole = 'student' | 'teacher' | 'admin' | 'principal';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  schoolId: string;
  classId?: string;
  avatar?: string;
  createdAt: string;
}

export interface School {
  id: string;
  name: string;
  address: string;
  adminId: string;
  createdAt: string;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}