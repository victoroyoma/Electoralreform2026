import React, { useState } from 'react';
import { RefreshCw, Zap } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
interface FloatingRefreshButtonProps {
  onRefresh: () => void;
}
export function FloatingRefreshButton({
  onRefresh
}: FloatingRefreshButtonProps) {
  const [isSpinning, setIsSpinning] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const handleClick = () => {
    setIsSpinning(true);
    onRefresh();
    setTimeout(() => setIsSpinning(false), 1000);
  };
  return (
    <motion.div
      className="fixed bottom-8 right-8 z-40"
      initial={{
        scale: 0,
        opacity: 0
      }}
      animate={{
        scale: 1,
        opacity: 1
      }}
      transition={{
        type: 'spring',
        stiffness: 260,
        damping: 20,
        delay: 0.5
      }}>

      <AnimatePresence>
        {isHovered &&
        <motion.div
          initial={{
            opacity: 0,
            x: 10,
            scale: 0.9
          }}
          animate={{
            opacity: 1,
            x: 0,
            scale: 1
          }}
          exit={{
            opacity: 0,
            x: 10,
            scale: 0.9
          }}
          transition={{ duration: 0.15 }}
          className="absolute right-full mr-4 top-1/2 -translate-y-1/2 bg-slate-900 text-white text-sm font-medium py-2 px-4 rounded-xl shadow-xl whitespace-nowrap flex items-center gap-2">

            <Zap className="w-4 h-4 text-yellow-400" />
            Refresh Live Data
            <div className="absolute top-1/2 -right-1.5 -translate-y-1/2 w-3 h-3 bg-slate-900 transform rotate-45 rounded-sm"></div>
          </motion.div>
        }
      </AnimatePresence>

      <motion.button
        onClick={handleClick}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        className="relative bg-gradient-to-br from-blue-600 to-blue-700 text-white p-4 rounded-2xl shadow-xl shadow-blue-500/30 hover:shadow-2xl hover:shadow-blue-500/40 focus:outline-none focus:ring-4 focus:ring-blue-500/30 transition-all"
        aria-label="Refresh live data">

        {/* Glow effect */}
        <div className="absolute inset-0 rounded-2xl bg-blue-400 opacity-0 hover:opacity-20 blur-xl transition-opacity"></div>
        
        <RefreshCw className={`w-6 h-6 relative z-10 ${isSpinning ? 'animate-spin' : ''}`} />
        
        {/* Live indicator */}
        <span className="absolute -top-1 -right-1 flex h-4 w-4">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-4 w-4 bg-emerald-500 border-2 border-white"></span>
        </span>
      </motion.button>
    </motion.div>);

}