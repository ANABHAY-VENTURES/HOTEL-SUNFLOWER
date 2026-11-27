import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Clock, ArrowRight, X, MapPin, Check, Info } from 'lucide-react';
import { CURATED_EXPERIENCES, CuratedExperience } from '../data/experienceData';

export const Experiences: React.FC = () => {
  const [selectedExp, setSelectedExp] = useState<CuratedExperience | null>(null);
  const [inquirySent, setInquirySent] = useState(false);
  const [guestName, setGuestName] = useState('');
  const [guestEmail, setGuestEmail] = useState('');
  const [partySize, setPartySize] = useState('2 Guests');

  const handleInquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setInquirySent(true);
  };

  const handleClose = () => {
    setSelectedExp(null);
    setInquirySent(false);
  };

  return (
    <section id="experiences" className="py-24 sm:py-36 bg-charcoal text-ivory relative overflow-hidden">
      {/* Background ambient pattern */}
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#A58B68_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-10 relative z-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="w-8 h-[1px] bg-sand" />
              <span className="text-xs uppercase tracking-luxury text-sand font-medium">08 / Curated Pursuits</span>
            </div>
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-ivory font-light leading-tight">
              Moments of Immersion.
            </h2>
          </motion.div>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="text-ivory/60 font-light max-w-md text-sm sm:text-base leading-relaxed"
          >
            From romantic sea terrace dinners and family pasta ateliers to dawn pranayama and wooden yacht voyages, each bespoke journey is conceived to awaken your senses.
          </motion.p>
        </div>

        {/* 6 Curated Experiences Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {CURATED_EXPERIENCES.map((exp, idx) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.08 }}
              className="bg-charcoal-deep border border-sand/20 overflow-hidden flex flex-col justify-between group hover:border-sand/50 transition-all duration-500 shadow-xl"
            >
              <div>
                <div className="relative aspect-[16/10] overflow-hidden bg-charcoal">
                  <img
                    src={exp.image}
                    alt={exp.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700 ease-luxury"
                  />
                  <div className="absolute inset-0 bg-charcoal/20 group-hover:bg-transparent transition-colors" />
                  <div className="absolute top-4 left-4 bg-charcoal/80 text-sand text-[10px] uppercase tracking-luxury px-3 py-1 backdrop-blur-xs">
                    {exp.category}
                  </div>
                  <div className="absolute bottom-4 right-4 bg-sand text-charcoal font-serif text-sm px-2.5 py-0.5">
                    From €{exp.price}
                  </div>
                </div>

                <div className="p-6 sm:p-7 space-y-3">
                  <div className="flex items-center gap-2 text-xs text-ivory/50">
                    <Clock size={12} className="text-sand" />
                    <span>{exp.duration}</span>
                  </div>
                  <h3 className="font-serif text-2xl text-ivory group-hover:text-sand transition-colors font-normal">
                    {exp.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-ivory/70 font-light leading-relaxed">
                    {exp.shortDescription}
                  </p>
                </div>
              </div>

              <div className="p-6 sm:p-7 pt-0">
                <button
                  onClick={() => setSelectedExp(exp)}
                  className="w-full py-3 border border-sand/30 text-ivory text-xs uppercase tracking-luxury hover:bg-sand hover:text-charcoal transition-all duration-300 font-medium flex items-center justify-center gap-2 group/btn"
                >
                  <span>Learn More</span>
                  <ArrowRight size={13} className="group-hover/btn:translate-x-1 transition-transform" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Experience Details & Inquiry Modal */}
      <AnimatePresence>
        {selectedExp && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={handleClose}
              className="fixed inset-0 bg-black/85 backdrop-blur-md"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 20 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-full max-w-3xl bg-ivory text-charcoal border border-sand/40 shadow-2xl z-10 max-h-[92vh] overflow-y-auto"
            >
              <button
                onClick={handleClose}
                aria-label="Close modal"
                className="absolute top-4 right-4 z-30 p-2.5 bg-ivory/80 text-charcoal hover:bg-ivory rounded-full shadow"
              >
                <X size={20} />
              </button>

              <div className="relative h-64 sm:h-80 w-full overflow-hidden bg-charcoal">
                <img
                  src={selectedExp.image}
                  alt={selectedExp.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/70 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 text-ivory">
                  <span className="text-xs uppercase tracking-luxury text-sand block mb-1">
                    {selectedExp.category}
                  </span>
                  <h3 className="font-serif text-3xl sm:text-4xl">{selectedExp.title}</h3>
                </div>
              </div>

              <div className="p-6 sm:p-10 space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-sand/40 text-xs text-charcoal/70">
                  <div className="flex items-center gap-2">
                    <Clock size={14} className="text-bronze" />
                    <span>{selectedExp.duration}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin size={14} className="text-bronze" />
                    <span>{selectedExp.location}</span>
                  </div>
                  <div className="font-serif text-2xl text-charcoal font-normal">
                    Sample €{selectedExp.price}
                  </div>
                </div>

                <div>
                  <h4 className="font-serif text-xl text-charcoal mb-2">Narrative & Concept</h4>
                  <p className="text-sm text-charcoal/80 font-light leading-relaxed">
                    {selectedExp.fullDescription}
                  </p>
                </div>

                <div>
                  <h4 className="font-serif text-xl text-charcoal mb-3 flex items-center gap-2">
                    <Sparkles size={16} className="text-bronze" /> Curated Inclusions
                  </h4>
                  <div className="space-y-2">
                    {selectedExp.included.map((item, i) => (
                      <div key={i} className="text-xs text-charcoal/75 flex items-center gap-2.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-bronze shrink-0" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Inquiry Form */}
                <div className="pt-6 border-t border-sand/40">
                  {inquirySent ? (
                    <div className="p-6 bg-sand/20 border border-sand/40 text-center space-y-2">
                      <div className="w-10 h-10 mx-auto rounded-full bg-sand/40 flex items-center justify-center text-bronze">
                        <Check size={20} />
                      </div>
                      <h5 className="font-serif text-2xl text-charcoal">Concierge Inquiry Received</h5>
                      <p className="text-xs text-charcoal/70 max-w-sm mx-auto font-light">
                        Thank you, {guestName || 'Guest'}. Our concierge has simulated your reservation for {selectedExp.title}.
                      </p>
                    </div>
                  ) : (
                    <div>
                      <h4 className="font-serif text-xl text-charcoal mb-3">Inquire for Your Stay</h4>
                      <form onSubmit={handleInquirySubmit} className="space-y-3">
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                          <input
                            type="text"
                            placeholder="Your Name"
                            value={guestName}
                            onChange={(e) => setGuestName(e.target.value)}
                            required
                            className="bg-white border border-sand/60 px-3 py-2 text-xs text-charcoal focus:outline-none focus:border-bronze"
                          />
                          <input
                            type="email"
                            placeholder="Email Address"
                            value={guestEmail}
                            onChange={(e) => setGuestEmail(e.target.value)}
                            required
                            className="bg-white border border-sand/60 px-3 py-2 text-xs text-charcoal focus:outline-none focus:border-bronze"
                          />
                          <select
                            value={partySize}
                            onChange={(e) => setPartySize(e.target.value)}
                            className="bg-white border border-sand/60 px-3 py-2 text-xs text-charcoal focus:outline-none focus:border-bronze"
                          >
                            <option value="1 Guest">1 Guest</option>
                            <option value="2 Guests">2 Guests</option>
                            <option value="4 Guests">4 Guests</option>
                            <option value="Private Group">Private Group</option>
                          </select>
                        </div>

                        <div className="flex items-start gap-2 pt-1 text-[11px] text-charcoal/50">
                          <Info size={13} className="shrink-0 mt-0.5" />
                          <span>Demo inquiry interface. Custom schedules are harmonized upon hotel arrival.</span>
                        </div>

                        <div className="pt-2 flex justify-end">
                          <button
                            type="submit"
                            className="px-6 py-2.5 bg-charcoal text-ivory text-xs uppercase tracking-luxury hover:bg-bronze transition-colors"
                          >
                            Send Concierge Inquiry
                          </button>
                        </div>
                      </form>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
