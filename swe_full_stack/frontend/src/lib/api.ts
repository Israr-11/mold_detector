import { API_CONFIG } from '@/config';
import type { LatestReadingResponse, HistoryResponse, StatisticsResponse, Device } from '@/types';

export const api = {
  // Fetch latest sensor reading
  async getLatestReading(deviceId: number): Promise<LatestReadingResponse> {
    const res = await fetch(`${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.LATEST}?device_id=${deviceId}`);
    if (!res.ok) throw new Error('Failed to fetch latest reading');
    return res.json();
  },

  // Fetch historical data for charts
  async getHistory(deviceId: number, hours: number = 24, limit: number = 100): Promise<HistoryResponse> {
    const res = await fetch(
      `${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.HISTORY}?device_id=${deviceId}&hours=${hours}&limit=${limit}`
    );
    if (!res.ok) throw new Error('Failed to fetch history');
    return res.json();
  },

  // ✅ UPDATED - Handle nested response
  async getStatistics(deviceId: number, hours: number = 24): Promise<StatisticsResponse> {
    const res = await fetch(
      `${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.STATISTICS}?device_id=${deviceId}&hours=${hours}`
    );
    if (!res.ok) throw new Error('Failed to fetch statistics');
    return res.json();
  },

  // Fetch all devices
  async getDevices(): Promise<Device[]> {
    const res = await fetch(`${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.DEVICES}`);
    if (!res.ok) throw new Error('Failed to fetch devices');
    return res.json();
  },

  // Create new device
  async createDevice(data: { name: string; location: string }): Promise<Device> {
    const res = await fetch(`${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.DEVICES}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error('Failed to create device');
    return res.json();
  },
};