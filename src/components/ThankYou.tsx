import { motion } from 'framer-motion';
import ParticleField from './ParticleField';

export default function ThankYou() {
  return (
    <section id="contact" className="relative overflow-hidden section-pad">
      <ParticleField density={50} color="168, 85, 247" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-ink-950 via-transparent to-ink-950" />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 mx-auto max-w-3xl text-center"
      >
        <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-neon-purple/30 bg-neon-purple/5 px-4 py-1.5 font-mono text-xs uppercase tracking-[0.3em] text-neon-purple">
          <span className="h-1.5 w-1.5 animate-pulseGlow rounded-full bg-neon-purple" />
AegisVision
        </span>

        <h2 className="font-display text-5xl font-bold tracking-tight text-white md:text-7xl">
          Thank <span className="neon-text">you</span>
        </h2>

        <p className="mx-auto mt-6 max-w-md text-balance text-sm text-slate-400">
         Intelligent Classroom Analytics

        </p>

        <div className="mt-20 h-px w-full bg-gradient-to-r from-transparent via-white/10 to-transparent" />
        <p className="mt-6 font-mono text-[10px] uppercase tracking-[0.3em] text-slate-600">
          AegisVision © 2026 · Built for perception
        </p>
      </motion.div>
    </section>
  );
}
