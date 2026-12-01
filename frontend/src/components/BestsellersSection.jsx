import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Flame } from 'lucide-react';
import { ProductCard } from './ProductCard';
import { useTheme } from '../context/ThemeContext';

export const BestsellersSection = ({ products }) => {
  const { theme } = useTheme();
  const isLight = theme === 'light';
  const bestsellers = products.filter(p => p.isBestseller).slice(0, 8);

  return (
    <section className={`py-16 border-b transition-colors duration-300 ${
      isLight ? 'bg-gray-50 border-gray-200' : 'bg-[#0B0B0B] border-[#1F1F1F]'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
          <div>
            <div className="flex items-center gap-1.5 text-xs font-bold text-[#E53935] uppercase tracking-widest mb-1.5 font-mono">
              <Flame className="w-4 h-4 fill-[#E53935]" /> Top Selling Items Across Pakistan
            </div>
            <h2 className={`text-2xl sm:text-3xl font-extrabold tracking-tight ${
              isLight ? 'text-gray-900' : 'text-white'
            }`}>
              OUR BESTSELLERS
            </h2>
          </div>
          <Link
            to="/shop?bestseller=true"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#E5B93F] hover:underline transition-colors"
          >
            View All Bestsellers <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Product Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {bestsellers.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

      </div>
    </section>
  );
};
