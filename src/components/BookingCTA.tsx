import React from 'react';
import { motion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';

interface BookingCTAProps {
  onOpenBooking: () => void;
}

export const BookingCTA: React.FC<BookingCTAProps> = ({ onOpenBooking }) => {
  return (
    <section className="relative py-32 sm:py-44 overflow-hidden bg-charcoal text-ivory">
      {/* Background with immersive imagery */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=2400&q=85"
          alt="SUNFLOWER Evening Terrace"
          className="w-full h-full object-cover object-center filter brightness-50"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal-deep via-charcoal/60 to-charcoal-deep" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-6 sm:px-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="space-y-6"
        >
          <span className="text-xs uppercase tracking-[0.3em] text-sand font-medium block">
            Begin Your Quiet Chapter
          </span>

          <h2 className="font-serif text-5xl sm:text-6xl md:text-7xl font-light text-ivory leading-tight">
            Your Escape <br />
            <span className="italic text-sand font-normal">Begins Here.</span>
          </h2>

          <p className="text-ivory/75 font-light text-base sm:text-lg max-w-xl mx-auto leading-relaxed">
            Reserve your suite or private residence. Allow us to curate each detail of your stay from arrival transfers to bespoke dining and silent sanctuaries.
          </p>

          <div className="pt-6">
            <button
              onClick={onOpenBooking}
              className="px-10 py-4 bg-sand text-charcoal hover:bg-ivory hover:text-charcoal text-xs uppercase tracking-luxury font-medium transition-all duration-300 shadow-2xl inline-flex items-center gap-2 group"
            >
              <span>Book Your Stay</span>
              <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          <div className="pt-8 text-xs text-ivory/50 uppercase tracking-widest font-light">
            Guaranteed Best Tariff • Personalized Arrival Itinerary • Complimentary Wellness Access
          </div>
        </motion.div>
      </div>
    </section>
  );
};
