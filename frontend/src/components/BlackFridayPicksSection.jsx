import React, { useState } from 'react';
import { Flame, ArrowUpDown } from 'lucide-react';
import { ProductCard } from './ProductCard';
import { useTheme } from '../context/ThemeContext';

export const BlackFridayPicksSection = ({ products }) => {
  const { theme } = useTheme();
  const isLight = theme === 'light';

  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortOption, setSortOption] = useState('default');

  const categories = [
    { id: 'all', label: 'All Specials' },
    { id: 'electronics', label: 'Electronics' },
    { id: 'fashion', label: 'Fashion & Wear' },
    { id: 'beauty', label: 'Beauty' },
    { id: 'home-kitchen', label: 'Home & Kitchen' },
    { id: 'toys-gifts', label: 'Toys & Gifts' },
  ];

  // Filter black friday picks
  let picks = products.filter(p => p.isBlackFridayPick);

  if (selectedCategory !== 'all') {
    picks = picks.filter(p => p.category === selectedCategory);
  }

  // Sort
  if (sortOption === 'price-low') {
    picks.sort((a, b) => a.price - b.price);
  } else if (sortOption === 'price-high') {
    picks.sort((a, b) => b.price - a.price);
  }

  return (
    <section className={`py-16 border-b transition-colors duration-300 ${
      isLight ? 'bg-white border-gray-200' : 'bg-[#121212] border-[#242424]'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Headline Header */}
        <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E53935]/15 border border-[#E53935]/30 text-[#E53935] text-xs font-bold uppercase tracking-wider font-mono">
            <Flame className="w-3.5 h-3.5" /> High-Demand Limited Stock
          </div>
          <h2 className={`text-3xl sm:text-4xl font-extrabold tracking-tight ${
            isLight ? 'text-gray-900' : 'text-white'
          }`}>
            DEAL DISTRICT SPECIAL PICKS
          </h2>
          <p className={`text-sm ${isLight ? 'text-gray-500' : 'text-[#AAAAAA]'}`}>
            Selected products offering peak value for everyday Pakistani households. Authentic quality checked prior to shipping.
          </p>
        </div>

        {/* Filter & Sort Controls */}
        <div className={`flex flex-col sm:flex-row items-center justify-between gap-4 mb-8 p-3 rounded-2xl border ${
          isLight ? 'bg-gray-50 border-gray-200' : 'bg-[#181818] border-[#2B2B2B]'
        }`}>
          
          {/* Category Filters */}
          <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto scrollbar-none py-1">
            {categories.map(cat => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                  selectedCategory === cat.id
                    ? 'bg-[#E5B93F] text-black shadow-gold-glow'
                    : isLight ? 'text-gray-600 hover:text-black hover:bg-gray-200' : 'text-[#999] hover:text-white hover:bg-[#222]'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Sort Dropdown */}
          <div className="flex items-center gap-2 self-end sm:self-auto text-xs text-gray-500">
            <ArrowUpDown className="w-3.5 h-3.5 text-[#E5B93F]" />
            <span>Sort by:</span>
            <select
              value={sortOption}
              onChange={(e) => setSortOption(e.target.value)}
              className={`border rounded-lg px-2.5 py-1.5 text-xs focus:outline-none focus:border-[#E5B93F] ${
                isLight ? 'bg-white border-gray-300 text-gray-900' : 'bg-[#121212] border-[#333] text-white'
              }`}
            >
              <option value="default">Featured Picks</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
            </select>
          </div>

        </div>

        {/* Product Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {picks.slice(0, 12).map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

      </div>
    </section>
  );
};
