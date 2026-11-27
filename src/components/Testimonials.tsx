import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { TESTIMONIALS } from '../data/hotelData';

export const Testimonials: React.FC = () => {
  const [currentIdx, setCurrentIdx] = useState<number>(0);

  const prev = () => {
    setCurrentIdx((prev) => (prev === 0 ? TESTIMONIALS.length - 1 : prev - 1));
  };

  const next = () => {
    setCurrentIdx((prev) => (prev === TESTIMONIALS.length - 1 ? 0 : prev + 1));
  };

  const item = TESTIMONIALS[currentIdx];

  return (
    <section className="py-24 sm:py-32 bg-ivory-100 text-charcoal relative overflow-hidden border-t border-b border-sand/30">
      <div className="max-w-5xl mx-auto px-6 sm:px-10 text-center">
        {/* Subtle section header */}
        <div className="inline-flex items-center gap-3 mb-10">
          <div className="w-8 h-[1px] bg-bronze" />
          <span className="text-xs uppercase tracking-luxury text-bronze font-medium">07 / Guest Reflections</span>
          <div className="w-8 h-[1px] bg-bronze" />
        </div>

        {/* Quote symbol */}
        <div className="w-12 h-12 mx-auto mb-8 rounded-full bg-sand/30 flex items-center justify-center text-bronze">
          <Quote size={20} />
        </div>

        {/* Minimalist slider content */}
        <div className="relative min-h-[220px] flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-6 max-w-3xl"
            >
              <blockquote className="font-serif text-2xl sm:text-3xl md:text-4xl text-charcoal font-light leading-relaxed italic">
                "{item.quote}"
              </blockquote>

              <div className="pt-4">
                <div className="font-serif text-lg text-charcoal font-normal">{item.author}</div>
                <div className="text-xs uppercase tracking-luxury text-charcoal/50 mt-1">
                  {item.origin} • Stayed in {item.roomType} • {item.stayDate}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Slider Controls */}
        <div className="flex items-center justify-center gap-6 mt-12">
          <button
            onClick={prev}
            aria-label="Previous testimonial"
            className="p-3 border border-sand/60 text-charcoal hover:border-charcoal hover:bg-sand/30 transition-all rounded-full focus:outline-none"
          >
            <ChevronLeft size={18} />
          </button>

          {/* Dots */}
          <div className="flex gap-2">
            {TESTIMONIALS.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentIdx(idx)}
                aria-label={`Go to slide ${idx + 1}`}
                className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                  currentIdx === idx ? 'w-8 bg-charcoal' : 'bg-sand'
                }`}
              />
            ))}
          </div>

          <button
            onClick={next}
            aria-label="Next testimonial"
            className="p-3 border border-sand/60 text-charcoal hover:border-charcoal hover:bg-sand/30 transition-all rounded-full focus:outline-none"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>
    </section>
  );
};
