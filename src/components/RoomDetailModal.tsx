import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Bed, Maximize2, Users, Eye, Sparkles, ChevronLeft, ChevronRight, Info } from 'lucide-react';
import { Room } from '../data/hotelData';

interface RoomDetailModalProps {
  room: Room | null;
  onClose: () => void;
  onBookRoom: (roomId: string) => void;
}

export const RoomDetailModal: React.FC<RoomDetailModalProps> = ({ room, onClose, onBookRoom }) => {
  const [activeImageIdx, setActiveImageIdx] = useState<number>(0);

  if (!room) return null;

  const images = room.galleryImages || [room.image, room.secondaryImage];

  const handlePrevImage = () => {
    setActiveImageIdx((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const handleNextImage = () => {
    setActiveImageIdx((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-charcoal/85 backdrop-blur-md"
        />

        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="relative w-full max-w-4xl bg-ivory text-charcoal border border-sand/40 shadow-2xl z-10 max-h-[92vh] overflow-y-auto"
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            aria-label="Close modal"
            className="absolute top-4 right-4 z-30 p-2.5 bg-ivory/90 text-charcoal/80 hover:text-charcoal hover:bg-ivory transition-colors rounded-full shadow-lg"
          >
            <X size={20} />
          </button>

          {/* Header image slider with prev/next arrows */}
          <div className="relative h-72 sm:h-[420px] w-full overflow-hidden bg-charcoal-deep">
            <img
              src={images[activeImageIdx]}
              alt={room.name}
              className="w-full h-full object-cover transition-all duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-charcoal/70 via-transparent to-black/20" />

            {/* Slider Controls */}
            <button
              onClick={handlePrevImage}
              aria-label="Previous room photo"
              className="absolute left-4 top-1/2 -translate-y-1/2 z-20 p-2.5 bg-black/30 hover:bg-black/50 text-ivory rounded-full backdrop-blur-xs transition-colors"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              onClick={handleNextImage}
              aria-label="Next room photo"
              className="absolute right-4 top-1/2 -translate-y-1/2 z-20 p-2.5 bg-black/30 hover:bg-black/50 text-ivory rounded-full backdrop-blur-xs transition-colors"
            >
              <ChevronRight size={20} />
            </button>

            {/* Thumbnail switcher */}
            <div className="absolute bottom-4 left-6 flex gap-2 z-20">
              {images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImageIdx(idx)}
                  className={`w-14 h-10 border transition-all overflow-hidden ${
                    activeImageIdx === idx ? 'border-ivory scale-105 shadow-md' : 'border-white/40 opacity-60 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt="preview" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>

            <div className="absolute top-6 left-6 z-20 flex gap-2">
              <span className="text-xs uppercase tracking-luxury px-3 py-1 bg-charcoal/85 text-ivory/90 backdrop-blur-xs">
                {room.size}
              </span>
              <span className="text-xs uppercase tracking-luxury px-3 py-1 bg-sand text-charcoal font-medium">
                {room.category}
              </span>
            </div>
          </div>

          {/* Content */}
          <div className="p-6 sm:p-10 space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-4 border-b border-sand/40 pb-6">
              <div>
                <span className="text-xs uppercase tracking-luxury text-bronze block mb-1">Accommodation Overview</span>
                <h3 className="font-serif text-3xl sm:text-4xl text-charcoal font-normal">{room.name}</h3>
                <p className="text-charcoal/70 text-sm mt-1 italic">{room.tagline}</p>
              </div>
              <div className="text-left sm:text-right">
                <span className="text-xs text-charcoal/60 uppercase tracking-subtle block">Sample Nightly Tariff</span>
                <div className="font-serif text-3xl text-charcoal font-normal">€{room.pricePerNight}</div>
                <span className="text-[10px] text-charcoal/50 block">Demo Pricing • Excl. Taxes</span>
              </div>
            </div>

            {/* Spec grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-4 bg-sand/20 px-6 border border-sand/30">
              <div className="flex items-center gap-3">
                <Maximize2 size={16} className="text-bronze shrink-0" />
                <div>
                  <div className="text-[10px] uppercase text-charcoal/50 font-medium tracking-wider">Dimensions</div>
                  <div className="text-xs font-medium text-charcoal">{room.size}</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Users size={16} className="text-bronze shrink-0" />
                <div>
                  <div className="text-[10px] uppercase text-charcoal/50 font-medium tracking-wider">Capacity</div>
                  <div className="text-xs font-medium text-charcoal">{room.occupancy}</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Bed size={16} className="text-bronze shrink-0" />
                <div>
                  <div className="text-[10px] uppercase text-charcoal/50 font-medium tracking-wider">Bedding</div>
                  <div className="text-xs font-medium text-charcoal">{room.bed}</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Eye size={16} className="text-bronze shrink-0" />
                <div>
                  <div className="text-[10px] uppercase text-charcoal/50 font-medium tracking-wider">Aspect</div>
                  <div className="text-xs font-medium text-charcoal">{room.view}</div>
                </div>
              </div>
            </div>

            {/* Full description */}
            <div>
              <h4 className="font-serif text-xl text-charcoal mb-3">Architectural Philosophy & Overview</h4>
              <p className="text-charcoal/80 text-sm sm:text-base leading-relaxed font-light">
                {room.description} Crafted with raw local materials, tactile fabrics, and custom hand-sculpted joinery, each suite is balanced for profound sensory rest and uninterrupted connection to the surrounding coastal nature.
              </p>
            </div>

            {/* Curated Amenities */}
            <div>
              <h4 className="font-serif text-xl text-charcoal mb-4 flex items-center gap-2">
                <Sparkles size={16} className="text-bronze" /> Curated Inclusions & Amenities
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {room.amenities.map((amenity, idx) => (
                  <div key={idx} className="flex items-center gap-3 text-sm text-charcoal/75">
                    <span className="w-1.5 h-1.5 rounded-full bg-bronze shrink-0" />
                    <span>{amenity}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Demo Notice Banner */}
            <div className="p-4 bg-sand/30 border border-sand/60 flex items-start gap-3">
              <Info size={16} className="text-bronze shrink-0 mt-0.5" />
              <p className="text-xs text-charcoal/70 leading-relaxed font-light">
                <strong>Demonstration Accommodation:</strong> This room overview and all associated rates are illustrative prototypes for the SUNFLOWER Hotel website.
              </p>
            </div>

            {/* Actions */}
            <div className="pt-6 border-t border-sand/40 flex flex-col sm:flex-row items-center justify-between gap-4">
              <p className="text-xs text-charcoal/60">
                Direct booking benefits: Bespoke arrival amenity & guaranteed late check-out.
              </p>
              <div className="flex gap-4 w-full sm:w-auto">
                <button
                  onClick={onClose}
                  className="w-1/2 sm:w-auto px-6 py-3 border border-charcoal/20 text-charcoal text-xs uppercase tracking-luxury hover:bg-sand/30 transition-colors"
                >
                  Close
                </button>
                <button
                  onClick={() => {
                    onClose();
                    onBookRoom(room.id);
                  }}
                  className="w-1/2 sm:w-auto px-8 py-3 bg-charcoal text-ivory text-xs uppercase tracking-luxury hover:bg-bronze transition-colors shadow-sm"
                >
                  Check Availability
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
