'use client';

import { useState } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useLatestReading, useHistory, useStatistics } from '@/hooks/useTelemetry';
import RiskGauge from '@/components/dashboard/RiskGauge';
import MetricCard from '@/components/dashboard/MetricCard';
import TimeSeriesChart from '@/components/dashboard/TimeSeriesChart';
import AlertBanner from '@/components/dashboard/AlertBanner';
import StatisticsPanel from '@/components/dashboard/StatisticsPanel';
import { Thermometer, Droplet, Wind } from 'lucide-react';

const queryClient = new QueryClient();

function DashboardContent() {
  const [deviceId] = useState(1);
  const [showAlert, setShowAlert] = useState(false);
  
  const { data: latest, isLoading } = useLatestReading(deviceId);
  const { data: history } = useHistory(deviceId, 24);
  const { data: statsResponse, isLoading: statsLoading, error: statsError } = useStatistics(deviceId, 24);
  
  const isConnected = true;

  if (isLoading) {
    return <div className="flex items-center justify-center min-h-screen">Loading...</div>;
  }

  return (
    <main className="min-h-screen bg-gray-50 p-4 md:p-8">
      {showAlert && <AlertBanner riskScore={latest?.reading.risk_score} onClose={() => setShowAlert(false)} />}
      
      <div className="max-w-7xl mx-auto">
        <header className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Mold Detector Dashboard</h1>
          <div className="flex items-center gap-2 mt-2">
            <span className={`w-2 h-2 rounded-full ${isConnected ? 'bg-green-500' : 'bg-red-500'}`} />
            <span className="text-sm text-gray-600">
              {isConnected ? 'Live (5 min refresh)' : 'Disconnected'}
            </span>
          </div>
        </header>

        {/* Risk Gauge */}
        <div className="mb-8">
          <RiskGauge score={latest?.reading.risk_score || 0} level={latest?.risk_level} />
        </div>

        {/* Metric Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <MetricCard
            title="Temperature"
            value={latest?.reading.temperature || 0}
            unit="°C"
            icon={<Thermometer className="text-red-500" />}
          />
          <MetricCard
            title="Humidity"
            value={latest?.reading.humidity || 0}
            unit="%"
            icon={<Droplet className="text-blue-500" />}
          />
          <MetricCard
            title="Gas Reading"
            value={latest?.reading.gas_reading || 0}
            unit="PPM"
            icon={<Wind className="text-gray-500" />}
          />
        </div>

        {/* Time Series Chart */}
        {history && <TimeSeriesChart data={history.chart_data} />}
      
        {/* Statistics Panel - ✅ FIXED: Pass nested statistics */}
        {statsResponse?.statistics ? (
          <div className="mt-8">
            <StatisticsPanel stats={statsResponse.statistics} />
          </div>
        ) : statsLoading ? (
          <div className="mt-8 bg-white rounded-2xl shadow-lg p-6">
            <div className="flex items-center justify-center h-64">
              <div className="flex flex-col items-center gap-3">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
                <div className="text-gray-500">Loading statistics...</div>
              </div>
            </div>
          </div>
        ) : statsError ? (
          <div className="mt-8 bg-white rounded-2xl shadow-lg p-6">
            <div className="flex items-center justify-center h-64">
              <div className="text-center">
                <p className="text-red-500 font-semibold mb-2">⚠️ Failed to load statistics</p>
                <p className="text-gray-500 text-sm">
                  {statsError instanceof Error ? statsError.message : 'Unknown error'}
                </p>
                <p className="text-gray-400 text-xs mt-2">
                  Make sure your backend is running
                </p>
              </div>
            </div>
          </div>
        ) : null}
      </div>
    </main>
  );
}

export default function Home() {
  return (
    <QueryClientProvider client={queryClient}>
      <DashboardContent />
    </QueryClientProvider>
  );
}