import apiClient from './client';
import { ENDPOINTS } from '../../core/config/api';
import type { AuthUser } from './authApi';

export interface UpdateProfilePayload {
  full_name?: string;
  phone?: string;
  avatar_url?: string;
}

interface APIEnvelope<T> {
  success: boolean;
  message: string;
  data: T;
}

export const userApi = {
  async getProfile(): Promise<AuthUser> {
    const { data } = await apiClient.get<APIEnvelope<AuthUser>>(
      ENDPOINTS.USER.PROFILE,
    );
    return data.data;
  },

  async updateProfile(payload: UpdateProfilePayload): Promise<AuthUser> {
    const { data } = await apiClient.put<APIEnvelope<AuthUser>>(
      ENDPOINTS.USER.PROFILE,
      payload,
    );
    return data.data;
  },
};
