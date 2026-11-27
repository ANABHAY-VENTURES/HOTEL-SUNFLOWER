import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Utensils, Wine, Clock, Sparkles, BookOpen, X, Info } from 'lucide-react';
import { MenuItem } from '../data/experienceData';
import { StorageService } from '../services/storageService';

interface DiningProps {
  onOpenBooking: () => void;
}

type MenuCategory = 'All' | 'Breakfast' | 'Starters' | 'Main Course' | 'Desserts' | 'Beverages';

export const Dining: React.FC<DiningProps> = ({ onOpenBooking }) => {
  const [menuItems, setMenuItems] = useState<MenuItem[]>(() => StorageService.getMenu());
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeMenuCat, setActiveMenuCat] = useState<MenuCategory>('All');

  useEffect(() => {
    const unsub = StorageService.subscribe(() => {
      setMenuItems(StorageService.getMenu());
    });
    return unsub;
  }, []);

  const menuCategories: MenuCategory[] = ['All', 'Breakfast', 'Starters', 'Main Course', 'Desserts', 'Beverages'];

  const filteredMenuItems = activeMenuCat === 'All'
    ? menuItems
    : menuItems.filter((item) => item.category === activeMenuCat);

  return (
    <section id="dining" className="py-24 sm:py-36 bg-ivory-50 text-charcoal relative">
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
              <span className="text-xs uppercase tracking-luxury text-bronze font-medium">05 / Gastronomy</span>
            </div>
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-charcoal font-light leading-tight">
              A Taste of Something Special.
            </h2>
          </motion.div>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="text-charcoal/70 font-light max-w-md text-sm sm:text-base leading-relaxed"
          >
            "Thoughtfully prepared cuisine, beautiful surroundings, and moments worth sharing." Celebrating regional organic growers, biodynamic wines, and the daily dawn catch.
          </motion.p>
        </div>

        {/* Hero split layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 space-y-6"
          >
            <span className="text-xs uppercase tracking-luxury text-charcoal/50 font-medium block">
              The Aura Restaurant & Cellar
            </span>
            <h3 className="font-serif text-3xl sm:text-4xl text-charcoal font-light leading-tight">
              Culinary Art Form <br />
              <span className="italic text-bronze-dark font-normal">Of Soil, Vine and Sea.</span>
            </h3>
            <p className="text-charcoal/80 font-light text-base sm:text-lg leading-relaxed">
              Dining at SUNFLOWER honors the rhythm of the seasons. Led by Chef Antoine Laurent, our kitchen embraces ingredients harvested from our heirloom garden and trusted smallholders.
            </p>
            <p className="text-charcoal/70 text-sm sm:text-base font-light leading-relaxed">
              In the evening, our head sommelier uncorks rare vintages and amphora-aged natural wines in our stone cellar, paired with an 8-course sensory tasting menu celebrating coastal terroir.
            </p>

            <div className="pt-4 flex flex-wrap items-center gap-4 sm:gap-6">
              <button
                onClick={() => setIsMenuOpen(true)}
                className="px-8 py-3.5 bg-charcoal text-ivory text-xs uppercase tracking-luxury hover:bg-bronze transition-colors duration-300 font-medium flex items-center gap-2 shadow-sm"
              >
                <BookOpen size={14} className="text-sand" />
                <span>Discover Our Menu</span>
              </button>

              <button
                onClick={onOpenBooking}
                className="px-8 py-3.5 border border-charcoal/30 text-charcoal text-xs uppercase tracking-luxury hover:bg-sand/30 transition-colors duration-300 font-medium"
              >
                Reserve a Table
              </button>
            </div>

            <div className="pt-2 flex items-center gap-3 text-xs text-charcoal/70">
              <Clock size={15} className="text-bronze" />
              <span>Dinner Service: 19:00 — 23:00 (Reservations Recommended)</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 relative"
          >
            <div className="aspect-[4/3] overflow-hidden shadow-2xl bg-sand/30">
              <img
                src="https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?auto=format&fit=crop&w=1400&q=85"
                alt="Aura Fine Dining Restaurant"
                className="w-full h-full object-cover transition-transform duration-1000 hover:scale-104"
              />
            </div>

            {/* Floating chef badge */}
            <div className="absolute -bottom-6 -left-6 bg-sand p-6 shadow-xl border border-ivory max-w-xs hidden sm:block">
              <div className="flex items-center gap-2 text-charcoal mb-1">
                <Utensils size={14} className="text-bronze-dark" />
                <span className="text-[10px] uppercase tracking-luxury font-semibold">Tasting Menu</span>
              </div>
              <p className="font-serif italic text-charcoal text-base">
                "Ingredients picked within twelve hours of your first course."
              </p>
            </div>
          </motion.div>
        </div>

        {/* 3 Service Highlights: Breakfast, Lunch, Dinner */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-8 border-t border-sand/40">
          <div className="bg-white p-8 border border-sand/40 space-y-4 shadow-xs">
            <div className="flex justify-between items-start">
              <div className="w-10 h-10 rounded-full bg-sand/30 flex items-center justify-center text-bronze">
                <Utensils size={18} />
              </div>
              <span className="text-[10px] uppercase tracking-wider text-charcoal/50 bg-sand/20 px-2.5 py-1">
                07:30 — 11:00
              </span>
            </div>
            <h4 className="font-serif text-2xl text-charcoal font-normal">Morning Harvest Breakfast</h4>
            <p className="text-xs text-bronze uppercase tracking-subtle">Al Fresco Sun Terrace</p>
            <p className="text-charcoal/70 text-sm font-light leading-relaxed">
              Warm ancient grain sourdough, stone-milled chia parfaits, poached farm eggs with white truffle, and fresh pomegranate juice.
            </p>
          </div>

          <div className="bg-white p-8 border border-sand/40 space-y-4 shadow-xs">
            <div className="flex justify-between items-start">
              <div className="w-10 h-10 rounded-full bg-sand/30 flex items-center justify-center text-bronze">
                <Wine size={18} />
              </div>
              <span className="text-[10px] uppercase tracking-wider text-charcoal/50 bg-sand/20 px-2.5 py-1">
                12:30 — 15:30
              </span>
            </div>
            <h4 className="font-serif text-2xl text-charcoal font-normal">Coastal Afternoon Luncheon</h4>
            <p className="text-xs text-bronze uppercase tracking-subtle">Poolside & Garden Pergola</p>
            <p className="text-charcoal/70 text-sm font-light leading-relaxed">
              Line-caught sea bream carpaccio, charred heirloom fig with burrata, and refreshing botanical sprits overlooking the blue horizon.
            </p>
          </div>

          <div className="bg-white p-8 border border-sand/40 space-y-4 shadow-xs">
            <div className="flex justify-between items-start">
              <div className="w-10 h-10 rounded-full bg-sand/30 flex items-center justify-center text-bronze">
                <Sparkles size={18} />
              </div>
              <span className="text-[10px] uppercase tracking-wider text-charcoal/50 bg-sand/20 px-2.5 py-1">
                19:00 — 23:00
              </span>
            </div>
            <h4 className="font-serif text-2xl text-charcoal font-normal">The Aura Tasting Dinner</h4>
            <p className="text-xs text-bronze uppercase tracking-subtle">Intimate Candlelight Dining</p>
            <p className="text-charcoal/70 text-sm font-light leading-relaxed">
              Wild turbot in fig leaves, dry-aged beef, and 8-course gastronomic storytelling paired with amphora-aged rare vintages.
            </p>
          </div>
        </div>
      </div>

      {/* Interactive Menu Modal */}
      <AnimatePresence>
        {isMenuOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMenuOpen(false)}
              className="fixed inset-0 bg-charcoal/85 backdrop-blur-md"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 20 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-full max-w-3xl bg-ivory text-charcoal border border-sand/40 shadow-2xl p-6 sm:p-10 z-10 max-h-[92vh] overflow-y-auto"
            >
              <button
                onClick={() => setIsMenuOpen(false)}
                aria-label="Close menu"
                className="absolute top-6 right-6 p-2 text-charcoal/60 hover:text-charcoal transition-colors focus:outline-none"
              >
                <X size={20} />
              </button>

              <div className="mb-8">
                <span className="text-xs uppercase tracking-luxury text-bronze block mb-1 font-medium">Aura Culinary Pavilion</span>
                <h3 className="font-serif text-3xl sm:text-4xl text-charcoal">Curated Seasonal Menu</h3>
                <p className="text-charcoal/70 text-xs sm:text-sm mt-1 font-light">
                  All selections celebrate organic coastal terroir. Sourced daily from regional artisans.
                </p>
              </div>

              {/* Menu Categories */}
              <div className="flex flex-wrap gap-2 mb-8 border-b border-sand/40 pb-4">
                {menuCategories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setActiveMenuCat(cat)}
                    className={`px-4 py-2 text-xs uppercase tracking-luxury transition-all border ${
                      activeMenuCat === cat
                        ? 'border-charcoal bg-charcoal text-ivory font-medium'
                        : 'border-sand/60 bg-transparent text-charcoal/70 hover:border-charcoal'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              {/* Menu Items List */}
              <div className="space-y-6">
                {filteredMenuItems.map((item: MenuItem) => (
                  <div key={item.id} className="pb-5 border-b border-sand/30 last:border-b-0 flex justify-between items-start gap-4">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <h5 className="font-serif text-xl text-charcoal font-normal">{item.name}</h5>
                        {item.dietary && (
                          <span className="text-[10px] uppercase tracking-wider text-bronze bg-sand/30 px-2 py-0.5 rounded-xs">
                            {item.dietary}
                          </span>
                        )}
                        {item.featured && (
                          <span className="text-[10px] uppercase tracking-wider text-ivory bg-bronze px-2 py-0.5 rounded-xs">
                            Signature
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-charcoal/70 font-light leading-relaxed max-w-lg">
                        {item.description}
                      </p>
                    </div>
                    <div className="font-serif text-xl text-charcoal shrink-0 font-normal">
                      €{item.price}
                    </div>
                  </div>
                ))}
              </div>

              {/* Demo Notice */}
              <div className="mt-8 p-4 bg-sand/20 border border-sand/40 flex items-start gap-3">
                <Info size={16} className="text-bronze shrink-0 mt-0.5" />
                <p className="text-[11px] text-charcoal/70 leading-relaxed font-light">
                  <strong>Demonstration Gastronomy Notice:</strong> Menu items and pricing reflect sample seasonal curation for the SUNFLOWER Hotel website.
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-sand/40 flex justify-between items-center">
                <span className="text-xs text-charcoal/60">Dietary accommodations curated upon request</span>
                <button
                  onClick={() => {
                    setIsMenuOpen(false);
                    onOpenBooking();
                  }}
                  className="px-6 py-2.5 bg-charcoal text-ivory text-xs uppercase tracking-luxury hover:bg-bronze transition-colors"
                >
                  Reserve Table
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
