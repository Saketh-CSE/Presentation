import { motion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import { Suspense, lazy } from 'react';
import ParticleField from '../ParticleField';

const HeroScene = lazy(() => import('./HeroScene'));

export default function Hero() {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden">
      {/* 3D scene layer */}
      <div className="absolute inset-0">
        <Suspense fallback={null}>
          <HeroScene />
        </Suspense>
      </div>

      {/* Particle + grid ambience */}
      <ParticleField density={40} color="124, 211, 252" />
      <div className="pointer-events-none absolute inset-0 bg-grid bg-grid-faint opacity-40" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-ink-950/40 via-transparent to-ink-950" />

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-5xl px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 font-mono text-xs uppercase tracking-[0.3em] text-neon-cyan backdrop-blur-md"
        >
          <span className="h-2 w-2 animate-pulseGlow rounded-full bg-neon-cyan" />
          AI Classroom Analytics
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="font-display text-6xl font-bold leading-[0.95] tracking-tight text-white md:text-8xl lg:text-9xl"
        >
          Aegis<span className="neon-text">Vision</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.35 }}
          className="mx-auto mt-6 max-w-md text-balance text-sm text-slate-300/80 md:text-base"
        >
          Real-Time Student Attention & Classroom Behavior Analysis.
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="mt-20 flex flex-col items-center gap-2 text-slate-500"
        >
          <span className="font-mono text-[10px] uppercase tracking-[0.3em]">Scroll</span>
          <motion.span animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 1.8 }}>
            <ArrowDown className="h-4 w-4 text-neon-cyan" />
          </motion.span>
        </motion.div>
      </div>
    </section>
  );
}
