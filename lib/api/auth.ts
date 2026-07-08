import { api } from '@/lib/api-client';
import type {
  RegisterBody,
  LoginBody,
  VerifyOtpBody,
  SendOtpBody,
  VerifyOtpLoginBody,
  ResetPasswordBody,
  GoogleAuthBody,
  RefreshTokenBody,
  RegisterResponse,
  AuthResponse,
  SendOtpResponse,
  VerifyOtpResponse,
  ResetPasswordResponse,
  RefreshTokenResponse,
  LogoutResponse,
  ApiResponse,
} from '@/lib/types';

export async function register(body: RegisterBody) {
  const { data } = await api.post<ApiResponse<RegisterResponse>>('/auth/register', body);
  return data.data!;
}

export async function login(body: LoginBody) {
  const { data } = await api.post<ApiResponse<AuthResponse>>('/auth/login', body);
  return data.data!;
}

export async function verifyOtp(body: VerifyOtpBody) {
  const { data } = await api.post<ApiResponse<AuthResponse>>('/auth/user-verify', body);
  return data.data!;
}

export async function sendOtp(body: SendOtpBody) {
  const { data } = await api.post<ApiResponse<SendOtpResponse>>('/auth/send-otp', body);
  return data.data!;
}

export async function verifyOtpLogin(body: VerifyOtpLoginBody) {
  const { data } = await api.post<ApiResponse<VerifyOtpResponse>>('/auth/verify-otp', body);
  return data.data!;
}

export async function resetPassword(body: ResetPasswordBody) {
  const { data } = await api.post<ApiResponse<ResetPasswordResponse>>('/auth/reset-password', body);
  return data.data!;
}

export async function passwordForgotRequest(body: { email: string }) {
  const { data } = await api.post<ApiResponse<{ user: { id: string; email: string }; otp: string }>>(
    '/auth/password-forgot-request',
    body
  );
  return data.data!;
}

export async function passwordForgot(body: { email: string; otp: string; newPassword: string }) {
  const { data } = await api.post<ApiResponse<{ message: string }>>('/auth/password-forgot', body);
  return data.data!;
}

export async function googleAuth(body: GoogleAuthBody) {
  const { data } = await api.post<ApiResponse<AuthResponse>>('/auth/google-auth', body);
  return data.data!;
}

export async function refreshToken(body: RefreshTokenBody) {
  const { data } = await api.post<ApiResponse<RefreshTokenResponse>>('/auth/refresh-token', body);
  return data.data!;
}

export async function logout(refreshTokenValue: string) {
  const { data } = await api.post<ApiResponse<LogoutResponse>>('/auth/logout', { refreshToken: refreshTokenValue });
  return data.data!;
}
