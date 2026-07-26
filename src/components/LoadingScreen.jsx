import React, { useEffect } from 'react';
import { motion } from 'framer-motion';

export default function LoadingScreen({ onComplete }) {
  useEffect(() => {
    // Pengaman: Paksa selesai dalam 2.5 detik jika animasi macet
    const timer = setTimeout(() => {
      onComplete();
    }, 2500);

    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <motion.div 
      initial={{ opacity: 1 }}
      animate={{ opacity: 0 }}
      transition={{ duration: 0.5, delay: 2.0 }}
      onAnimationComplete={onComplete}
      className="fixed inset-0 z-50 bg-dark-bg flex flex-col items-center justify-center p-6"
    >
      <div className="space-y-4 text-center">
        {/* Terminal Text Loading */}
        <div className="flex items-center gap-2 text-accent font-mono text-sm">
          <span className="w-2.5 h-2.5 rounded-full bg-accent animate-ping" />
          <span>SYSTEM_INITIALIZING...</span>
        </div>

        {/* Progress Line */}
        <div className="w-48 h-1 bg-gray-800 rounded-full overflow-hidden">
          <motion.div 
            initial={{ width: "0%" }}
            animate={{ width: "100%" }}
            transition={{ duration: 1.8, ease: "easeInOut" }}
            className="h-full bg-accent shadow-[0_0_10px_#00ffff]"
          />
        </div>
      </div>
    </motion.div>
  );
}