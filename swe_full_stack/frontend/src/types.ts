export interface SensorReading {
  id: number;
  device_id: number;
  temperature: number;
  humidity: number;
  gas_reading: number;
  risk_score: number;
  timestamp: string;
}

export interface LatestReadingResponse {
  reading: SensorReading;
  risk_level: 'LOW' | 'MODERATE' | 'HIGH' | 'VERY_HIGH' | 'CRITICAL';
  alarm_triggered: boolean;
}

export interface Device {
  id: number;
  name: string;
  location: string;
  is_active: boolean;
  created_at: string;
}

export interface ChartDataset {
  label: string;
  data: number[];
  borderColor: string;
}

export interface HistoryResponse {
  chart_data: {
    labels: string[];
    datasets: ChartDataset[];
  };
}

// ✅ UPDATED - Match actual API response
export interface StatisticsData {
  count: number;
  period_hours: number;
  temperature: { min: number; max: number; avg: number };
  humidity: { min: number; max: number; avg: number };
  gas_reading: { min: number; max: number; avg: number };
  risk_score: { min: number; max: number; avg: number; current: number };
}

// ✅ NEW - Wrapper for API response
export interface StatisticsResponse {
  device_id: number;
  statistics: StatisticsData;
}

// Keep backward compatibility
export type Statistics = StatisticsData;