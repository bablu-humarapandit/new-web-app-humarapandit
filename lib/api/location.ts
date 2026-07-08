import { api } from '@/lib/api-client';
import type { State, District, GeocodeBody, GeocodeResponse, ApiResponse } from '@/lib/types';

export async function getStates() {
  const { data } = await api.get<ApiResponse<State[]>>('/india/states');
  return data.data!;
}

export async function getDistricts(state: string) {
  const { data } = await api.get<ApiResponse<District[]>>('/india/districts', {
    params: { state },
  });
  return data.data!;
}

export async function geocode(body: GeocodeBody) {
  const { data } = await api.post<ApiResponse<GeocodeResponse>>('/geocode', body);
  return data.data!;
}
