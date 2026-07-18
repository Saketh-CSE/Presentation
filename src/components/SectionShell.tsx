import { motion } from 'framer-motion';
import type { ReactNode } from 'react';

type Props = {
  id?: string;
  eyebrow: string;
  title: ReactNode;
  subtitle?: string;
  children: ReactNode;
  className?: string;
};

export default function SectionShell({
  id,
  eyebrow,
  title,
  subtitle,
  children,
  className = '',
}: Props) {
  return (
    <section id={id} className={`section-pad relative ${className}`}>
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto max-w-7xl"
      >
        <div className="mb-14 flex flex-col items-center text-center">
          <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-neon-cyan/30 bg-neon-cyan/5 px-4 py-1.5 font-mono text-xs uppercase tracking-[0.25em] text-neon-cyan">
            <span className="h-1.5 w-1.5 animate-pulseGlow rounded-full bg-neon-cyan" />
            {eyebrow}
          </span>
          <h2 className="font-display text-4xl font-semibold tracking-tight text-white md:text-5xl lg:text-6xl">
            {title}
          </h2>
          {subtitle && (
            <p className="mt-4 max-w-xl text-balance text-sm text-slate-400 md:text-base">
              {subtitle}
            </p>
          )}
        </div>
        {children}
      </motion.div>
    </section>
  );
}
