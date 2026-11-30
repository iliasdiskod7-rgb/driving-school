// Mirrors AuthUserDto and the auth request records.
import type { Role } from "@/lib/auth/roles";

export interface AuthUser {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: Role;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber?: string;
  password: string;
  acceptTerms: boolean;
  locale?: string;
}

export interface ResetPasswordRequest {
  email: string;
  token: string;
  newPassword: string;
}
