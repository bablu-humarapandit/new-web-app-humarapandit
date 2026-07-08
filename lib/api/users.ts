import { api } from '@/lib/api-client';
import type {
  UserProfile,
  UpdateProfileBody,
  CreditsResponse,
  ClaimDailyResponse,
  AddCreditsBody,
  DeductCreditsBody,
  FcmTokenBody,
  ApiResponse,
} from '@/lib/types';

export async function getProfile() {
  const { data } = await api.get<ApiResponse<UserProfile>>('/users/profile');
  return data.data!;
}

export async function updateProfile(body: UpdateProfileBody) {
  const { data } = await api.put<ApiResponse<UserProfile>>('/users/profile', body);
  return data.data!;
}

export async function uploadProfilePicture(file: File) {
  const formData = new FormData();
  formData.append('image', file);
  const { data } = await api.put<ApiResponse<UserProfile>>('/users/profile/picture', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return data.data!;
}

export async function getCredits() {
  const { data } = await api.get<ApiResponse<CreditsResponse>>('/users/credits');
  return data.data!;
}

export async function claimDailyCredits() {
  const { data } = await api.post<ApiResponse<ClaimDailyResponse>>('/users/credits/claim-daily');
  return data.data!;
}

export async function addCredits(body: AddCreditsBody) {
  const { data } = await api.post<ApiResponse<CreditsResponse>>('/users/credits/add', body);
  return data.data!;
}

export async function deductCredits(body: DeductCreditsBody) {
  const { data } = await api.post<ApiResponse<CreditsResponse>>('/users/credits/deduct', body);
  return data.data!;
}

export async function registerFcmToken(body: FcmTokenBody) {
  const { data } = await api.post<ApiResponse<null>>('/users/fcm-token', body);
  return data;
}

export async function removeFcmToken(token: string) {
  const { data } = await api.delete<ApiResponse<null>>(`/users/fcm-token/${encodeURIComponent(token)}`);
  return data;
}
