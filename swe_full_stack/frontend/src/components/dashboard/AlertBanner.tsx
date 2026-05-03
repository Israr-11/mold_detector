'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { AlertTriangle, X } from 'lucide-react';

interface AlertBannerProps {
  riskScore?: number;
  onClose: () => void;
}

export default function AlertBanner({ riskScore = 0, onClose }: AlertBannerProps) {
  return (
    <AnimatePresence>
      <motion.div
        className="fixed top-0 left-0 right-0 z-50 bg-gradient-to-r from-red-600 to-red-700 text-white shadow-2xl"
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: -100, opacity: 0 }}
        transition={{ type: 'spring', damping: 20 }}
      >
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between gap-4">
            {/* Alert Content */}
            <div className="flex items-center gap-4 flex-1">
              <motion.div
                animate={{ rotate: [0, 10, -10, 10, 0] }}
                transition={{ duration: 0.5, repeat: Infinity, repeatDelay: 1 }}
              >
                <AlertTriangle size={32} className="flex-shrink-0" />
              </motion.div>

              <div>
                <h3 className="font-bold text-lg">⚠️ HIGH MOLD RISK DETECTED!</h3>
                <p className="text-sm text-red-100">
                  Risk Score: <span className="font-bold text-xl">{riskScore.toFixed(1)}</span> - 
                  Immediate ventilation and dehumidification recommended
                </p>
              </div>
            </div>

            {/* Close Button */}
            <button
              onClick={onClose}
              className="p-2 hover:bg-red-800 rounded-full transition-colors flex-shrink-0"
              aria-label="Close alert"
            >
              <X size={24} />
            </button>
          </div>

          {/* Animated Progress Bar */}
          <motion.div
            className="mt-3 h-1 bg-red-900 rounded-full overflow-hidden"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              className="h-full bg-white"
              animate={{ x: ['0%', '100%'] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
              style={{ width: '30%' }}
            />
          </motion.div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}