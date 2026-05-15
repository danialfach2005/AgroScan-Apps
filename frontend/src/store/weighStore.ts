import { create } from 'zustand';
import {
  weighApi,
  type WeighRecord,
  type DashboardStats,
  type CreateRecordPayload,
} from '../services/api/weighApi';

interface WeighState {
  records: WeighRecord[];
  stats: DashboardStats | null;
  isLoading: boolean;
  error: string | null;
  page: number;
  total: number;

  // Actions
  fetchRecords: (page?: number) => Promise<void>;
  fetchStats: () => Promise<void>;
  createRecord: (payload: CreateRecordPayload) => Promise<WeighRecord>;
  clearError: () => void;
}

export const useWeighStore = create<WeighState>((set, get) => ({
  records: [],
  stats: null,
  isLoading: false,
  error: null,
  page: 1,
  total: 0,

  fetchRecords: async (page = 1) => {
    set({ isLoading: true, error: null });
    try {
      const result = await weighApi.listRecords(page, 20);
      set({
        records: page === 1
          ? result.records
          : [...get().records, ...result.records],
        total: result.total,
        page,
        isLoading: false,
      });
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Failed to fetch records';
      set({ error: message, isLoading: false });
    }
  },

  fetchStats: async () => {
    set({ isLoading: true, error: null });
    try {
      const stats = await weighApi.getDashboardStats();
      set({ stats, isLoading: false });
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Failed to fetch stats';
      set({ error: message, isLoading: false });
    }
  },

  createRecord: async (payload) => {
    const record = await weighApi.createRecord(payload);
    set((state) => ({
      records: [record, ...state.records],
      total: state.total + 1,
    }));
    return record;
  },

  clearError: () => set({ error: null }),
}));
