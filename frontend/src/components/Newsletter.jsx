import React, { useState } from 'react';
import { Mail, CheckCircle2, ArrowRight } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

export const Newsletter = () => {
  const { theme } = useTheme();
  const isLight = theme === 'light';

  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) return;
    setSubscribed(true);
  };

  return (
    <section className={`py-16 border-b relative overflow-hidden transition-colors duration-300 ${
      isLight ? 'bg-amber-50/50 border-gray-200 text-gray-900' : 'bg-[#141414] border-[#242424] text-white'
    }`}>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 space-y-4">
        
        <div className="w-12 h-12 rounded-2xl bg-[#E5B93F]/10 border border-[#E5B93F]/30 text-[#E5B93F] flex items-center justify-center mx-auto shadow-gold-glow">
          <Mail className="w-6 h-6" />
        </div>

        <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
          GET THE BEST DEALS FIRST
        </h2>

        <p className={`text-sm max-w-xl mx-auto leading-relaxed ${isLight ? 'text-gray-600' : 'text-[#AAAAAA]'}`}>
          Subscribe to receive new arrivals, exclusive offers and special shopping updates directly to your inbox. No spam — only genuine, verified Pakistani deals.
        </p>

        {subscribed ? (
          <div className="inline-flex items-center gap-2 p-4 rounded-2xl bg-[#25D366]/15 border border-[#25D366]/30 text-[#25D366] text-xs font-semibold animate-fadeIn">
            <CheckCircle2 className="w-4 h-4" />
            Thank you! You're now on our VIP Deal District early-access priority list.
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="max-w-md mx-auto flex flex-col sm:flex-row gap-2 pt-2">
            <input
              type="email"
              required
              placeholder="Enter your email address..."
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={`flex-1 rounded-xl px-4 py-3 text-xs border focus:outline-none focus:border-[#E5B93F] ${
                isLight ? 'bg-white border-gray-300 text-gray-900' : 'bg-[#1C1C1C] border-[#333] text-white'
              }`}
            />
            <button
              type="submit"
              className="px-6 py-3 bg-[#E5B93F] hover:bg-[#F5CE62] text-black font-extrabold text-xs rounded-xl shadow-gold-glow flex items-center justify-center gap-1.5 transition-all hover:scale-105 active:scale-95 whitespace-nowrap uppercase tracking-wider"
            >
              Subscribe <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        )}

      </div>
    </section>
  );
};
