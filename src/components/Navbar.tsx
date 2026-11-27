import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowUpRight } from 'lucide-react';

interface NavbarProps {
  onOpenBooking: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenBooking }) => {
  const [scrolled, setScrolled] = useState<boolean>(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Rooms & Suites', href: '#rooms' },
    { name: 'Dining', href: '#dining' },
    { name: 'Wellness', href: '#wellness' },
    { name: 'Pool', href: '#pool' },
    { name: 'Experiences', href: '#experiences' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Location', href: '#location' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ease-luxury ${
        scrolled
          ? 'bg-ivory/95 backdrop-blur-md shadow-sm py-4 border-b border-sand/40 text-charcoal'
          : 'bg-transparent py-7 text-ivory'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-10 flex items-center justify-between">
        {/* Brand Wordmark */}
        <a
          href="#home"
          className="group flex flex-col items-start focus:outline-none"
        >
          <span
            className={`font-serif tracking-[0.3em] text-xl sm:text-2xl font-light uppercase transition-all duration-300 ${
              scrolled ? 'text-charcoal group-hover:text-bronze' : 'text-ivory group-hover:text-sand'
            }`}
          >
            SUNFLOWER
          </span>
          <span
            className={`text-[9px] uppercase tracking-[0.25em] -mt-0.5 transition-colors duration-300 ${
              scrolled ? 'text-charcoal/50' : 'text-ivory/60'
            }`}
          >
            Boutique Hotel & Sanctuary
          </span>
        </a>

        {/* Desktop Navigation Links with animated hover lines */}
        <nav className="hidden lg:flex items-center space-x-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className={`text-xs uppercase tracking-luxury font-medium transition-all duration-300 relative py-1 group ${
                scrolled
                  ? 'text-charcoal/80 hover:text-charcoal'
                  : 'text-ivory/90 hover:text-white'
              }`}
            >
              {link.name}
              <motion.span
                className={`absolute bottom-0 left-0 w-0 h-[1px] transition-all duration-300 ease-out group-hover:w-full ${
                  scrolled ? 'bg-bronze' : 'bg-ivory'
                }`}
              />
            </a>
          ))}
        </nav>

        {/* Right CTA & Mobile Toggle */}
        <div className="flex items-center space-x-4">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={onOpenBooking}
            className={`hidden sm:inline-flex items-center justify-center px-6 py-2.5 text-xs uppercase tracking-luxury transition-all duration-300 border ${
              scrolled
                ? 'border-charcoal bg-charcoal text-ivory hover:bg-bronze hover:border-bronze shadow-xs'
                : 'border-ivory/80 bg-white/10 text-white backdrop-blur-sm hover:bg-white hover:text-charcoal'
            }`}
          >
            Book Your Stay
          </motion.button>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle navigation menu"
            className={`lg:hidden p-2 transition-colors focus:outline-none ${
              scrolled ? 'text-charcoal hover:text-bronze' : 'text-ivory hover:text-sand'
            }`}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Animated Mobile Navigation with staggered items */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden bg-ivory border-b border-sand/60 px-6 py-8 text-charcoal shadow-2xl overflow-hidden"
          >
            <motion.div
              initial="closed"
              animate="open"
              exit="closed"
              variants={{
                open: { transition: { staggerChildren: 0.06, delayChildren: 0.1 } },
                closed: { transition: { staggerChildren: 0.04, staggerDirection: -1 } },
              }}
              className="flex flex-col space-y-5"
            >
              {navLinks.map((link) => (
                <motion.a
                  key={link.name}
                  variants={{
                    open: { opacity: 1, x: 0 },
                    closed: { opacity: 0, x: -16 },
                  }}
                  transition={{ duration: 0.35, ease: 'easeOut' }}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="font-serif text-2xl tracking-wide text-charcoal hover:text-bronze transition-colors flex items-center justify-between group"
                >
                  <span>{link.name}</span>
                  <ArrowUpRight size={16} className="opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-bronze" />
                </motion.a>
              ))}

              <motion.div
                variants={{
                  open: { opacity: 1, y: 0 },
                  closed: { opacity: 0, y: 10 },
                }}
                className="pt-6 border-t border-sand/40"
              >
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenBooking();
                  }}
                  className="w-full py-3.5 bg-charcoal text-ivory text-xs uppercase tracking-luxury hover:bg-bronze transition-colors text-center font-medium shadow-md"
                >
                  Book Your Stay
                </button>
                <div className="mt-4 text-center">
                  <span className="text-[11px] text-charcoal/60 uppercase tracking-widest font-light">
                    "A Place to Pause. A Space to Belong."
                  </span>
                </div>
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};
