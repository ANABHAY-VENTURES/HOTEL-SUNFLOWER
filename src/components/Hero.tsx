import React, { useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, ChevronRight } from 'lucide-react';
import { StorageService } from '../services/storageService';

interface HeroProps {
  onOpenBooking: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenBooking }) => {
  const [content, setContent] = useState(() => StorageService.getContent());

  useEffect(() => {
    const unsub = StorageService.subscribe(() => {
      setContent(StorageService.getContent());
    });
    return unsub;
  }, []);

  const { scrollY } = useScroll();
  // Subtle parallax background shift
  const bgY = useTransform(scrollY, [0, 800], [0, 180]);
  const textY = useTransform(scrollY, [0, 600], [0, 90]);
  const opacity = useTransform(scrollY, [0, 500], [1, 0.4]);

  return (
    <section id="home" className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-charcoal">
      {/* Background Image with slow zoom & gentle scroll parallax */}
      <motion.div
        style={{ y: bgY }}
        initial={{ scale: 1.15 }}
        animate={{ scale: 1.0 }}
        transition={{ duration: 10, ease: 'easeOut' }}
        className="absolute inset-0 z-0 will-change-transform"
      >
        <img
          src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=2400&q=85"
          alt="SUNFLOWER Luxury Sanctuary"
          className="w-full h-full object-cover object-center"
        />
        {/* Editorial refined gradient overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal-deep via-charcoal/40 to-charcoal/30" />
        <div className="absolute inset-0 bg-charcoal/20 backdrop-brightness-[0.92]" />
      </motion.div>

      {/* Hero Content with parallax offset */}
      <motion.div
        style={{ y: textY, opacity }}
        className="relative z-10 max-w-5xl mx-auto px-6 text-center text-ivory flex flex-col items-center"
      >
        {/* Brand Tagline pill */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="inline-flex items-center gap-3 px-4 py-1.5 border border-ivory/20 bg-charcoal/35 backdrop-blur-md mb-8"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-bronze animate-pulse" />
          <span className="text-[11px] sm:text-xs uppercase tracking-[0.25em] text-sand-light font-light">
            A Place to Pause. A Space to Belong.
          </span>
        </motion.div>

        {/* Main Headline with synchronized CMS text */}
        <motion.h1
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="font-serif text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-light tracking-tight leading-[1.05] text-ivory mb-6"
        >
          {content.heroHeadline.includes('The Ordinary') ? (
            <>
              A Stay Beyond <br />
              <motion.span
                initial={{ opacity: 0, filter: 'blur(4px)' }}
                animate={{ opacity: 1, filter: 'blur(0px)' }}
                transition={{ duration: 1.2, delay: 0.8, ease: [0.22, 1, 0.36, 1] }}
                className="italic font-normal text-sand"
              >
                The Ordinary.
              </motion.span>
            </>
          ) : (
            content.heroHeadline
          )}
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.0, delay: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="text-base sm:text-lg md:text-xl text-ivory/85 font-light tracking-wide max-w-xl mx-auto mb-10 leading-relaxed"
        >
          {content.heroSubtitle}
        </motion.p>

        {/* CTAs with hover and scale feedback */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 1.05, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6 w-full sm:w-auto"
        >
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={onOpenBooking}
            className="w-full sm:w-auto px-8 py-4 bg-sand text-charcoal hover:bg-ivory hover:text-charcoal font-medium text-xs uppercase tracking-luxury transition-all duration-300 shadow-xl group flex items-center justify-center gap-2"
          >
            <span>Book Your Stay</span>
            <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform" />
          </motion.button>

          <motion.a
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            href="#rooms"
            className="w-full sm:w-auto px-8 py-4 border border-ivory/50 text-ivory hover:bg-white/10 hover:border-ivory font-light text-xs uppercase tracking-luxury backdrop-blur-xs transition-all duration-300 flex items-center justify-center"
          >
            Explore Rooms
          </motion.a>
        </motion.div>
      </motion.div>

      {/* Animated Scroll Indicator with pulse & bounce */}
      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-ivory/70 hover:text-ivory transition-colors group cursor-pointer"
      >
        <span className="text-[10px] uppercase tracking-[0.3em] font-light">Scroll to Explore</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 2.2, ease: 'easeInOut' }}
          className="p-1 border border-ivory/30 rounded-full group-hover:border-ivory transition-colors"
        >
          <ArrowDown size={14} className="text-sand group-hover:text-ivory transition-colors" />
        </motion.div>
      </motion.a>
    </section>
  );
};
