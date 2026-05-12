import { useState, useCallback } from 'react';

interface Session {
  id: string;
  farmerName: string;
  commodity: string;
  pricePerKg: number;
  startedAt: string;
}

interface DaySummary {
  totalWeight: number;
  totalBags: number;
  sessionCount: number;
  avgPerBag: number;
  growthPercent: number;
  weeklyData: Record<'7D' | '1M' | '3M', { x: string; y: number; date: string }[]>;
}

const MOCK_SESSION: Session = {
  id: 'sess-001',
  farmerName: 'Pak Budi',
  commodity: 'Cabai Merah',
  pricePerKg: 35000,
  startedAt: new Date().toISOString(),
};

const MOCK_SUMMARY: DaySummary = {
  totalWeight: 3142.5,
  totalBags: 200,
  sessionCount: 5,
  avgPerBag: 15.71,
  growthPercent: 4.7,
  weeklyData: {
    '7D': [
      { x: 'Sen', y: 2800, date: '2024-01-15' },
      { x: 'Sel', y: 3050, date: '2024-01-16' },
      { x: 'Rab', y: 2950, date: '2024-01-17' },
      { x: 'Kam', y: 3100, date: '2024-01-18' },
      { x: 'Jum', y: 3000, date: '2024-01-19' },
      { x: 'Sab', y: 3142, date: '2024-01-20' },
      { x: 'Min', y: 3200, date: '2024-01-21' },
    ],
    '1M': [
      { x: '1',  y: 2400, date: '2024-01-01' },
      { x: '10', y: 2700, date: '2024-01-10' },
      { x: '20', y: 3000, date: '2024-01-20' },
      { x: '30', y: 3142, date: '2024-01-30' },
    ],
    '3M': [
      { x: 'Nov', y: 2200, date: '2023-11-01' },
      { x: 'Des', y: 2700, date: '2023-12-01' },
      { x: 'Jan', y: 3142, date: '2024-01-01' },
    ],
  },
};

export const useSessionData = () => {
  const [activeSession, setActiveSession] = useState<Session | null>(MOCK_SESSION);
  const [todaySummary, setTodaySummary] = useState<DaySummary>(MOCK_SUMMARY);
  const [loading, setLoading] = useState(false);

  const refresh = useCallback(async () => {
    setLoading(true);
    await new Promise((r) => setTimeout(r, 500));
    setActiveSession(MOCK_SESSION);
    setTodaySummary(MOCK_SUMMARY);
    setLoading(false);
  }, []);

  return { activeSession, todaySummary, loading, refresh };
};
