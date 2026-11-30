// Auth API calls from the browser (same-origin; cookies are set/cleared by the API).
import { apiPost } from "@/lib/api/client";
import { endpoints } from "@/lib/api/endpoints";
import type { AuthUser, LoginRequest, RegisterRequest, ResetPasswordRequest } from "@/types";

export const login = (body: LoginRequest) => apiPost<AuthUser>(endpoints.auth.login, body);
export const register = (body: RegisterRequest) => apiPost<AuthUser>(endpoints.auth.register, body);
export const logout = () => apiPost(endpoints.auth.logout, {});
export const forgotPassword = (email: string, locale: string) => apiPost(endpoints.auth.forgotPassword, { email, locale });
export const resetPassword = (body: ResetPasswordRequest) => apiPost(endpoints.auth.resetPassword, body);
