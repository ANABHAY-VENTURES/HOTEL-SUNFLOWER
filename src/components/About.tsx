import React from 'react';
import { motion } from 'framer-motion';
import { Compass, Sparkles } from 'lucide-react';

export const About: React.FC = () => {
  return (
    <section id="about" className="py-24 sm:py-36 bg-ivory text-charcoal relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 sm:px-10">
        {/* Subtle Section Header with staggered line */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="flex items-center gap-3 mb-12 sm:mb-16"
        >
          <div className="w-8 h-[1px] bg-bronze" />
          <span className="text-xs uppercase tracking-luxury text-bronze font-medium">01 / Our Philosophy</span>
        </motion.div>

        {/* Editorial Two-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Image with clipping mask reveal and hover response */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 relative group"
          >
            <div className="relative aspect-[4/5] overflow-hidden bg-sand/30 shadow-2xl">
              <motion.img
                whileHover={{ scale: 1.06 }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                src="https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1400&q=85"
                alt="SUNFLOWER Courtyard Architecture"
                className="w-full h-full object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-charcoal/5 group-hover:bg-transparent transition-colors duration-500" />
            </div>

            {/* Inset floating editorial badge with subtle float animation */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="absolute -bottom-6 -right-6 hidden sm:block bg-sand p-6 sm:p-8 max-w-xs shadow-xl border border-ivory/80 backdrop-blur-sm"
            >
              <div className="flex items-center gap-2 mb-2 text-charcoal">
                <Compass size={16} className="text-bronze-dark" />
                <span className="text-[10px] uppercase tracking-luxury font-semibold">Architectural Intent</span>
              </div>
              <p className="font-serif italic text-charcoal text-lg leading-snug">
                "Where stone retains the warmth of the sun and time ceases to hurry."
              </p>
            </motion.div>
          </motion.div>

          {/* Right Column: Narrative Typography with staggered reveal */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 space-y-8"
          >
            <div>
              <span className="text-xs uppercase tracking-luxury text-charcoal/50 font-medium block mb-3">
                Sanctuary in the Sun
              </span>
              <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-charcoal font-light leading-[1.12]">
                Crafted for Stillness, <br />
                <span className="italic text-bronze-dark font-normal">Rooted in Heritage.</span>
              </h2>
            </div>

            <div className="space-y-5 text-charcoal/80 font-light text-base sm:text-lg leading-relaxed">
              <p>
                Founded on the belief that true luxury is not excess, but serenity. SUNFLOWER was conceived as an architectural dialogue between warm limestone walls, century-old olive groves, and the gentle ebb of the sea.
              </p>
              <p className="text-charcoal/70 text-sm sm:text-base">
                Every corridor invites soft cross-breezes; every window frames an intentional vignette of amber light. From the tactile grain of unlacquered bronze handles to hand-spun flax linen, no detail is loud, yet everything is deeply felt.
              </p>
            </div>

            {/* 3 Pillars / Highlights with subtle hover scale */}
            <div className="grid grid-cols-3 gap-6 pt-6 border-t border-sand/60">
              <div className="group cursor-default">
                <span className="font-serif text-3xl sm:text-4xl text-charcoal font-normal group-hover:text-bronze transition-colors">24</span>
                <p className="text-[11px] uppercase tracking-wider text-charcoal/60 mt-1 font-medium">
                  Private Suites & Villas
                </p>
              </div>
              <div className="group cursor-default">
                <span className="font-serif text-3xl sm:text-4xl text-charcoal font-normal group-hover:text-bronze transition-colors">1884</span>
                <p className="text-[11px] uppercase tracking-wider text-charcoal/60 mt-1 font-medium">
                  Estate Heritage
                </p>
              </div>
              <div className="group cursor-default">
                <span className="font-serif text-3xl sm:text-4xl text-charcoal font-normal group-hover:text-bronze transition-colors">100%</span>
                <p className="text-[11px] uppercase tracking-wider text-charcoal/60 mt-1 font-medium">
                  Renewable & Organic
                </p>
              </div>
            </div>

            {/* Signature Quote */}
            <div className="pt-4 flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-sand/40 flex items-center justify-center text-bronze shrink-0">
                <Sparkles size={18} />
              </div>
              <div>
                <span className="font-serif text-lg text-charcoal block">Boutique Hospitality Atelier</span>
                <span className="text-xs text-charcoal/50 tracking-wider uppercase">Curated by Antoine & Claire Laurent</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
