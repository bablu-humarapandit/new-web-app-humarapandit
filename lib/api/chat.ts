import { api } from '@/lib/api-client';
import type {
  ChatHistoryResponse,
  ChatHistoryQuery,
  SaveChatBody,
  SaveChatResponse,
  DeleteChatBody,
  ChatInferenceBody,
  ChatInferenceResponse,
  ApiResponse,
} from '@/lib/types';

export async function getChatHistory(params?: ChatHistoryQuery) {
  const { data } = await api.get<ApiResponse<ChatHistoryResponse>>('/chat/history', { params });
  return data.data!;
}

export async function saveChat(body: SaveChatBody) {
  const { data } = await api.post<ApiResponse<SaveChatResponse>>('/chat/save', body);
  return data.data!;
}

export async function deleteChat(body: DeleteChatBody) {
  const { data } = await api.post<ApiResponse<{ message: string }>>('/chat/delete', body);
  return data.data!;
}

export async function chatInference(body: ChatInferenceBody) {
  const { data } = await api.post<ApiResponse<ChatInferenceResponse>>('/chat/inference', body);
  return data.data!;
}
