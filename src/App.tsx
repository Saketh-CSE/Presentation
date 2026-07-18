import { useEffect, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import Loader from './components/Loader';
import Nav from './components/Nav';
import Hero from './components/hero/Hero';
import Workflow from './components/Workflow';
import TechStack from './components/TechStack';
import CoreModules from './components/CoreModules';
import VideoShowcase from './components/VideoShowcase';
import Analytics from './components/Analytics';
import ResultsGallery from './components/ResultsGallery';
import FutureTimeline from './components/FutureTimeline';
import ThankYou from './components/ThankYou';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 1600);
    return () => clearTimeout(t);
  }, []);

  // GSAP scroll-triggered section reveals (subtle parallax + fade)
  useEffect(() => {
    if (loading) return;
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('section').forEach((sec) => {
        gsap.fromTo(
          sec,
          { opacity: 0.6 },
          {
            opacity: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: sec,
              start: 'top 80%',
              end: 'top 30%',
              scrub: true,
            },
          }
        );
      });
    });
    return () => ctx.revert();
  }, [loading]);

  return (
    <>
      <AnimatePresence>{loading && <Loader />}</AnimatePresence>

      <div id="top" className="relative">
        <Nav />
        <main>
          <Hero />
          <Workflow />
          <TechStack />
          <CoreModules />
          <VideoShowcase />
          <Analytics />
          <ResultsGallery />
          <FutureTimeline />
          <ThankYou />
        </main>
      </div>
    </>
  );
}
