import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

export const FeaturedCategories = () => {
  const { theme } = useTheme();
  const isLight = theme === 'light';

  const categories = [
    {
      id: 'electronics',
      name: 'Electronics & Gadgets',
      link: '/shop?category=electronics',
      image: 'https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&w=800&q=80',
      itemCount: '10 Products',
      highlight: 'Smartwatches, Audio & Power'
    },
    {
      id: 'fashion',
      name: 'Fashion & Winter Wear',
      link: '/shop?category=fashion',
      image: 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=800&q=80',
      itemCount: '10 Products',
      highlight: 'Warm Fleece & Winter Sneaks'
    },
    {
      id: 'beauty',
      name: 'Beauty & Personal Care',
      link: '/shop?category=beauty',
      image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=800&q=80',
      itemCount: '10 Products',
      highlight: 'Hair Stylers, Serums & Scents'
    },
    {
      id: 'home-kitchen',
      name: 'Home & Kitchen',
      link: '/shop?category=home-kitchen',
      image: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=800&q=80',
      itemCount: '10 Products',
      highlight: 'Cookers, Thermos & Glassware'
    },
    {
      id: 'toys-gifts',
      name: 'Toys & Games',
      link: '/shop?category=toys-gifts',
      image: 'https://images.unsplash.com/photo-1587654780291-39c9404d746b?auto=format&fit=crop&w=800&q=80',
      itemCount: '10 Products',
      highlight: 'Magnetic Tiles & Gold Cards'
    },
    {
      id: 'christmas',
      name: 'Christmas Gifts',
      link: '/shop?collection=christmas',
      image: 'https://images.unsplash.com/photo-1512909006721-3d6018887383?auto=format&fit=crop&w=800&q=80',
      itemCount: 'Curated Gifts',
      highlight: 'Crystal Lamps & Fairy Lights',
      badge: 'Holiday Special'
    }
  ];

  return (
    <section className={`py-16 border-b transition-colors duration-300 ${
      isLight ? 'bg-white border-gray-200' : 'bg-[#0E0E0E] border-[#1F1F1F]'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold text-[#E5B93F] uppercase tracking-widest mb-1.5 font-mono">
              <Sparkles className="w-3.5 h-3.5" /> Curated Lifestyle Collections
            </div>
            <h2 className={`text-2xl sm:text-3xl font-extrabold tracking-tight ${
              isLight ? 'text-gray-900' : 'text-white'
            }`}>
              Featured Categories
            </h2>
          </div>
          <Link
            to="/shop"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#E5B93F] hover:underline transition-colors"
          >
            Explore All 50 Products <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* 6 Category Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((cat) => (
            <Link
              key={cat.id}
              to={cat.link}
              className="group relative rounded-2xl overflow-hidden bg-black border border-gray-800 hover:border-[#E5B93F]/60 transition-all duration-300 hover:shadow-gold-glow flex flex-col justify-end min-h-[260px]"
            >
              <img
                src={cat.image}
                alt={cat.name}
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 brightness-75 group-hover:brightness-90"
              />
              
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />

              {cat.badge && (
                <div className="absolute top-4 right-4 z-10 px-3 py-1 rounded-full bg-[#E53935] text-white text-[11px] font-bold uppercase tracking-wider shadow-md">
                  {cat.badge}
                </div>
              )}

              <div className="relative z-10 p-6 space-y-1.5">
                <span className="text-[11px] font-semibold text-[#E5B93F] tracking-wider uppercase font-mono">
                  {cat.itemCount} • {cat.highlight}
                </span>
                <h3 className="text-xl font-bold text-white group-hover:text-[#E5B93F] transition-colors">
                  {cat.name}
                </h3>
                <div className="inline-flex items-center gap-1.5 text-xs font-bold text-white group-hover:translate-x-1.5 transition-transform pt-1">
                  Shop Now <ArrowRight className="w-3.5 h-3.5 text-[#E5B93F]" />
                </div>
              </div>
            </Link>
          ))}
        </div>

      </div>
    </section>
  );
};
