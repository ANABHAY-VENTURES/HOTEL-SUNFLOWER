import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ZoomIn, ChevronLeft, ChevronRight, MapPin } from 'lucide-react';
import { GalleryItem } from '../data/hotelData';
import { StorageService } from '../services/storageService';

type GalleryCategory = 'All' | 'Architecture' | 'Rooms & Suites' | 'Dining' | 'Pool & Wellness' | 'Experiences' | 'Nature';

export const Gallery: React.FC = () => {
  const [galleryItems, setGalleryItems] = useState<GalleryItem[]>(() => StorageService.getGallery());
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>('All');

  useEffect(() => {
    const unsub = StorageService.subscribe(() => {
      setGalleryItems(StorageService.getGallery());
    });
    return unsub;
  }, []);

  const categories: GalleryCategory[] = [
    'All',
    'Architecture',
    'Rooms & Suites',
    'Dining',
    'Pool & Wellness',
    'Experiences',
    'Nature'
  ];

  const filteredItems = activeCategory === 'All'
    ? galleryItems
    : galleryItems.filter(item => item.category === activeCategory);

  // Keyboard navigation for lightbox
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (selectedIndex === null) return;
      if (e.key === 'Escape') {
        setSelectedIndex(null);
      } else if (e.key === 'ArrowRight') {
        setSelectedIndex((prev) => (prev === null ? null : (prev + 1) % filteredItems.length));
      } else if (e.key === 'ArrowLeft') {
        setSelectedIndex((prev) => (prev === null ? null : (prev - 1 + filteredItems.length) % filteredItems.length));
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedIndex, filteredItems.length]);

  const currentItem = selectedIndex !== null ? filteredItems[selectedIndex] : null;

  return (
    <section id="gallery" className="py-24 sm:py-36 bg-ivory text-charcoal relative">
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
              <span className="text-xs uppercase tracking-luxury text-bronze font-medium">04 / Visual Monograph</span>
            </div>
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-charcoal font-light leading-tight">
              Moments Worth Remembering.
            </h2>
          </motion.div>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="text-charcoal/70 font-light max-w-md text-sm sm:text-base leading-relaxed"
          >
            "Discover the beauty of every detail, every space, and every experience." An asymmetric visual monograph capturing light, stone, and the tranquil Mediterranean rhythm.
          </motion.p>
        </div>

        {/* Filter Pills with smooth client-side filtering */}
        <div className="flex flex-wrap items-center gap-2 sm:gap-3 mb-14 border-b border-sand/40 pb-5">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => {
                setActiveCategory(cat);
                setSelectedIndex(null);
              }}
              className={`px-4 sm:px-5 py-2.5 text-xs uppercase tracking-luxury transition-all duration-300 relative border ${
                activeCategory === cat
                  ? 'border-charcoal bg-charcoal text-ivory font-medium shadow-xs'
                  : 'border-sand/60 bg-transparent text-charcoal/70 hover:border-charcoal hover:text-charcoal'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Responsive Asymmetric Masonry Image Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, idx) => {
              // Asymmetric editorial sizing
              const aspectClass = item.aspect === 'wide'
                ? 'md:col-span-2 aspect-[16/9]'
                : item.aspect === 'tall'
                ? 'aspect-[3/4]'
                : item.aspect === 'portrait'
                ? 'aspect-[4/5]'
                : 'aspect-[4/3]';

              return (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.5, delay: idx * 0.04, ease: [0.22, 1, 0.36, 1] }}
                  onClick={() => setSelectedIndex(idx)}
                  className={`group relative overflow-hidden bg-sand/30 cursor-pointer shadow-xs hover:shadow-2xl transition-all duration-700 ${aspectClass}`}
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 ease-luxury group-hover:scale-108 group-hover:brightness-105"
                  />

                  {/* Gradient shade always active at bottom */}
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-charcoal/20 to-transparent opacity-60 group-hover:opacity-90 transition-opacity duration-300" />

                  {/* Persistent & Hover Editorial Caption Overlay */}
                  <div className="absolute inset-0 p-6 sm:p-8 flex flex-col justify-between text-ivory">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] uppercase tracking-luxury px-2.5 py-1 bg-charcoal/70 text-sand backdrop-blur-xs border border-white/10">
                        {item.category}
                      </span>
                      <div className="p-2 bg-ivory/20 rounded-full backdrop-blur-xs text-ivory opacity-0 group-hover:opacity-100 group-hover:scale-110 transition-all duration-300">
                        <ZoomIn size={15} />
                      </div>
                    </div>

                    <div className="transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                      <div className="flex items-center gap-1.5 text-[11px] text-sand mb-1 font-light">
                        <MapPin size={11} className="text-sand shrink-0" />
                        <span>{item.location}</span>
                      </div>
                      <h3 className="font-serif text-xl sm:text-2xl text-ivory font-normal leading-snug">
                        {item.title}
                      </h3>
                      <p className="text-xs text-ivory/80 font-light mt-1.5 line-clamp-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        {item.caption}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Fullscreen Lightbox Modal with Next / Prev and Keyboard support */}
      <AnimatePresence>
        {currentItem && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-10 bg-charcoal/92 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedIndex(null)}
              className="absolute inset-0"
            />

            {/* Close Button */}
            <button
              onClick={() => setSelectedIndex(null)}
              aria-label="Close image preview"
              className="absolute top-6 right-6 z-30 p-3 text-ivory/80 hover:text-ivory bg-white/10 hover:bg-white/20 rounded-full transition-colors focus:outline-none"
            >
              <X size={24} />
            </button>

            {/* Prev Button */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                setSelectedIndex((prev) => (prev === null ? null : (prev - 1 + filteredItems.length) % filteredItems.length));
              }}
              aria-label="Previous image"
              className="absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 z-30 p-3.5 bg-white/10 hover:bg-white/20 text-ivory rounded-full transition-all backdrop-blur-sm"
            >
              <ChevronLeft size={22} />
            </button>

            {/* Next Button */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                setSelectedIndex((prev) => (prev === null ? null : (prev + 1) % filteredItems.length));
              }}
              aria-label="Next image"
              className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 z-30 p-3.5 bg-white/10 hover:bg-white/20 text-ivory rounded-full transition-all backdrop-blur-sm"
            >
              <ChevronRight size={22} />
            </button>

            {/* Image Preview with motion crossfade */}
            <motion.div
              key={currentItem.id}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="relative max-w-5xl max-h-[85vh] z-20 overflow-hidden shadow-2xl flex flex-col items-center"
            >
              <img
                src={currentItem.image}
                alt={currentItem.title}
                className="max-h-[72vh] w-auto object-contain border border-sand/20"
              />
              <div className="mt-4 text-center text-ivory max-w-xl">
                <div className="flex items-center justify-center gap-2 text-xs uppercase tracking-luxury text-sand">
                  <span>{currentItem.category}</span>
                  <span>•</span>
                  <span>{currentItem.location}</span>
                </div>
                <h4 className="font-serif text-2xl sm:text-3xl mt-1">{currentItem.title}</h4>
                <p className="text-xs sm:text-sm text-ivory/75 font-light mt-1.5 leading-relaxed">
                  {currentItem.caption}
                </p>
                <div className="text-[11px] text-ivory/50 mt-2 uppercase tracking-wider font-light">
                  {selectedIndex !== null ? selectedIndex + 1 : 1} of {filteredItems.length}
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
