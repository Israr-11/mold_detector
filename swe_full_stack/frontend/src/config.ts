export const API_CONFIG = {
  BASE_URL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000',
  WS_URL: process.env.NEXT_PUBLIC_WS_URL || 'ws://localhost:8000',
  ENDPOINTS: {
    DEVICES: '/api/devices',
    TELEMETRY: '/api/telemetry',
    LATEST: '/api/telemetry/latest',
    HISTORY: '/api/telemetry/history',
    STATISTICS: '/api/telemetry/statistics',
    WEBSOCKET: '/api/ws/telemetry',
  }
};

export const RISK_LEVELS = {
  LOW: { color: '#10b981', label: 'LOW', range: [0, 30] },
  MODERATE: { color: '#eab308', label: 'MODERATE', range: [30, 50] },
  HIGH: { color: '#f97316', label: 'HIGH', range: [50, 70] },
  VERY_HIGH: { color: '#ef4444', label: 'VERY HIGH', range: [70, 85] },
  CRITICAL: { color: '#991b1b', label: 'CRITICAL', range: [85, 100] },
} as const;