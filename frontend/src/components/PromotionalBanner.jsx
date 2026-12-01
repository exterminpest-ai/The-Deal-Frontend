import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Tag } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

export const PromotionalBanner = () => {
  const { theme } = useTheme();
  const isLight = theme === 'light';

  return (
    <section className={`py-14 transition-colors duration-300 ${isLight ? 'bg-white' : 'bg-[#0B0B0B]'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`relative rounded-3xl overflow-hidden p-8 sm:p-12 lg:p-16 shadow-2xl border ${
          isLight 
            ? 'bg-gradient-to-r from-gray-900 via-gray-800 to-black text-white border-gray-700' 
            : 'bg-gradient-to-r from-[#171717] via-[#212121] to-[#141414] text-white border-[#2F2F2F]'
        }`}>
          
          <div className="absolute right-0 top-0 bottom-0 w-1/3 bg-gradient-to-l from-[#E5B93F]/10 to-transparent pointer-events-none" />
          <div className="absolute -left-12 -bottom-12 w-48 h-48 bg-[#E53935]/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 max-w-2xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E5B93F]/15 border border-[#E5B93F]/30 text-[#E5B93F] text-xs font-bold uppercase tracking-wider font-mono">
              <Tag className="w-3.5 h-3.5" /> High Standards • Smart Pricing
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-tight">
              YOUR FAVORITE PRODUCTS.{' '}
              <span className="gold-gradient-text block">AMAZING VALUE.</span>
            </h2>

            <p className="text-base text-gray-300 leading-relaxed">
              Upgrade your everyday life with carefully selected products at competitive prices. Tested reliability, straightforward warranty, and express courier dispatch throughout Pakistan.
            </p>

            <div className="pt-2">
              <Link
                to="/shop"
                className="inline-flex items-center gap-2 px-8 py-3.5 bg-[#E5B93F] hover:bg-[#F5CE62] text-black font-extrabold text-sm rounded-xl shadow-gold-glow transition-all hover:scale-105 active:scale-95 uppercase tracking-wider"
              >
                SHOP NOW
                <ArrowRight className="w-4 h-4 text-black" />
              </Link>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
