import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Clock, Check, X, Calendar, User, Phone, Info } from 'lucide-react';
import { SPA_TREATMENTS, SpaTreatment } from '../data/experienceData';

export const SpaWellness: React.FC = () => {
  const [selectedTreatment, setSelectedTreatment] = useState<SpaTreatment | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [date, setDate] = useState('2026-12-12');
  const [time, setTime] = useState('14:00');
  const [guestName, setGuestName] = useState('');
  const [phone, setPhone] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleBookClick = (treatment: SpaTreatment) => {
    setSelectedTreatment(treatment);
    setIsModalOpen(true);
    setSubmitted(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="wellness" className="py-24 sm:py-36 bg-ivory text-charcoal relative overflow-hidden">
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
              <span className="text-xs uppercase tracking-luxury text-bronze font-medium">06 / Somatic Sanctuary</span>
            </div>
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-charcoal font-light leading-tight">
              Find Your Inner Balance.
            </h2>
          </motion.div>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="text-charcoal/70 font-light max-w-md text-sm sm:text-base leading-relaxed"
          >
            Step into a subterranean sanctuary where thermal heat, botanical clays, acoustic frequencies, and sacred touch decelerate mind and body into effortless stillness.
          </motion.p>
        </div>

        {/* Feature Overview Banner */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mb-16 bg-white border border-sand/40 overflow-hidden shadow-xs">
          <div className="lg:col-span-7 h-72 sm:h-96 overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=1400&q=85"
              alt="SUNFLOWER Somatic Wellness Sanctuary"
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-1000"
            />
          </div>
          <div className="lg:col-span-5 p-8 sm:p-10 space-y-4">
            <span className="text-xs uppercase tracking-luxury text-bronze font-medium block">
              Hydrotherapy & Rituals
            </span>
            <h3 className="font-serif text-3xl text-charcoal font-normal">
              Ancient Elemental Healing
            </h3>
            <p className="text-sm text-charcoal/70 font-light leading-relaxed">
              Designed with rough-hewn limestone, warm cedar wood, and pure mountain spring water. Our thermal suite includes eucalyptus steam chambers, cold immersion baths, and Himalayan salt grottos.
            </p>
            <div className="pt-2 flex items-center gap-4 text-xs text-charcoal/60">
              <span className="flex items-center gap-1.5"><Clock size={13} className="text-bronze" /> Daily 08:00 — 20:00</span>
              <span>•</span>
              <span>Subterranean Level -1</span>
            </div>
          </div>
        </div>

        {/* Spa Treatments Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {SPA_TREATMENTS.map((treatment, idx) => (
            <motion.div
              key={treatment.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="bg-white border border-sand/40 p-6 sm:p-8 flex flex-col justify-between group hover:border-bronze/50 transition-all duration-300 shadow-xs"
            >
              <div>
                <div className="flex items-center justify-between text-xs text-charcoal/50 mb-3">
                  <span className="uppercase tracking-wider text-bronze font-medium">{treatment.category}</span>
                  <span className="flex items-center gap-1 font-light"><Clock size={12} className="text-bronze" /> {treatment.duration}</span>
                </div>

                <h4 className="font-serif text-2xl text-charcoal font-normal group-hover:text-bronze transition-colors">
                  {treatment.title}
                </h4>
                <p className="text-charcoal/70 text-xs sm:text-sm font-light leading-relaxed mt-2.5 mb-6">
                  {treatment.description}
                </p>
              </div>

              <div className="pt-4 border-t border-sand/30 flex items-center justify-between">
                <div>
                  <span className="text-[10px] uppercase text-charcoal/50 block">Sample Tariff</span>
                  <span className="font-serif text-2xl text-charcoal font-normal">€{treatment.price}</span>
                </div>
                <button
                  onClick={() => handleBookClick(treatment)}
                  className="px-6 py-2.5 bg-charcoal text-ivory text-xs uppercase tracking-luxury hover:bg-bronze transition-colors duration-300 font-medium"
                >
                  Book a Treatment
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Appointment Booking Modal */}
      <AnimatePresence>
        {isModalOpen && selectedTreatment && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsModalOpen(false)}
              className="fixed inset-0 bg-charcoal/80 backdrop-blur-md"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 20 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-full max-w-xl bg-ivory text-charcoal border border-sand/40 shadow-2xl p-6 sm:p-10 z-10 max-h-[92vh] overflow-y-auto"
            >
              <button
                onClick={() => setIsModalOpen(false)}
                aria-label="Close modal"
                className="absolute top-6 right-6 p-2 text-charcoal/60 hover:text-charcoal transition-colors focus:outline-none"
              >
                <X size={20} />
              </button>

              {submitted ? (
                <div className="py-8 text-center space-y-4">
                  <div className="w-14 h-14 mx-auto rounded-full bg-sand/30 flex items-center justify-center text-bronze">
                    <Check size={28} />
                  </div>
                  <span className="text-xs uppercase tracking-luxury text-bronze block font-medium">Appointment Requested</span>
                  <h3 className="font-serif text-3xl text-charcoal">Your Sanctuary Awaits.</h3>
                  <p className="text-xs sm:text-sm text-charcoal/70 max-w-md mx-auto font-light leading-relaxed">
                    Thank you, <span className="font-medium text-charcoal">{guestName || 'Guest'}</span>. Your wellness appointment for <span className="font-medium text-charcoal">{selectedTreatment.title}</span> on {date} at {time} has been simulated.
                  </p>

                  <div className="p-4 bg-sand/20 border border-sand/40 text-left my-4">
                    <div className="flex items-start gap-2">
                      <Info size={14} className="text-bronze shrink-0 mt-0.5" />
                      <p className="text-[11px] text-charcoal/70 leading-relaxed font-light">
                        <strong>Demo Appointment Notice:</strong> This reservation form simulates frontend booking functionality. No real appointment has been recorded.
                      </p>
                    </div>
                  </div>

                  <button
                    onClick={() => setIsModalOpen(false)}
                    className="px-8 py-3 bg-charcoal text-ivory text-xs uppercase tracking-luxury hover:bg-bronze transition-colors"
                  >
                    Close Window
                  </button>
                </div>
              ) : (
                <div>
                  <div className="mb-6">
                    <div className="flex items-center gap-1.5 text-bronze mb-1">
                      <Sparkles size={14} />
                      <span className="text-xs uppercase tracking-luxury font-medium">Wellness Reservation</span>
                    </div>
                    <h3 className="font-serif text-2xl sm:text-3xl text-charcoal">Schedule Your Ritual</h3>
                    <p className="text-xs text-charcoal/60 mt-1">
                      {selectedTreatment.title} • {selectedTreatment.duration} • Sample €{selectedTreatment.price}
                    </p>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs uppercase tracking-wider text-charcoal/70 mb-1.5 font-medium flex items-center gap-1.5">
                          <Calendar size={12} className="text-bronze" /> Preferred Date
                        </label>
                        <input
                          type="date"
                          value={date}
                          onChange={(e) => setDate(e.target.value)}
                          required
                          className="w-full bg-white border border-sand/60 px-4 py-2.5 text-xs text-charcoal focus:outline-none focus:border-bronze"
                        />
                      </div>

                      <div>
                        <label className="block text-xs uppercase tracking-wider text-charcoal/70 mb-1.5 font-medium flex items-center gap-1.5">
                          <Clock size={12} className="text-bronze" /> Preferred Time
                        </label>
                        <select
                          value={time}
                          onChange={(e) => setTime(e.target.value)}
                          className="w-full bg-white border border-sand/60 px-4 py-2.5 text-xs text-charcoal focus:outline-none focus:border-bronze"
                        >
                          <option value="09:00">09:00 Morning Awakening</option>
                          <option value="11:30">11:30 Midday Renewal</option>
                          <option value="14:00">14:00 Afternoon Restoration</option>
                          <option value="16:30">16:30 Sunset Serenity</option>
                          <option value="18:30">18:30 Twilight Wind-Down</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs uppercase tracking-wider text-charcoal/70 mb-1.5 font-medium flex items-center gap-1.5">
                        <User size={12} className="text-bronze" /> Guest Full Name
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. Clara Benois"
                        value={guestName}
                        onChange={(e) => setGuestName(e.target.value)}
                        required
                        className="w-full bg-white border border-sand/60 px-4 py-2.5 text-xs text-charcoal focus:outline-none focus:border-bronze"
                      />
                    </div>

                    <div>
                      <label className="block text-xs uppercase tracking-wider text-charcoal/70 mb-1.5 font-medium flex items-center gap-1.5">
                        <Phone size={12} className="text-bronze" /> Contact Phone
                      </label>
                      <input
                        type="tel"
                        placeholder="+39 0184 ..."
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        required
                        className="w-full bg-white border border-sand/60 px-4 py-2.5 text-xs text-charcoal focus:outline-none focus:border-bronze"
                      />
                    </div>

                    <div className="pt-4 border-t border-sand/40 flex justify-between items-center">
                      <span className="text-[11px] text-charcoal/50">Includes thermal suite access</span>
                      <button
                        type="submit"
                        className="px-6 py-3 bg-charcoal text-ivory text-xs uppercase tracking-luxury hover:bg-bronze transition-colors font-medium"
                      >
                        Confirm Request
                      </button>
                    </div>
                  </form>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
