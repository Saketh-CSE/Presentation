import { motion } from 'framer-motion';
import SectionShell from './SectionShell';

/** Minimal inline SVG marks — no external assets. */
function Logo({ kind }: { kind: string }) {
  const common = 'h-10 w-10';
  switch (kind) {
    case 'Python':
      return (
        <svg viewBox="0 0 24 24" className={common} fill="none">
          <path d="M12 2l3 3-3 3-3-3 3-3z" stroke="#ee4d2c" strokeWidth="1.5" />
          <path d="M8 9l4 4 4-4M7 14l5 5 5-5" stroke="#ee4d2c" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case 'OpenCV':
      return (
        <svg viewBox="0 0 24 24" className={common} fill="none">
          <path d="M4 16a8 8 0 1 1 16 0" stroke="#ff6b35" strokeWidth="1.4" strokeLinecap="round" />
          <circle cx="8" cy="16" r="1.6" fill="#ff6b35" />
          <circle cx="16" cy="16" r="1.6" fill="#ff6b35" />
        </svg>
      );
    case 'YOLOv8':
      return (
        <svg viewBox="0 0 24 24" className={common} fill="none">
          <path d="M12 2l3 3-3 3-3-3 3-3z" stroke="#ee4d2c" strokeWidth="1.5" />
          <path d="M8 9l4 4 4-4M7 14l5 5 5-5" stroke="#ee4d2c" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case 'MediaPipe':
      return (
        <svg viewBox="0 0 24 24" className={common} fill="none">
          <rect x="4" y="4" width="16" height="16" rx="3" stroke="#76b900" strokeWidth="1.4" />
          <path d="M9 9h6v6H9z" stroke="#76b900" strokeWidth="1.4" />
        </svg>
      );
    case 'XGBoost':
      return (
        <svg viewBox="0 0 24 24" className={common} fill="none">
          <circle cx="12" cy="12" r="8" stroke="#22b8a0" strokeWidth="1.4" />
          <circle cx="12" cy="12" r="2.5" fill="#22b8a0" />
          <path d="M12 4v3M12 17v3M4 12h3M17 12h3" stroke="#22b8a0" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      );
    case 'NumPy':
      return (
        <svg viewBox="0 0 24 24" className={common} fill="none">
          <path d="M4 16a8 8 0 1 1 16 0" stroke="#ff6b35" strokeWidth="1.4" strokeLinecap="round" />
          <circle cx="8" cy="16" r="1.6" fill="#ff6b35" />
          <circle cx="16" cy="16" r="1.6" fill="#ff6b35" />
        </svg>
      );
    case 'Ultralytics':
      return (
        <svg viewBox="0 0 24 24" className={common} fill="none">
          <circle cx="6" cy="12" r="2.4" fill="#e879f9" />
          <circle cx="18" cy="6" r="2.4" fill="#e879f9" />
          <circle cx="18" cy="18" r="2.4" fill="#e879f9" />
          <path d="M8.4 11l7.4-4M8.4 13l7.4 4" stroke="#e879f9" strokeWidth="1.3" />
        </svg>
      );
    case 'VS Code':
      return (
        <svg viewBox="0 0 24 24" className={common} fill="none">
          <rect x="4" y="10" width="4" height="4" fill="#2496ed" />
          <rect x="9" y="10" width="4" height="4" fill="#2496ed" />
          <rect x="14" y="10" width="4" height="4" fill="#2496ed" />
          <path d="M3 14h15a4 4 0 0 1-4 4H8a5 5 0 0 1-5-4z" stroke="#2496ed" strokeWidth="1.3" />
        </svg>
      );
    default:
      return null;
  }
}

const stack = [
  { kind: 'Python', name: 'Python', bubble: 'Core programming language' },
  { kind: 'OpenCV', name: 'OpenCV', bubble: 'Image & video processing' },
  { kind: 'YOLOv8', name: 'YOLOv8', bubble: 'Real-time object detection' },
  { kind: 'MediaPipe', name: 'MediaPipe', bubble: '468 facial landmark tracking' },
  { kind: 'XGBoost', name: 'XGBoost', bubble: 'Student behaviour classification' },
  { kind: 'NumPy', name: 'NumPy', bubble: 'Fast numerical computation' },
  { kind: 'Ultralytics', name: 'Ultralytics', bubble: 'YOLO training framework' },
  { kind: 'VS Code', name: 'VS Code', bubble: 'Development environment' },
];

export default function TechStack() {
  return (
    <SectionShell
      id="stack"
      eyebrow="Technology Stack"
      title={
        <>
          Built on <span className="neon-text">precision</span>
        </>
      }
      subtitle="An end-to-end MLOps constellation."
    >
      <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-8">
        {stack.map((t, i) => (
          <motion.div
            key={t.kind}
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.5, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ y: -6 }}
            className="glass group relative flex flex-col items-center gap-3 overflow-visible px-4 py-7 transition-shadow duration-500 hover:shadow-glow"
          >
            {/* Floating Neon Bubble */}
            <div className="absolute -top-16 left-1/2 z-50 -translate-x-1/2 pointer-events-none whitespace-nowrap rounded-full border border-cyan-400/40 bg-slate-900/90 px-4 py-2 text-xs text-cyan-300 backdrop-blur-xl shadow-[0_0_20px_rgba(34,211,238,.45)] opacity-0 group-hover:opacity-100 translate-y-3 group-hover:-translate-y-2 scale-75 group-hover:scale-100 transition-all duration-300">
              {t.bubble}
              <div className="absolute left-1/2 top-full h-3 w-3 -translate-x-1/2 rotate-45 border-r border-b border-cyan-400/40 bg-slate-900/90" />
            </div>

            <div className="transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6">
              <Logo kind={t.kind} />
            </div>
            <span className="font-mono text-[10px] uppercase tracking-widest text-slate-400 transition-colors group-hover:text-white">
              {t.name}
            </span>
          </motion.div>
        ))}
      </div>
    </SectionShell>
  );
}
