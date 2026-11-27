import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Navigation, Compass, Sun } from 'lucide-react';
import { NEARBY_ATTRACTIONS } from '../data/hotelData';

export const Location: React.FC = () => {
  return (
    <section id="location" className="py-24 sm:py-32 bg-ivory text-charcoal relative">
      <div className="max-w-7xl mx-auto px-6 sm:px-10">
        {/* Section Header */}
        <div className="flex items-center gap-3 mb-12 sm:mb-16">
          <div className="w-8 h-[1px] bg-bronze" />
          <span className="text-xs uppercase tracking-luxury text-bronze font-medium">06 / Destination</span>
        </div>

        {/* Narrative & Geography */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start mb-16">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5 space-y-6"
          >
            <span className="text-xs uppercase tracking-luxury text-charcoal/50 font-medium block">
              The Southern Coastline
            </span>
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-charcoal font-light leading-tight">
              A Secluded Haven on the Mediterranean Coast
            </h2>
            <p className="text-charcoal/80 font-light text-base sm:text-lg leading-relaxed">
              Resting on a quiet coastal bluff surrounded by ancient olive groves and maritime pine forests, SUNFLOWER is deliberately positioned away from congested thoroughfares.
            </p>
            <p className="text-charcoal/70 text-sm sm:text-base font-light leading-relaxed">
              Arrive via private hotel transfer or private yacht mooring at our protected jetty. Our concierge coordinates seamless private charter connections from nearby international terminals.
            </p>

            <div className="pt-6 border-t border-sand/40 space-y-3">
              <div className="flex items-center gap-3 text-xs text-charcoal/75">
                <MapPin size={16} className="text-bronze" />
                <span>Via Costiera 144, Cala Serena, Riviera di Ponente</span>
              </div>
              <div className="flex items-center gap-3 text-xs text-charcoal/75">
                <Navigation size={16} className="text-bronze" />
                <span>45 minutes by private chauffeur from Nice / Genoa Terminals</span>
              </div>
              <div className="flex items-center gap-3 text-xs text-charcoal/75">
                <Compass size={16} className="text-bronze" />
                <span>Coordinates: 43°48'12.4"N 7°32'44.8"E</span>
              </div>
            </div>
          </motion.div>

          {/* Map/Landscape Presentation */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="lg:col-span-7 relative"
          >
            <div className="relative aspect-[16/10] overflow-hidden shadow-2xl border border-sand/40 bg-sand/20">
              <img
                src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1600&q=85"
                alt="Sunflower Coastline & Archipelago"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-charcoal/20" />

              {/* Pin Overlay */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
                <div className="w-5 h-5 rounded-full bg-bronze border-4 border-ivory shadow-xl animate-bounce" />
                <div className="mt-2 bg-charcoal/90 text-ivory text-[10px] uppercase tracking-luxury px-3 py-1.5 backdrop-blur-xs border border-sand/30 shadow-lg">
                  SUNFLOWER Estate
                </div>
              </div>

              {/* Micro badge */}
              <div className="absolute bottom-4 left-4 bg-ivory/90 backdrop-blur-xs px-4 py-2 border border-sand/50 flex items-center gap-2">
                <Sun size={14} className="text-bronze" />
                <span className="text-[11px] text-charcoal font-medium uppercase tracking-wider">310 Days of Annual Sunshine</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Nearby curated excursions */}
        <div>
          <h3 className="font-serif text-2xl text-charcoal mb-8 font-light">Nearby Curated Pursuits</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {NEARBY_ATTRACTIONS.map((attraction, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="bg-white border border-sand/40 overflow-hidden group hover:border-bronze/50 transition-colors"
              >
                <div className="h-44 overflow-hidden bg-sand/30">
                  <img
                    src={attraction.image}
                    alt={attraction.name}
                    className="w-full h-full object-cover group-hover:scale-106 transition-transform duration-700"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between text-[11px] text-bronze uppercase tracking-wider mb-2">
                    <span>{attraction.category}</span>
                    <span className="text-charcoal/50">{attraction.distance}</span>
                  </div>
                  <h4 className="font-serif text-xl text-charcoal mb-2 font-normal">{attraction.name}</h4>
                  <p className="text-xs text-charcoal/70 font-light leading-relaxed">{attraction.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
