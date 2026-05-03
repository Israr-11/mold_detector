"use client";

import { motion } from "framer-motion";
import { TrendingUp, Activity, Clock } from "lucide-react";
import type { Statistics } from "@/types";

interface StatisticsPanelProps {
  stats: Statistics;
}

export default function StatisticsPanel({ stats }: StatisticsPanelProps) {
  // Add safety check - if stats is incomplete, show loading
  if (!stats || !stats.temperature || !stats.humidity || !stats.risk_score) {
    return (
      <div className="bg-white rounded-2xl shadow-lg p-6">
        <div className="flex items-center justify-center h-64">
          <div className="text-gray-500">Loading statistics...</div>
        </div>
      </div>
    );
  }

  const statCards = [
    {
      title: "Temperature",
      min: stats.temperature.min,
      max: stats.temperature.max,
      avg: stats.temperature.avg,
      unit: "°C",
      gradientClass: "bg-gradient-red-orange", // Changed
    },
    {
      title: "Humidity",
      min: stats.humidity.min,
      max: stats.humidity.max,
      avg: stats.humidity.avg,
      unit: "%",
      gradientClass: "bg-gradient-blue-cyan", // Changed
    },
    {
      title: "Risk Score",
      min: stats.risk_score.min,
      max: stats.risk_score.max,
      avg: stats.risk_score.avg,
      unit: "",
      gradientClass: "bg-gradient-purple-pink", // Changed
    },
  ];

  return (
    <motion.div
      className="bg-white rounded-2xl shadow-lg p-6"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3 }}
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">
            24-Hour Statistics
          </h2>
          <p className="text-sm text-gray-500 mt-1">
            Based on {stats.count} readings
          </p>
        </div>
        <div className="flex items-center gap-2 text-gray-500">
          <Clock size={20} />
          <span className="text-sm">{stats.period_hours}h period</span>
        </div>
      </div>

      {/* Statistics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {statCards.map((stat, index) => (
          <motion.div
            key={stat.title}
            className={`relative overflow-hidden ${stat.gradientClass} rounded-xl p-6 text-white shadow-xl`}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{
              scale: 1.05,
              boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)",
            }}
          >
            <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <Activity size={20} />
              {stat.title}
            </h3>

            <div className="space-y-3">
              {/* Average (Highlighted) */}
              <div className="bg-white/20 backdrop-blur-sm rounded-lg p-3">
                <div className="text-xs uppercase tracking-wide opacity-90 mb-1">
                  Average
                </div>
                <div className="text-3xl font-bold">
                  {stat.avg.toFixed(1)}
                  <span className="text-lg ml-1">{stat.unit}</span>
                </div>
              </div>

              {/* Min/Max */}
              <div className="grid grid-cols-2 gap-2">
                <div className="bg-white/10 rounded-lg p-2">
                  <div className="text-xs opacity-80 mb-1">Min</div>
                  <div className="text-xl font-bold">
                    {stat.min.toFixed(1)}
                    <span className="text-sm ml-1">{stat.unit}</span>
                  </div>
                </div>
                <div className="bg-white/10 rounded-lg p-2">
                  <div className="text-xs opacity-80 mb-1">Max</div>
                  <div className="text-xl font-bold">
                    {stat.max.toFixed(1)}
                    <span className="text-sm ml-1">{stat.unit}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Decorative Element */}
            <div className="absolute -right-8 -bottom-8 w-32 h-32 bg-white/10 rounded-full blur-2xl" />
          </motion.div>
        ))}
      </div>

      {/* Current Risk Indicator */}
      <div className="mt-6 p-4 bg-gradient-to-r from-gray-50 to-gray-100 rounded-xl border border-gray-200">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-sm text-gray-600">Current Risk Score</div>
            <div className="text-2xl font-bold text-gray-900 mt-1">
              {stats.risk_score.current.toFixed(1)}
            </div>
          </div>
          <TrendingUp
            className={
              stats.risk_score.current > stats.risk_score.avg
                ? "text-red-500"
                : "text-green-500"
            }
            size={32}
          />
        </div>
      </div>
    </motion.div>
  );
}
