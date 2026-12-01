import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, Gift, ArrowRight } from 'lucide-react';
import { ProductCard } from './ProductCard';

export const ChristmasCollectionSection = ({ products }) => {
  // Products designated for gifts / seasonal holiday collection
  const gifts = products.filter(p => p.isChristmasGift || p.category === 'toys-gifts');

  return (
    <section className="py-16 bg-gradient-to-b from-[#0F1412] via-[#0E0E0E] to-[#0B0B0B] border-b border-[#242424] relative overflow-hidden">
      {/* Festive ambient glow */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#25D366]/5 blur-[120px] pointer-events-none rounded-full" />
      <div className="absolute bottom-0 left-10 w-80 h-80 bg-[#E53935]/10 blur-[100px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#E5B93F] uppercase tracking-widest font-mono">
              <Gift className="w-4 h-4 text-[#E53935]" /> Holiday & Celebration Gifts
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              GIFTS THAT MAKE EVERY MOMENT SPECIAL
            </h2>
            <p className="text-xs sm:text-sm text-[#AAAAAA] max-w-xl">
              From romantic LED crystal lamps and fairy lights to aesthetic ripple glassware, gold playing cards, and friendship bracelets — curated gifts for loved ones.
            </p>
          </div>

          <Link
            to="/shop?collection=christmas"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#1C241E] border border-[#2E3D31] text-[#E5B93F] text-xs font-bold hover:bg-[#253328] transition-colors whitespace-nowrap"
          >
            Explore All Gifts <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Featured Gift Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {gifts.slice(0, 8).map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

      </div>
    </section>
  );
};
