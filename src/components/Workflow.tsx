import { motion } from 'framer-motion';
import {
  Camera,
  Cpu,
  Filter,
  Boxes,
  Brain,
  AlertTriangle,
  type LucideIcon,
} from 'lucide-react';
import SectionShell from './SectionShell';

type Step = {
  icon: LucideIcon;
  label: string;
  hint: string;
};

const steps: Step[] = [
  { icon: Camera, label: 'Camera', hint: 'Live / Recorded Video' },
  { icon: Filter, label: 'YOLO Face Detection', hint: 'Detect Multiple Faces' },
  { icon: Cpu, label: 'Face Cropping', hint: 'Extract Face Regions' },
  { icon: Boxes, label: 'MediaPipe Face Mesh', hint: '468 Facial Landmarks' },
  { icon: Brain, label: 'Feature Extraction', hint: 'EAR • MAR • Head Pose • Gaze' },
  { icon: AlertTriangle, label: 'XGBoost Classifier', hint: 'Predict Student Behavior' },
  { icon: Filter, label: 'Attention Analytics', hint: 'Score & Classroom Insights' },
];

export default function Workflow() {
  return (
    <SectionShell
      id="workflow"
      eyebrow="System Workflow"
      title={
        <>
          The <span className="neon-text">pipeline</span>
        </>
      }
      subtitle="Data flows through six neural stages — each glowing as it activates."
    >
      <div className="relative">
        {/* horizontal glow line on desktop */}
        <div className="pointer-events-none absolute left-0 right-0 top-1/2 hidden h-px -translate-y-1/2 bg-gradient-to-r from-transparent via-neon-cyan/40 to-transparent lg:block" />

        <div className="grid grid-cols-2 gap-6 md:grid-cols-3 lg:grid-cols-6 lg:gap-4">
          {steps.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="group relative flex flex-col items-center text-center"
            >
              <div className="relative mb-5">
                {/* pulsing halo */}
                <span className="absolute inset-0 -z-10 rounded-2xl bg-neon-cyan/20 opacity-0 blur-xl transition-opacity duration-500 group-hover:opacity-100" />
                <div className="glass-strong flex h-20 w-20 items-center justify-center transition-all duration-500 group-hover:scale-110 group-hover:neon-border">
                  <s.icon className="h-8 w-8 text-neon-cyan transition-colors group-hover:text-white" />
                </div>
                {/* node index */}
                <span className="absolute -right-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full border border-neon-purple/40 bg-ink-900 font-mono text-[10px] text-neon-purple">
                  {String(i + 1).padStart(2, '0')}
                </span>
              </div>
              <div className="font-display text-base font-semibold text-white">{s.label}</div>
              <div className="mt-1 font-mono text-[10px] uppercase tracking-widest text-slate-500">
                {s.hint}
              </div>

              {/* animated traveling pulse between nodes (desktop) */}
              {i < steps.length - 1 && (
                <motion.span
                  className="absolute right-[-1.5rem] top-10 hidden h-1.5 w-1.5 rounded-full bg-neon-cyan shadow-glow lg:block"
                  animate={{ x: [0, 24, 0], opacity: [0, 1, 0] }}
                  transition={{ repeat: Infinity, duration: 2.4, delay: i * 0.3, ease: 'easeInOut' }}
                />
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </SectionShell>
  );
}
