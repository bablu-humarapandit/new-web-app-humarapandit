import { api } from '@/lib/api-client';
import type {
  CreditPackage,
  CreateOrderBody,
  CreateOrderResponse,
  VerifyPaymentBody,
  VerifyPaymentResponse,
  UpdateOrderStatusBody,
  GenerateSessionResponse,
  VerifySessionBody,
  VerifySessionResponse,
  ApiResponse,
} from '@/lib/types';

export async function getPackages() {
  const { data } = await api.get<ApiResponse<CreditPackage[]>>('/payment/packages');
  return data.data!;
}

export async function createOrder(body: CreateOrderBody) {
  const { data } = await api.post<ApiResponse<CreateOrderResponse>>('/payment/create-order', body);
  return data.data!;
}

export async function verifyPayment(body: VerifyPaymentBody) {
  const { data } = await api.post<ApiResponse<VerifyPaymentResponse>>('/payment/verify', body);
  return data.data!;
}

export async function updateOrderStatus(body: UpdateOrderStatusBody) {
  const { data } = await api.post<ApiResponse<{ message: string }>>('/payment/update-status', body);
  return data.data!;
}

export async function generateSession() {
  const { data } = await api.post<ApiResponse<GenerateSessionResponse>>('/payment/generate-session');
  return data.data!;
}

export async function verifySession(body: VerifySessionBody) {
  const { data } = await api.post<ApiResponse<VerifySessionResponse>>('/payment/verify-session', body);
  return data.data!;
}
