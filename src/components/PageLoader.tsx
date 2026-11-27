import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface PageLoaderProps {
  onComplete: () => void;
}

export const PageLoader: React.FC<PageLoaderProps> = ({ onComplete }) => {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    // Respect prefers-reduced-motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const duration = prefersReducedMotion ? 600 : 2200;

    const timer = setTimeout(() => {
      setIsVisible(false);
      setTimeout(onComplete, 700);
    }, duration);

    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          key="loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] bg-charcoal flex flex-col items-center justify-center text-ivory pointer-events-none select-none"
        >
          {/* Subtle Ambient Glow */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-sand/10 via-transparent to-transparent pointer-events-none" />

          {/* Elegant Emblem & Brand Wordmark */}
          <div className="relative z-10 flex flex-col items-center text-center px-6">
            {/* Minimalist Sun geometry emblem */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0, rotate: -15 }}
              animate={{ scale: 1, opacity: 1, rotate: 0 }}
              transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
              className="w-12 h-12 mb-6 border border-sand/40 rounded-full flex items-center justify-center p-2 relative"
            >
              <div className="w-4 h-4 rounded-full bg-sand/80 shadow-lg shadow-sand/20" />
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-0 border-t border-sand/60 rounded-full"
              />
            </motion.div>

            {/* Wordmark with luxurious letter-spacing transition */}
            <motion.h1
              initial={{ opacity: 0, y: 15, letterSpacing: '0.15em' }}
              animate={{ opacity: 1, y: 0, letterSpacing: '0.45em' }}
              transition={{ duration: 1.4, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="font-serif text-3xl sm:text-5xl font-light tracking-[0.45em] uppercase text-ivory"
            >
              SUNFLOWER
            </motion.h1>

            {/* Subtitle Reveal */}
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 0.7, y: 0 }}
              transition={{ duration: 1.0, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="text-[10px] sm:text-xs uppercase tracking-[0.3em] text-sand mt-2 font-light"
            >
              A Place to Pause. A Space to Belong.
            </motion.p>

            {/* Refined hairline loading bar */}
            <div className="w-40 sm:w-56 h-[1px] bg-white/10 mt-10 overflow-hidden relative">
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: '100%' }}
                transition={{ duration: 1.8, ease: 'easeInOut', repeat: Infinity }}
                className="w-1/2 h-full bg-gradient-to-r from-transparent via-sand to-transparent"
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
