import React from 'react';
import { motion } from 'framer-motion';
import { Waves, Clock, Sun, Sparkles } from 'lucide-react';

export const SwimmingPool: React.FC = () => {
  return (
    <section id="pool" className="py-24 sm:py-36 bg-ivory-50 text-charcoal relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 sm:px-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="w-8 h-[1px] bg-bronze" />
              <span className="text-xs uppercase tracking-luxury text-bronze font-medium">07 / Aquatic Serenity</span>
            </div>
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-charcoal font-light leading-tight">
              The Travertine Pool.
            </h2>
          </motion.div>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="text-charcoal/70 font-light max-w-md text-sm sm:text-base leading-relaxed"
          >
            "Carved from natural honed stone where water meets the azure sky." A quiet 30-meter heated infinity pool positioned seamlessly along the cliff edge.
          </motion.p>
        </div>

        {/* Large Cinematic Pool Presentation */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="relative aspect-[16/9] sm:aspect-[21/9] overflow-hidden shadow-2xl mb-12 bg-charcoal-deep"
        >
          <img
            src="https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?auto=format&fit=crop&w=2200&q=85"
            alt="SUNFLOWER Travertine Pool"
            className="w-full h-full object-cover transition-transform duration-1000 hover:scale-103"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal/70 via-transparent to-transparent" />

          {/* Badge overlays */}
          <div className="absolute top-6 left-6 flex gap-2">
            <span className="bg-charcoal/80 text-ivory text-xs uppercase tracking-luxury px-3.5 py-1.5 backdrop-blur-xs">
              30m Honed Travertine
            </span>
            <span className="bg-sand text-charcoal text-xs uppercase tracking-luxury px-3 py-1 font-medium hidden sm:inline">
              Naturally Heated 28°C
            </span>
          </div>

          <div className="absolute bottom-6 left-6 right-6 flex flex-col sm:flex-row justify-between items-start sm:items-end text-ivory">
            <div>
              <span className="text-xs uppercase tracking-luxury text-sand block mb-1">Zero-Edge Horizon</span>
              <h3 className="font-serif text-2xl sm:text-3xl text-ivory font-light">Panoramic Coastal Viewpoint</h3>
            </div>
            <div className="mt-3 sm:mt-0 flex items-center gap-2 bg-charcoal/80 px-4 py-2 backdrop-blur-xs text-xs text-sand">
              <Clock size={13} />
              <span>Poolside Access: 07:00 — 21:00 Daily</span>
            </div>
          </div>
        </motion.div>

        {/* Poolside Experience Highlights */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-4">
          <div className="p-6 bg-white border border-sand/40 space-y-3 shadow-xs">
            <div className="w-9 h-9 rounded-full bg-sand/30 flex items-center justify-center text-bronze">
              <Sun size={17} />
            </div>
            <h4 className="font-serif text-xl text-charcoal font-normal">Olive Canopy Cabanas</h4>
            <p className="text-xs text-charcoal/70 font-light leading-relaxed">
              Private double sunbeds shaded by centenary olive boughs, featuring call buttons for dedicated refreshment service.
            </p>
          </div>

          <div className="p-6 bg-white border border-sand/40 space-y-3 shadow-xs">
            <div className="w-9 h-9 rounded-full bg-sand/30 flex items-center justify-center text-bronze">
              <Waves size={17} />
            </div>
            <h4 className="font-serif text-xl text-charcoal font-normal">Salt-Enriched Immersion</h4>
            <p className="text-xs text-charcoal/70 font-light leading-relaxed">
              Gentle magnesium and Mediterranean salt water purification system, leaving the skin soothed without harsh chemicals.
            </p>
          </div>

          <div className="p-6 bg-white border border-sand/40 space-y-3 shadow-xs">
            <div className="w-9 h-9 rounded-full bg-sand/30 flex items-center justify-center text-bronze">
              <Sparkles size={17} />
            </div>
            <h4 className="font-serif text-xl text-charcoal font-normal">Botanical Infusions & Spritz</h4>
            <p className="text-xs text-charcoal/70 font-light leading-relaxed">
              Complimentary seasonal fruit skewers, chilled cucumber towels, and house-distilled rosemary waters offered hourly.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
