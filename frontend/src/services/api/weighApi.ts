import apiClient from './client';
import { ENDPOINTS } from '../../core/config/api';

export interface WeighRecord {
  id: string;
  session_id: string;
  user_id: string;
  weight_kg: number;
  weight_source: 'scan' | 'manual';
  scan_image_url?: string;
  ocr_confidence?: number;
  notes?: string;
  weighed_at: string;
  created_at: string;
}

export interface DailyWeight {
  date: string;
  label: string;
  total_weight: number;
}

export interface DashboardStats {
  total_weight: number;
  total_records: number;
  session_count: number;
  avg_per_record: number;
  growth_percent: number;
  weekly_data: DailyWeight[];
}

export interface PaginatedRecords {
  records: WeighRecord[];
  total: number;
  page: number;
  limit: number;
}

export interface CreateRecordPayload {
  session_id: string;
  weight_kg: number;
  weight_source: 'scan' | 'manual';
  scan_image_url?: string;
  ocr_confidence?: number;
  notes?: string;
}

interface APIEnvelope<T> {
  success: boolean;
  message: string;
  data: T;
}

export const weighApi = {
  async createRecord(payload: CreateRecordPayload): Promise<WeighRecord> {
    const { data } = await apiClient.post<APIEnvelope<WeighRecord>>(
      ENDPOINTS.WEIGH.RECORDS,
      payload,
    );
    return data.data;
  },

  async listRecords(page = 1, limit = 20): Promise<PaginatedRecords> {
    const { data } = await apiClient.get<APIEnvelope<PaginatedRecords>>(
      ENDPOINTS.WEIGH.RECORDS,
      { params: { page, limit } },
    );
    return data.data;
  },

  async getDashboardStats(): Promise<DashboardStats> {
    const { data } = await apiClient.get<APIEnvelope<DashboardStats>>(
      ENDPOINTS.WEIGH.STATS,
    );
    return data.data;
  },
};
