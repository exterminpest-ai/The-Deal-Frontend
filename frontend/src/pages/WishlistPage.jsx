import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShoppingBag, Trash2, ArrowRight } from 'lucide-react';
import { useWishlist } from '../context/WishlistContext';
import { useCart } from '../context/CartContext';

export const WishlistPage = () => {
  const { wishlist, removeFromWishlist } = useWishlist();
  const { addToCart } = useCart();

  if (wishlist.length === 0) {
    return (
      <div className="min-h-screen bg-[#0B0B0B] py-20 px-4 text-center text-white">
        <div className="max-w-md mx-auto space-y-4 bg-[#121212] p-8 sm:p-12 rounded-3xl border border-[#222]">
          <div className="w-16 h-16 rounded-full bg-[#1C1C1C] flex items-center justify-center mx-auto text-[#E53935]">
            <Heart className="w-8 h-8" />
          </div>
          <h1 className="text-2xl font-bold">Your Wishlist is Empty</h1>
          <p className="text-xs text-[#888] leading-relaxed">
            Save your favorite lifestyle gadgets, winter hoodies, or Christmas gifts by tapping the heart icon on any product card.
          </p>
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 px-6 py-3 bg-[#E5B93F] text-black font-extrabold text-xs rounded-xl shadow-gold-glow hover:bg-[#F5CE62] transition-all uppercase tracking-wider"
          >
            Explore Catalog <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0B0B0B] py-10 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="mb-8 border-b border-[#222] pb-4">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight flex items-center gap-2">
            My Saved Wishlist
            <span className="text-xs font-semibold text-[#E5B93F] bg-[#E5B93F]/10 px-3 py-1 rounded-full border border-[#E5B93F]/20">
              {wishlist.length} {wishlist.length === 1 ? 'Item' : 'Items'}
            </span>
          </h1>
          <p className="text-xs text-[#888] mt-1">
            Keep track of items you plan to purchase or gift.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {wishlist.map((item) => (
            <div
              key={item.id}
              className="bg-[#FFFFFF] rounded-2xl overflow-hidden border border-[#E5E5E5] flex flex-col justify-between p-4 shadow-sm group hover:border-[#E5B93F] transition-all"
            >
              <div className="relative aspect-square w-full overflow-hidden bg-white">
                <Link to={`/product/${item.id}`} className="block w-full h-full">
                  <img
                    src={item.image || '/images/products/s8-ultra-smartwatch-2.jpg'}
                    alt={item.name}
                    className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
                  />
                </Link>
                <button
                  onClick={() => removeFromWishlist(item.id)}
                  className="absolute top-2 right-2 p-1.5 rounded-full bg-black/60 text-white hover:bg-[#E53935] transition-colors"
                  title="Remove from wishlist"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="pt-3 space-y-2">
                <h3 className="font-bold text-xs text-[#111] line-clamp-2 hover:text-[#B88F23]">
                  <Link to={`/product/${item.id}`}>{item.name}</Link>
                </h3>

                <div className="flex items-center justify-between pt-1">
                  <div className="text-sm font-extrabold text-[#111]">
                    Rs. {item.price.toLocaleString()}
                  </div>

                  <button
                    onClick={() => {
                      addToCart(item, 1);
                      removeFromWishlist(item.id);
                    }}
                    className="px-3 py-1.5 rounded-xl bg-[#0B0B0B] hover:bg-[#E5B93F] text-white hover:text-black font-bold text-xs transition-colors flex items-center gap-1"
                  >
                    <ShoppingBag className="w-3 h-3" />
                    <span>Move to Bag</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};
