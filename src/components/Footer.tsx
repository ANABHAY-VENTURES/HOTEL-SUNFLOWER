import React, { useState } from 'react';
import { Mail, Phone, MapPin, ArrowRight, Check } from 'lucide-react';

export const Footer: React.FC = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
    }
  };

  return (
    <footer id="contact" className="bg-charcoal text-ivory/80 pt-24 pb-12 border-t border-sand/20">
      <div className="max-w-7xl mx-auto px-6 sm:px-10">
        {/* Top brand & newsletter row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-16 border-b border-sand/15">
          {/* Brand Presentation */}
          <div className="lg:col-span-5 space-y-6">
            <a href="#home" className="inline-block">
              <span className="font-serif tracking-[0.3em] text-3xl font-light uppercase text-ivory block">
                SUNFLOWER
              </span>
              <span className="text-[10px] uppercase tracking-[0.25em] text-sand-light block mt-1">
                Boutique Hotel & Sanctuary
              </span>
            </a>
            <p className="font-serif italic text-sand text-lg max-w-sm leading-relaxed">
              "A Place to Pause. A Space to Belong."
            </p>
            <p className="text-ivory/60 text-sm font-light leading-relaxed max-w-md">
              A restorative coastal sanctuary crafted for discerning travelers seeking stillness, tactile architecture, and thoughtful hospitality.
            </p>
          </div>

          {/* Newsletter Subscription */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <div className="max-w-md ml-auto w-full">
              <span className="text-xs uppercase tracking-luxury text-sand block mb-2 font-medium">
                The Sunflower Chronicle
              </span>
              <p className="text-xs text-ivory/60 font-light mb-4">
                Receive our seasonal monographs, private culinary invitations, and early release suite reservations.
              </p>

              {subscribed ? (
                <div className="flex items-center gap-2 p-3.5 bg-sand/20 border border-sand/40 text-sand text-xs">
                  <Check size={16} />
                  <span>Thank you. You have been added to our private dispatch.</span>
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-2">
                  <input
                    type="email"
                    placeholder="Enter your email address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="flex-1 bg-white/5 border border-sand/30 px-4 py-3 text-xs text-ivory placeholder:text-ivory/40 focus:outline-none focus:border-sand"
                  />
                  <button
                    type="submit"
                    className="px-6 py-3 bg-sand text-charcoal hover:bg-ivory text-xs uppercase tracking-luxury font-medium transition-colors whitespace-nowrap flex items-center justify-center gap-1.5"
                  >
                    <span>Subscribe</span>
                    <ArrowRight size={13} />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Middle navigation & contact links */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 py-14 border-b border-sand/15 text-xs font-light">
          <div>
            <h4 className="font-serif text-lg text-ivory mb-4 font-normal tracking-wide">Sanctuary</h4>
            <ul className="space-y-2.5">
              <li><a href="#about" className="hover:text-sand transition-colors">Philosophy & Heritage</a></li>
              <li><a href="#rooms" className="hover:text-sand transition-colors">Suites & Villas</a></li>
              <li><a href="#experiences" className="hover:text-sand transition-colors">Travertine Pool & Spa</a></li>
              <li><a href="#dining" className="hover:text-sand transition-colors">Aura Restaurant & Cellar</a></li>
              <li><a href="#gallery" className="hover:text-sand transition-colors">Visual Monograph</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-lg text-ivory mb-4 font-normal tracking-wide">Experiences</h4>
            <ul className="space-y-2.5">
              <li><a href="#experiences" className="hover:text-sand transition-colors">Thermal Wellness Rituals</a></li>
              <li><a href="#experiences" className="hover:text-sand transition-colors">Private Yacht Charters</a></li>
              <li><a href="#experiences" className="hover:text-sand transition-colors">Artisanal Olive Harvest</a></li>
              <li><a href="#dining" className="hover:text-sand transition-colors">Sommelier Tasting Salon</a></li>
              <li><a href="#location" className="hover:text-sand transition-colors">Coastal Ridge Trails</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-lg text-ivory mb-4 font-normal tracking-wide">Concierge & Inquiries</h4>
            <ul className="space-y-2.5">
              <li className="flex items-center gap-2">
                <Phone size={13} className="text-sand" />
                <span>+39 0184 928 001</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail size={13} className="text-sand" />
                <span>stay@sunflowerhotel.luxury</span>
              </li>
              <li className="flex items-start gap-2 pt-1">
                <MapPin size={13} className="text-sand shrink-0 mt-0.5" />
                <span>Via Costiera 144, Cala Serena, Riviera di Ponente</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-lg text-ivory mb-4 font-normal tracking-wide">Social & Press</h4>
            <ul className="space-y-2.5">
              <li>
                <a href="#instagram" className="hover:text-sand transition-colors flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-sand" /> @sunflower.hotel
                </a>
              </li>
              <li>
                <a href="#journal" className="hover:text-sand transition-colors flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-sand" /> Sunflower Luxury Sanctuary
                </a>
              </li>
              <li className="pt-2 text-ivory/50">
                Member of The Leading Independent Sanctuaries of Europe
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom copyright row */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-[11px] text-ivory/50 font-light gap-4">
          <p>© {new Date().getFullYear()} SUNFLOWER Hotel & Hospitality Atelier. All rights reserved.</p>
          <div className="flex space-x-6">
            <a href="#privacy" className="hover:text-sand transition-colors">Privacy Policy</a>
            <span>•</span>
            <a href="#terms" className="hover:text-sand transition-colors">Guest Terms</a>
            <span>•</span>
            <a href="#accessibility" className="hover:text-sand transition-colors">Accessibility Standards</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
