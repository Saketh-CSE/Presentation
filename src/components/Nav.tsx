import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Eye } from 'lucide-react';

const links = [
  { label: 'Workflow', href: '#workflow' },
  { label: 'Stack', href: '#stack' },
  { label: 'Modules', href: '#modules' },
  { label: 'Demos', href: '#showcase' },
  { label: 'Analytics', href: '#analytics' },
  { label: 'Results', href: '#results' },
  { label: 'Future', href: '#future' },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, delay: 0.2 }}
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled ? 'border-b border-white/10 bg-ink-950/70 backdrop-blur-xl' : 'bg-transparent'
      }`}
    >
      <nav className="relative mx-auto flex max-w-7xl items-center justify-between px-6 py-4 md:px-12">
        <a href="#top" className="relative z-10 flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-neon-cyan/40 bg-neon-cyan/5">
            <Eye className="h-5 w-5 text-neon-cyan" />
          </span>
          <span className="font-display text-lg font-semibold text-white">
            Aegis<span className="text-neon-cyan">Vision</span>
          </span>
        </a>

        <div className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-7 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="font-mono text-xs uppercase tracking-widest text-slate-400 transition-colors hover:text-neon-cyan"
            >
              {l.label}
            </a>
          ))}
        </div>

        <div className="relative z-10 flex items-center gap-3">
          <a href="#top" className="hidden md:inline-flex">
            <img src="/image.png" alt="Vignan logo" className="h-20 w-auto" />
          </a>

          <button
            onClick={() => setOpen((v) => !v)}
            className="flex h-9 w-9 flex-col items-center justify-center gap-1.5 md:hidden"
            aria-label="Menu"
          >
            <span className={`h-px w-6 bg-white transition-all ${open ? 'translate-y-2 rotate-45' : ''}`} />
            <span className={`h-px w-6 bg-white transition-all ${open ? 'opacity-0' : ''}`} />
            <span className={`h-px w-6 bg-white transition-all ${open ? '-translate-y-2 -rotate-45' : ''}`} />
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-t border-white/10 bg-ink-950/90 backdrop-blur-xl md:hidden"
          >
            <div className="flex flex-col gap-1 px-6 py-4">
              {links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="rounded-lg px-3 py-2 font-mono text-xs uppercase tracking-widest text-slate-400 hover:bg-white/5 hover:text-neon-cyan"
                >
                  {l.label}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
