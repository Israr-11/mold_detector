'use client';

import { useState } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { motion } from 'framer-motion';

interface ChartData {
  labels: string[];
  datasets: {
    label: string;
    data: number[];
    borderColor: string;
  }[];
}

interface TimeSeriesChartProps {
  data: ChartData;
}

export default function TimeSeriesChart({ data }: TimeSeriesChartProps) {
  const [timeRange, setTimeRange] = useState<'1h' | '6h' | '24h' | '7d'>('24h');
  const [visibleLines, setVisibleLines] = useState<Record<string, boolean>>({
    'Temperature (°C)': true,
    'Humidity (%)': true,
    'Risk Score': true,
    'Gas Reading (PPM)': false, // Hidden by default for cleaner view
  });

  // Transform data for Recharts
  const chartData = data.labels.map((label, index) => {
    const point: Record<string, string | number> = { time: label };
    data.datasets.forEach((dataset) => {
      point[dataset.label] = dataset.data[index];
    });
    return point;
  });

  const toggleLine = (label: string) => {
    setVisibleLines((prev) => ({ ...prev, [label]: !prev[label] }));
  };

  return (
    <motion.div
      className="bg-white rounded-2xl shadow-lg p-6"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
    >
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6 gap-4">
        <h2 className="text-2xl font-bold text-gray-900">Historical Trends</h2>

        {/* Time Range Selector */}
        <div className="flex gap-2">
          {(['1h', '6h', '24h', '7d'] as const).map((range) => (
            <button
              key={range}
              onClick={() => setTimeRange(range)}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                timeRange === range
                  ? 'bg-blue-500 text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {range}
            </button>
          ))}
        </div>
      </div>

      {/* Legend with Toggle */}
      <div className="flex flex-wrap gap-4 mb-6">
        {data.datasets.map((dataset) => (
          <button
            key={dataset.label}
            onClick={() => toggleLine(dataset.label)}
            className="flex items-center gap-2 px-3 py-1 rounded-full border-2 transition-all"
            style={{
              borderColor: visibleLines[dataset.label] ? dataset.borderColor : '#d1d5db',
              opacity: visibleLines[dataset.label] ? 1 : 0.4,
            }}
          >
            <div
              className="w-3 h-3 rounded-full"
              style={{ backgroundColor: dataset.borderColor }}
            />
            <span className="text-sm font-medium text-gray-700">{dataset.label}</span>
          </button>
        ))}
      </div>

      {/* Chart */}
      <ResponsiveContainer width="100%" height={400}>
        <LineChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
          <XAxis
            dataKey="time"
            tick={{ fontSize: 12 }}
            tickFormatter={(value) => {
              const date = new Date(value);
              return `${date.getHours()}:${date.getMinutes().toString().padStart(2, '0')}`;
            }}
          />
          <YAxis tick={{ fontSize: 12 }} />
          <Tooltip
            contentStyle={{
              backgroundColor: 'rgba(255, 255, 255, 0.95)',
              border: '1px solid #e5e7eb',
              borderRadius: '8px',
              boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
            }}
          />
          <Legend />

          {data.datasets.map((dataset) =>
            visibleLines[dataset.label] ? (
              <Line
                key={dataset.label}
                type="monotone"
                dataKey={dataset.label}
                stroke={dataset.borderColor}
                strokeWidth={2}
                dot={false}
                animationDuration={1000}
              />
            ) : null
          )}
        </LineChart>
      </ResponsiveContainer>

      {/* Footer Stats */}
      <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4 pt-4 border-t border-gray-200">
        <div className="text-center">
          <div className="text-sm text-gray-500">Data Points</div>
          <div className="text-lg font-bold text-gray-900">{data.labels.length}</div>
        </div>
        <div className="text-center">
          <div className="text-sm text-gray-500">Time Range</div>
          <div className="text-lg font-bold text-gray-900">{timeRange}</div>
        </div>
        <div className="text-center">
          <div className="text-sm text-gray-500">Update Interval</div>
          <div className="text-lg font-bold text-gray-900">10s</div>
        </div>
        <div className="text-center">
          <div className="text-sm text-gray-500">Active Metrics</div>
          <div className="text-lg font-bold text-gray-900">
            {Object.values(visibleLines).filter(Boolean).length}/{data.datasets.length}
          </div>
        </div>
      </div>
    </motion.div>
  );
}