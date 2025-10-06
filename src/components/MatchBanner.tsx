import { Clock } from 'lucide-react';
import { motion } from 'framer-motion';

export default function MatchBanner() {
  return (
    <motion.div
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.3 }}
      className="fixed top-20 left-0 right-0 z-40 bg-gradient-to-r from-cyan-600 to-blue-700 text-white py-3 px-6 shadow-lg"
    >
      <div className="max-w-7xl mx-auto flex items-center justify-center gap-3 text-sm md:text-base">
        <Clock className="w-5 h-5 animate-pulse" />
        <span className="font-semibold">Next Match:</span>
        <span>Arsenal vs Chelsea</span>
        <span className="hidden md:inline">•</span>
        <span className="font-bold text-yellow-300">Predict Now!</span>
      </div>
    </motion.div>
  );
}
