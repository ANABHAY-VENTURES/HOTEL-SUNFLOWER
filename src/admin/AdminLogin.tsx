import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Eye, EyeOff, Lock, Mail, ShieldAlert, Sparkles, ArrowRight } from 'lucide-react';

interface AdminLoginProps {
  onLoginSuccess: () => void;
  onBackToSite: () => void;
}

export const AdminLogin: React.FC<AdminLoginProps> = ({ onLoginSuccess, onBackToSite }) => {
  const [email, setEmail] = useState('admin@sunflowerhotel.luxury');
  const [password, setPassword] = useState('sunflower2026');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showForgotPassword, setShowForgotPassword] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim().toLowerCase() === 'admin@sunflowerhotel.luxury' && password === 'sunflower2026') {
      localStorage.setItem('sunflower_admin_auth', 'true');
      if (rememberMe) {
        localStorage.setItem('sunflower_admin_email', email);
      }
      setError(null);
      onLoginSuccess();
    } else {
      setError('Invalid administrator credentials. Please use the demo credentials below.');
    }
  };

  return (
    <div className="min-h-screen bg-charcoal text-ivory flex flex-col justify-between p-6 sm:p-12 relative overflow-hidden font-sans">
      {/* Background ambient texture */}
      <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#A58B68_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />

      {/* Top Bar with brand & back button */}
      <div className="relative z-10 flex items-center justify-between max-w-6xl mx-auto w-full">
        <div className="flex flex-col">
          <span className="font-serif tracking-[0.3em] text-2xl font-light uppercase text-ivory">
            SUNFLOWER
          </span>
          <span className="text-[9px] uppercase tracking-[0.25em] text-sand-light -mt-0.5">
            Hotel Management Atelier
          </span>
        </div>

        <button
          onClick={onBackToSite}
          className="text-xs uppercase tracking-luxury text-sand hover:text-ivory transition-colors flex items-center gap-1.5"
        >
          <span>Return to Public Website</span>
          <ArrowRight size={13} />
        </button>
      </div>

      {/* Center Login Card */}
      <div className="relative z-10 max-w-md w-full mx-auto my-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="bg-charcoal-deep border border-sand/30 p-8 sm:p-10 shadow-2xl relative"
        >
          <div className="text-center mb-8">
            <div className="w-12 h-12 mx-auto mb-4 border border-sand/40 rounded-full flex items-center justify-center text-sand">
              <Sparkles size={20} />
            </div>
            <h2 className="font-serif text-3xl font-light text-ivory tracking-wide">
              Administration Portal
            </h2>
            <p className="text-xs text-ivory/60 mt-1 font-light tracking-wide">
              Sign in to manage reservations, suites, guests, and hotel content.
            </p>
          </div>

          {error && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-6 p-3.5 bg-red-950/60 border border-red-800/80 text-red-200 text-xs flex items-start gap-2.5"
            >
              <ShieldAlert size={15} className="shrink-0 mt-0.5" />
              <span>{error}</span>
            </motion.div>
          )}

          {showForgotPassword ? (
            <div className="space-y-4">
              <h3 className="font-serif text-xl text-ivory">Demo Password Recovery</h3>
              <p className="text-xs text-ivory/70 font-light leading-relaxed">
                For prototype demonstration, the master administrative credentials are hardcoded as:
              </p>
              <div className="bg-charcoal p-4 border border-sand/20 text-xs space-y-1 font-mono text-sand">
                <div>Email: admin@sunflowerhotel.luxury</div>
                <div>Password: sunflower2026</div>
              </div>
              <button
                onClick={() => setShowForgotPassword(false)}
                className="w-full py-2.5 bg-sand text-charcoal font-medium text-xs uppercase tracking-luxury hover:bg-ivory transition-colors mt-2"
              >
                Back to Sign In
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-[11px] uppercase tracking-wider text-sand mb-2 font-medium">
                  Administrator Email
                </label>
                <div className="relative">
                  <Mail size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-sand/60" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="w-full bg-charcoal border border-sand/30 pl-10 pr-4 py-3 text-xs text-ivory placeholder:text-ivory/40 focus:outline-none focus:border-sand"
                    placeholder="admin@sunflowerhotel.luxury"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] uppercase tracking-wider text-sand mb-2 font-medium">
                  Secret Key / Password
                </label>
                <div className="relative">
                  <Lock size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-sand/60" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    className="w-full bg-charcoal border border-sand/30 pl-10 pr-10 py-3 text-xs text-ivory placeholder:text-ivory/40 focus:outline-none focus:border-sand"
                    placeholder="••••••••••••"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label="Toggle password visibility"
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-ivory/50 hover:text-sand transition-colors"
                  >
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between text-xs pt-1">
                <label className="flex items-center gap-2 cursor-pointer text-ivory/70 select-none">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="accent-sand"
                  />
                  <span>Remember Session</span>
                </label>
                <button
                  type="button"
                  onClick={() => setShowForgotPassword(true)}
                  className="text-sand hover:underline text-xs"
                >
                  Forgot Key?
                </button>
              </div>

              <button
                type="submit"
                className="w-full py-3.5 bg-sand text-charcoal hover:bg-ivory text-xs uppercase tracking-luxury font-medium transition-all duration-300 shadow-xl"
              >
                Enter Management Console
              </button>
            </form>
          )}

          {/* Clearly marked Demo Notice */}
          <div className="mt-8 pt-6 border-t border-sand/20">
            <div className="p-3 bg-white/5 border border-sand/20 text-[11px] text-ivory/60 leading-relaxed font-light">
              <span className="text-sand font-medium block mb-1">PROTOTYPE DEMONSTRATION CREDENTIALS:</span>
              <span>Email: <code className="text-sand">admin@sunflowerhotel.luxury</code></span><br />
              <span>Password: <code className="text-sand">sunflower2026</code></span>
              <p className="mt-2 text-[10px] text-ivory/40 italic">
                Simulated frontend authorization layer for UI demonstration purposes.
              </p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Footer disclaimer */}
      <div className="relative z-10 text-center text-xs text-ivory/40 font-light">
        © {new Date().getFullYear()} SUNFLOWER Hotel Management Atelier. All administrative operations recorded.
      </div>
    </div>
  );
};
