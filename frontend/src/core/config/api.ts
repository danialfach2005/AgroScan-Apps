// API configuration constants
export const API_CONFIG = {
  BASE_URL: __DEV__
    ? 'http://10.0.2.2:8080/api/v1' // Android emulator → host machine
    : 'https://api.agroscan.id/api/v1',
  TIMEOUT: 15000,
  RETRY_COUNT: 3,
} as const;

// Endpoints
export const ENDPOINTS = {
  AUTH: {
    LOGIN: '/auth/login',
    REGISTER: '/auth/register',
    REFRESH: '/auth/refresh',
  },
  USER: {
    PROFILE: '/users/me',
  },
  WEIGH: {
    RECORDS: '/weigh/records',
    STATS: '/weigh/stats',
    SCAN: '/weigh/scan',
    SESSIONS: '/weigh/sessions',
    ACTIVE_SESSION: '/weigh/sessions/active',
  },
  HEALTH: '/ping',
} as const;
