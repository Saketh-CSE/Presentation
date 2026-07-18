import { motion } from 'framer-motion';
import {
  Video,
  ScanFace,
  Landmark,
  Brain,
  BarChart3,
  Activity,
  type LucideIcon,
} from 'lucide-react';
import SectionShell from './SectionShell';

type Module = {
  icon: LucideIcon;
  title: string;
  tag: string;
  description: string;
  accent: 'cyan' | 'purple';
};

const modules: Module[] = [
  {
    icon: Video,
    title: 'Video Acquisition',
    tag: 'OpenCV',
    description: 'Capture live or recorded classroom video streams.',
    accent: 'cyan',
  },
  {
    icon: ScanFace,
    title: 'Face Detection',
    tag: 'YOLOv8 Face',
    description: 'Detect multiple student faces with high accuracy.',
    accent: 'purple',
  },
  {
    icon: Landmark,
    title: 'Face Mesh',
    tag: 'MediaPipe',
    description: 'Extract 468 facial landmarks for analysis.',
    accent: 'cyan',
  },
  {
    icon: Brain,
    title: 'Feature Extraction',
    tag: 'EAR • MAR • Head Pose • Gaze',
    description: 'Generate behavioral features from facial landmarks.',
    accent: 'purple',
  },
  {
    icon: Activity,
    title: 'Behavior Classification',
    tag: 'XGBoost',
    description: 'Predict student behavior using machine learning.',
    accent: 'cyan',
  },
  {
    icon: BarChart3,
    title: 'Attention Analytics',
    tag: 'Dashboard',
    description: 'Visualize attention scores and classroom insights.',
    accent: 'purple',
  },
];

const accentMap = {
  cyan: 'text-neon-cyan group-hover:shadow-glow border-neon-cyan/30',
  purple: 'text-neon-purple group-hover:shadow-glow-purple border-neon-purple/30',
};

export default function CoreModules() {
  return (
    <SectionShell
      id="modules"
      eyebrow="Core Modules"
      title={
        <>
          AI <span className="neon-text">Core Modules</span>
        </>
      }
      subtitle="The complete AI pipeline powering AegisVision."
    >
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {modules.map((m, i) => (
          <motion.article
            key={m.title}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{
              duration: 0.6,
              delay: i * 0.1,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="group glass relative overflow-hidden p-7 transition-all duration-500 hover:-translate-y-2 hover:shadow-glow"
          >
            {/* Background Glow */}
            <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-br from-white/[0.04] to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

            {/* Icon */}
            <div
              className={`mb-6 inline-flex h-14 w-14 items-center justify-center rounded-xl border bg-white/[0.03] transition-all duration-500 group-hover:scale-110 ${accentMap[m.accent]}`}
            >
              <m.icon className="h-7 w-7" />
            </div>

            {/* Header */}
            <div className="flex items-center justify-between">
              <h3 className="font-display text-xl font-semibold text-white">
                {m.title}
              </h3>

              <span className="font-mono text-[10px] uppercase tracking-widest text-slate-500">
                {String(i + 1).padStart(2, '0')}
              </span>
            </div>

            {/* Technology Tag */}
            <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 font-mono text-[11px] text-slate-300">
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  m.accent === 'cyan'
                    ? 'bg-neon-cyan'
                    : 'bg-neon-purple'
                }`}
              />
              {m.tag}
            </div>

            {/* Description */}
            <p className="mt-5 text-sm leading-6 text-slate-400">
              {m.description}
            </p>

            {/* Bottom Accent Line */}
            <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-gradient-to-r from-neon-cyan to-neon-purple transition-all duration-700 group-hover:w-full" />
          </motion.article>
        ))}
      </div>
    </SectionShell>
  );
}