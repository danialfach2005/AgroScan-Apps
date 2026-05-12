import { useState, useCallback } from 'react';

export interface WeighRecord {
  id: string;
  animalName: string;
  commodity: string;
  weight: number;
  source: 'scan' | 'manual';
  timestamp: string;
  deltaWeight?: number;
}

const MOCK_RECORDS: WeighRecord[] = [
  { id: '1', animalName: 'Kandang A', commodity: 'Cabai Merah', weight: 15.75, source: 'scan',   timestamp: new Date(Date.now() - 3600000).toISOString(), deltaWeight: 0.3 },
  { id: '2', animalName: 'Kandang B', commodity: 'Ayam',        weight: 2.35,  source: 'scan',   timestamp: new Date(Date.now() - 7200000).toISOString(), deltaWeight: 0.1 },
  { id: '3', animalName: 'Ladang 1',  commodity: 'Jagung',      weight: 22.1,  source: 'manual', timestamp: new Date(Date.now() - 10800000).toISOString(), deltaWeight: -0.5 },
  { id: '4', animalName: 'Sapi Bima', commodity: 'Sapi',        weight: 185.0, source: 'manual', timestamp: new Date(Date.now() - 14400000).toISOString(), deltaWeight: 2.0 },
  { id: '5', animalName: 'Domba Putih',commodity: 'Domba',      weight: 34.5,  source: 'scan',   timestamp: new Date(Date.now() - 18000000).toISOString(), deltaWeight: -0.2 },
];

interface Options {
  limit?: number;
  animalId?: string;
}

export const useWeighHistory = ({ limit = 10, animalId }: Options = {}) => {
  const [records, setRecords] = useState<WeighRecord[]>(
    MOCK_RECORDS.slice(0, limit)
  );
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const refresh = useCallback(async () => {
    setLoading(true);
    setError(null);
    await new Promise((r) => setTimeout(r, 600));
    setRecords(MOCK_RECORDS.slice(0, limit));
    setLoading(false);
  }, [limit, animalId]);

  return { records, loading, error, refresh };
};
