'use client';

import { motion } from 'framer-motion';
import { RISK_LEVELS } from '@/config';

interface RiskGaugeProps {
  score: number;
  level?: 'LOW' | 'MODERATE' | 'HIGH' | 'VERY_HIGH' | 'CRITICAL';
}

export default function RiskGauge({ score }: RiskGaugeProps) {
  const getRiskLevel = (score: number) => {
    if (score < 30) return RISK_LEVELS.LOW;
    if (score < 50) return RISK_LEVELS.MODERATE;
    if (score < 70) return RISK_LEVELS.HIGH;
    if (score < 85) return RISK_LEVELS.VERY_HIGH;
    return RISK_LEVELS.CRITICAL;
  };

  const currentLevel = getRiskLevel(score);
  const percentage = Math.min(score, 100);
  const circumference = 2 * Math.PI * 120; // radius = 120
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  return (
    <div className="bg-white rounded-2xl shadow-lg p-8">
      <div className="flex flex-col items-center">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Mold Risk Score</h2>
        
        {/* Circular Gauge */}
        <div className="relative w-64 h-64">
          <svg className="transform -rotate-90 w-full h-full">
            {/* Background circle */}
            <circle
              cx="128"
              cy="128"
              r="120"
              stroke="#e5e7eb"
              strokeWidth="16"
              fill="none"
            />
            
            {/* Progress circle */}
            <motion.circle
              cx="128"
              cy="128"
              r="120"
              stroke={currentLevel.color}
              strokeWidth="16"
              fill="none"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              initial={{ strokeDashoffset: circumference }}
              animate={{ strokeDashoffset }}
              transition={{ duration: 1, ease: 'easeOut' }}
            />
          </svg>

          {/* Center Content */}
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <motion.div
              className="text-6xl font-bold"
              style={{ color: currentLevel.color }}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.3, type: 'spring' }}
            >
              {score.toFixed(1)}
            </motion.div>
            <div className="text-gray-500 text-sm mt-1">out of 100</div>
          </div>
        </div>

        {/* Risk Level Badge */}
        <motion.div
          className="mt-6 px-6 py-3 rounded-full text-white font-bold text-lg shadow-lg"
          style={{ backgroundColor: currentLevel.color }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          {currentLevel.label} RISK
        </motion.div>

        {/* Pulsing animation for critical risk */}
        {score >= 80 && (
          <motion.div
            className="mt-4 text-red-600 text-sm font-semibold"
            animate={{ opacity: [1, 0.5, 1] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            ⚠️ IMMEDIATE ACTION REQUIRED
          </motion.div>
        )}
      </div>
    </div>
  );
}