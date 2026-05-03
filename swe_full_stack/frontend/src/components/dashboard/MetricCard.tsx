'use client';

import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { ReactNode } from 'react';

interface MetricCardProps {
  title: string;
  value: number;
  unit: string;
  icon: ReactNode;
  trend?: 'up' | 'down' | 'stable';
  color?: string;
  sparklineData?: number[];
}

export default function MetricCard({
  title,
  value,
  unit,
  icon,
  trend = 'stable',
  color = 'blue',
}: MetricCardProps) {
  const colorClasses = {
    red: 'bg-red-50 text-red-500',
    blue: 'bg-blue-50 text-blue-500',
    green: 'bg-green-50 text-green-500',
    gray: 'bg-gray-50 text-gray-500',
  };

  const trendIcons = {
    up: <TrendingUp className="text-red-500" size={20} />,
    down: <TrendingDown className="text-green-500" size={20} />,
    stable: <Minus className="text-gray-400" size={20} />,
  };

  return (
    <motion.div
      className="bg-white rounded-xl shadow-md p-6 hover:shadow-xl transition-shadow duration-300 border border-gray-100"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4 }}
    >
      <div className="flex items-center justify-between mb-4">
        <div className={`p-3 rounded-lg ${colorClasses[color as keyof typeof colorClasses] || colorClasses.blue}`}>
          {icon}
        </div>
        {trendIcons[trend]}
      </div>

      <h3 className="text-gray-500 text-sm font-medium uppercase tracking-wide mb-2">
        {title}
      </h3>

      <div className="flex items-baseline gap-2">
        <motion.p
          className="text-4xl font-bold text-gray-900"
          key={value}
          initial={{ scale: 1.2, color: '#3b82f6' }}
          animate={{ scale: 1, color: '#111827' }}
          transition={{ duration: 0.3 }}
        >
          {value.toFixed(1)}
        </motion.p>
        <span className="text-xl text-gray-500 font-medium">{unit}</span>
      </div>

      {/* Mini Sparkline (Optional Enhancement) */}
      <div className="mt-4 h-8 flex items-end justify-between gap-1">
        {[...Array(12)].map((_, i) => (
          <motion.div
            key={i}
            className="bg-gray-200 rounded-t w-full"
            initial={{ height: 0 }}
            animate={{ height: `${Math.random() * 100}%` }}
            transition={{ delay: i * 0.05 }}
          />
        ))}
      </div>
    </motion.div>
  );
}