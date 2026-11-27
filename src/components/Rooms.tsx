import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Bed, Users, Maximize2, Info } from 'lucide-react';
import { Room } from '../data/hotelData';
import { StorageService } from '../services/storageService';

interface RoomsProps {
  onSelectRoom: (room: Room) => void;
  onBookRoom: (roomId: string) => void;
}

type FilterCategory = 'All Rooms' | 'Deluxe' | 'Premium' | 'Suites' | 'Family';

export const Rooms: React.FC<RoomsProps> = ({ onSelectRoom, onBookRoom }) => {
  const [rooms, setRooms] = useState<Room[]>(() => StorageService.getRooms());
  const [activeCategory, setActiveCategory] = useState<FilterCategory>('All Rooms');

  useEffect(() => {
    const unsub = StorageService.subscribe(() => {
      setRooms(StorageService.getRooms());
    });
    return unsub;
  }, []);

  const categories: FilterCategory[] = ['All Rooms', 'Deluxe', 'Premium', 'Suites', 'Family'];

  const filteredRooms = activeCategory === 'All Rooms'
    ? rooms
    : rooms.filter(room => room.category === activeCategory);

  return (
    <section id="rooms" className="py-24 sm:py-36 bg-ivory-50 text-charcoal relative">
      <div className="max-w-7xl mx-auto px-6 sm:px-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="w-8 h-[1px] bg-bronze" />
              <span className="text-xs uppercase tracking-luxury text-bronze font-medium">02 / Accommodations</span>
            </div>
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-charcoal font-light leading-tight">
              Find Your Perfect Escape.
            </h2>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-md"
          >
            <p className="text-charcoal/80 font-light text-base sm:text-lg leading-relaxed">
              "Thoughtfully designed spaces where comfort meets understated luxury."
            </p>
            <div className="mt-3 flex items-center gap-2 text-xs text-charcoal/50 font-light">
              <Info size={13} className="text-bronze shrink-0" />
              <span>All tariffs and suite configurations represent demonstration values.</span>
            </div>
          </motion.div>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center gap-2 sm:gap-3 mb-14 border-b border-sand/40 pb-5">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2.5 text-xs uppercase tracking-luxury transition-all duration-300 relative border ${
                activeCategory === cat
                  ? 'border-charcoal bg-charcoal text-ivory font-medium shadow-xs'
                  : 'border-sand/60 bg-transparent text-charcoal/70 hover:border-charcoal hover:text-charcoal'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Room Grid with AnimatePresence */}
        <motion.div
          layout
          className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14"
        >
          <AnimatePresence mode="popLayout">
            {filteredRooms.map((room) => (
              <motion.div
                key={room.id}
                layout
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="group bg-white border border-sand/40 hover:border-bronze/60 transition-all duration-500 flex flex-col justify-between shadow-xs hover:shadow-xl"
              >
                {/* Image Container with smooth zoom and brightness transition */}
                <div
                  className="relative aspect-[16/10] overflow-hidden bg-sand/20 cursor-pointer"
                  onClick={() => onSelectRoom(room)}
                >
                  <img
                    src={room.image}
                    alt={room.name}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 ease-luxury group-hover:scale-108 group-hover:brightness-105"
                  />
                  <div className="absolute inset-0 bg-charcoal/10 group-hover:bg-transparent transition-colors duration-500" />

                  {/* Demo Price Badge */}
                  <div className="absolute top-4 right-4 bg-charcoal/85 text-ivory px-3.5 py-1.5 backdrop-blur-md text-xs font-light tracking-wide shadow-sm">
                    Sample <span className="font-serif text-base font-normal">€{room.pricePerNight}</span> / night
                  </div>

                  <div className="absolute top-4 left-4 flex gap-2">
                    <span className="bg-sand text-charcoal-deep px-3 py-1 text-[10px] uppercase tracking-luxury font-medium shadow-sm">
                      {room.category}
                    </span>
                    {room.featured && (
                      <span className="bg-bronze text-ivory px-3 py-1 text-[10px] uppercase tracking-luxury font-medium shadow-sm">
                        Signature
                      </span>
                    )}
                  </div>
                </div>

                {/* Room Card Body */}
                <div className="p-8 sm:p-10 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-4 text-xs text-charcoal/60 mb-3 font-light">
                      <span className="flex items-center gap-1.5"><Maximize2 size={13} className="text-bronze" /> {room.size}</span>
                      <span>•</span>
                      <span className="flex items-center gap-1.5"><Users size={13} className="text-bronze" /> {room.occupancy}</span>
                      <span>•</span>
                      <span className="flex items-center gap-1.5"><Bed size={13} className="text-bronze" /> {room.bed}</span>
                    </div>

                    <h3
                      onClick={() => onSelectRoom(room)}
                      className="font-serif text-2xl sm:text-3xl text-charcoal font-normal group-hover:text-bronze transition-colors duration-300 cursor-pointer"
                    >
                      {room.name}
                    </h3>
                    <p className="text-xs text-bronze uppercase tracking-subtle mt-1 mb-4">
                      {room.tagline}
                    </p>
                    <p className="text-charcoal/70 text-sm font-light leading-relaxed mb-6">
                      {room.description}
                    </p>

                    {/* Highlights list */}
                    <div className="space-y-2 mb-8 pt-4 border-t border-sand/30">
                      {room.amenities.slice(0, 3).map((item, i) => (
                        <div key={i} className="text-xs text-charcoal/75 flex items-center gap-2.5">
                          <span className="w-1 h-1 rounded-full bg-bronze" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Action Buttons with hover states */}
                  <div className="pt-6 border-t border-sand/30 flex items-center justify-between gap-4">
                    <button
                      onClick={() => onSelectRoom(room)}
                      className="text-xs uppercase tracking-luxury text-charcoal hover:text-bronze transition-colors flex items-center gap-1 group/btn font-medium py-1"
                    >
                      <span>View Details</span>
                      <ArrowUpRight size={14} className="group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform duration-300" />
                    </button>

                    <motion.button
                      whileHover={{ scale: 1.04 }}
                      whileTap={{ scale: 0.96 }}
                      onClick={() => onBookRoom(room.id)}
                      className="px-6 py-2.5 bg-charcoal text-ivory text-xs uppercase tracking-luxury hover:bg-bronze transition-colors duration-300 shadow-sm"
                    >
                      Check Availability
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};
