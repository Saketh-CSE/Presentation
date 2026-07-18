import { motion } from 'framer-motion';
import { Rocket, Layers, Globe, BrainCircuit, ShieldCheck, type LucideIcon, Phone, Cloud, Smile, Camera } from 'lucide-react';
import SectionShell from './SectionShell';

type Phase = {
  icon: LucideIcon;
  title: string;
  tag: string;
  done: boolean;
};

const phases: Phase[] = [
  { icon: Rocket, title: 'Face Recognition', tag: 'Q1', done: true },
  { icon: Layers, title: 'Attendance System', tag: 'Q2', done: true },
  { icon: Smile, title: 'Emotion Recognition', tag: 'Q3', done: false },
  { icon: Cloud, title: 'Cloud Dashboard', tag: 'Q4', done: false },
  { icon: Phone, title: 'Mobile App', tag: 'Next', done: false },
  { icon: Camera, title: 'Multi Camera Support', tag: 'Next', done: false },
];

export default function FutureTimeline() {
  return (
    <SectionShell
      id="future"
      eyebrow="Future Enhancements"
      title={
        <>
          The <span className="neon-text">roadmap</span>
        </>
      }
      subtitle="Where AegisVision evolves next."
    >
      <div className="relative mx-auto max-w-4xl">
        {/* vertical line */}
        <div className="absolute left-5 top-0 h-full w-px bg-gradient-to-b from-neon-cyan via-neon-purple to-transparent md:left-1/2" />

        <div className="space-y-10">
          {phases.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, x: i % 2 === 0 ? -40 : 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
              className={`relative flex items-center gap-6 md:w-1/2 ${
                i % 2 === 0 ? 'md:pr-12 md:text-right' : 'md:ml-auto md:pl-12'
              }`}
            >
              {/* node */}
              <span
                className={`absolute left-5 z-10 flex h-3 w-3 -translate-x-1/2 items-center justify-center rounded-full md:left-auto ${
                  i % 2 === 0 ? 'md:-right-6 md:left-auto' : 'md:-left-6'
                }`}
              >
                <span
                  className={`h-3 w-3 rounded-full ${
                    p.done ? 'bg-neon-cyan shadow-glow' : 'border border-neon-purple/60 bg-ink-900'
                  }`}
                />
                {p.done && (
                  <span className="absolute inset-0 animate-ping rounded-full bg-neon-cyan/40" />
                )}
              </span>

              <div className="glass flex-1 p-6 transition-all duration-500 hover:-translate-y-1 hover:shadow-glow">
                <div
                  className={`flex items-center gap-3 ${
                    i % 2 === 0 ? 'md:flex-row-reverse' : ''
                  }`}
                >
                  <div
                    className={`flex h-11 w-11 items-center justify-center rounded-xl border ${
                      p.done
                        ? 'border-neon-cyan/40 bg-neon-cyan/5 text-neon-cyan'
                        : 'border-neon-purple/30 bg-neon-purple/5 text-neon-purple'
                    }`}
                  >
                    <p.icon className="h-5 w-5" />
                  </div>
                  <div className={i % 2 === 0 ? 'md:text-right' : ''}>
                    <h3 className="font-display text-lg font-semibold text-white">{p.title}</h3>
                    <span className="font-mono text-[10px] uppercase tracking-widest text-slate-400">
                      {p.tag} · {p.done ? 'Shipped' : 'Planned'}
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </SectionShell>
  );
}
