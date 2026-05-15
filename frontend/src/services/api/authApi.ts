import apiClient from './client';
import { ENDPOINTS } from '../../core/config/api';

export interface LoginPayload {
  email: string;
  password: string;
}

export interface RegisterPayload {
  email: string;
  password: string;
  full_name: string;
  phone?: string;
}

export interface AuthUser {
  id: string;
  email: string;
  full_name: string;
  phone: string;
  avatar_url: string;
  created_at: string;
}

export interface TokenPair {
  access_token: string;
  refresh_token: string;
  expires_at: number;
}

export interface AuthResponse {
  user: AuthUser;
  token: TokenPair;
}

interface APIEnvelope<T> {
  success: boolean;
  message: string;
  data: T;
}

export const authApi = {
  async login(payload: LoginPayload): Promise<AuthResponse> {
    const { data } = await apiClient.post<APIEnvelope<AuthResponse>>(
      ENDPOINTS.AUTH.LOGIN,
      payload,
    );
    return data.data;
  },

  async register(payload: RegisterPayload): Promise<AuthResponse> {
    const { data } = await apiClient.post<APIEnvelope<AuthResponse>>(
      ENDPOINTS.AUTH.REGISTER,
      payload,
    );
    return data.data;
  },

  async refreshToken(refreshToken: string): Promise<TokenPair> {
    const { data } = await apiClient.post<APIEnvelope<TokenPair>>(
      ENDPOINTS.AUTH.REFRESH,
      { refresh_token: refreshToken },
    );
    return data.data;
  },
};
