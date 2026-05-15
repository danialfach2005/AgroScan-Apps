import { create } from 'zustand';
import { authApi, type AuthUser, type LoginPayload, type RegisterPayload } from '../services/api/authApi';
import { secureStorage } from '../services/storage/secureStorage';

interface AuthState {
  user: AuthUser | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;

  // Actions
  login: (payload: LoginPayload) => Promise<void>;
  register: (payload: RegisterPayload) => Promise<void>;
  logout: () => Promise<void>;
  autoLogin: () => Promise<void>;
  clearError: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isAuthenticated: false,
  isLoading: true,
  error: null,

  login: async (payload) => {
    set({ isLoading: true, error: null });
    try {
      const result = await authApi.login(payload);
      await secureStorage.setTokens(
        result.token.access_token,
        result.token.refresh_token,
      );
      await secureStorage.setUserData(JSON.stringify(result.user));
      set({
        user: result.user,
        isAuthenticated: true,
        isLoading: false,
      });
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : 'Login failed';
      set({ error: message, isLoading: false });
      throw err;
    }
  },

  register: async (payload) => {
    set({ isLoading: true, error: null });
    try {
      const result = await authApi.register(payload);
      await secureStorage.setTokens(
        result.token.access_token,
        result.token.refresh_token,
      );
      await secureStorage.setUserData(JSON.stringify(result.user));
      set({
        user: result.user,
        isAuthenticated: true,
        isLoading: false,
      });
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : 'Registration failed';
      set({ error: message, isLoading: false });
      throw err;
    }
  },

  logout: async () => {
    await secureStorage.clearTokens();
    set({
      user: null,
      isAuthenticated: false,
      isLoading: false,
      error: null,
    });
  },

  autoLogin: async () => {
    set({ isLoading: true });
    try {
      const token = await secureStorage.getAccessToken();
      const userData = await secureStorage.getUserData();

      if (token && userData) {
        const user = JSON.parse(userData) as AuthUser;
        set({ user, isAuthenticated: true, isLoading: false });
      } else {
        set({ isLoading: false });
      }
    } catch {
      await secureStorage.clearTokens();
      set({ isLoading: false });
    }
  },

  clearError: () => set({ error: null }),
}));
