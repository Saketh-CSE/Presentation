import { motion } from 'framer-motion';
import { Eye } from 'lucide-react';

export default function Loader() {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6 }}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-ink-950"
    >
      <div className="flex flex-col items-center gap-6">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 2, ease: 'linear' }}
          className="relative flex h-20 w-20 items-center justify-center"
        >
          <span className="absolute inset-0 rounded-full border border-neon-cyan/30" />
          <span className="absolute inset-2 rounded-full border-t border-neon-cyan" />
          <Eye className="h-7 w-7 text-neon-cyan" />
        </motion.div>
        <div className="text-center">
          <div className="font-display text-lg font-semibold text-white">
            Aegis<span className="text-neon-cyan">Vision</span>
          </div>
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: 140 }}
            transition={{ duration: 1.4, ease: 'easeInOut' }}
            className="mx-auto mt-3 h-px bg-gradient-to-r from-transparent via-neon-cyan to-transparent"
          />
          <div className="mt-2 font-mono text-[10px] uppercase tracking-[0.3em] text-slate-500">
            Initializing perception
          </div>
        </div>
      </div>
    </motion.div>
  );
}
