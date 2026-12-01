import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShoppingBag, Star, CheckCircle, AlertCircle } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';

export const ProductCard = ({ product }) => {
  const { addToCart } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();

  const isFavorited = isInWishlist(product.id);
  const isOutOfStock = product.stock === 0;
  const isLowStock = product.stock > 0 && product.stock <= 10;

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (isOutOfStock) return;
    
    // Choose default color or size if available
    const defaultColor = product.colors?.[0] || null;
    const defaultSize = product.sizes?.[0] || null;
    addToCart(product, 1, defaultColor, defaultSize);
  };

  const handleToggleWishlist = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product);
  };

  return (
    <div className="group relative bg-[#FFFFFF] rounded-2xl overflow-hidden border border-[#E5E5E5] hover:border-[#E5B93F] shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between">
      {/* Top Image Container */}
      <div className="relative aspect-square w-full overflow-hidden bg-white p-4">
        <Link to={`/product/${product.id}`} className="block w-full h-full">
          <img
            src={product.images?.[0] || '/images/products/s8-ultra-smartwatch-2.jpg'}
            alt={product.name}
            className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500"
            loading="lazy"
            decoding="async"
            width="300"
            height="300"
          />
        </Link>

        {/* Wishlist Button */}
        <button
          onClick={handleToggleWishlist}
          aria-label={isFavorited ? 'Remove from Wishlist' : 'Add to Wishlist'}
          className={`absolute top-3 right-3 p-2 rounded-full transition-all duration-200 z-10 ${
            isFavorited 
              ? 'bg-[#E53935] text-white shadow-md' 
              : 'bg-white/90 text-[#555] hover:text-[#E53935] hover:bg-white shadow'
          }`}
        >
          <Heart className={`w-4 h-4 ${isFavorited ? 'fill-white' : ''}`} />
        </button>

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1 z-10">
          {product.isBlackFridayPick && (
            <span className="px-2.5 py-1 rounded-md bg-[#E53935] text-white text-[10px] font-extrabold uppercase tracking-wider shadow">
              Hot Deal
            </span>
          )}
          {product.isBestseller && !product.isBlackFridayPick && (
            <span className="px-2.5 py-1 rounded-md bg-[#0B0B0B] text-[#E5B93F] text-[10px] font-extrabold uppercase tracking-wider shadow">
              Bestseller
            </span>
          )}
          {/* Verified original price & genuine discount only if present */}
          {product.originalPrice && product.discountPercentage && (
            <span className="px-2 py-0.5 rounded-md bg-[#1B5E20] text-white text-[10px] font-bold">
              {product.discountPercentage}% OFF
            </span>
          )}
        </div>
      </div>

      {/* Product Details Section */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between border-t border-[#F0F0F0] bg-[#FFFFFF]">
        <div className="space-y-1.5">
          {/* Category & Availability Tag */}
          <div className="flex items-center justify-between text-[11px]">
            <span className="text-[#777] uppercase font-semibold tracking-wider font-mono truncate max-w-[150px]">
              {product.category?.replace('-', ' ')}
            </span>

            {isOutOfStock ? (
              <span className="text-[#E53935] font-semibold flex items-center gap-1">
                <AlertCircle className="w-3 h-3" /> Out of stock
              </span>
            ) : isLowStock ? (
              <span className="text-[#E65100] font-semibold">
                Only {product.stock} left
              </span>
            ) : (
              <span className="text-[#2E7D32] font-semibold flex items-center gap-1">
                <CheckCircle className="w-3 h-3" /> In Stock
              </span>
            )}
          </div>

          {/* Product Title */}
          <h3 className="font-bold text-sm text-[#111111] hover:text-[#B88F23] line-clamp-2 transition-colors min-h-[40px]">
            <Link to={`/product/${product.id}`}>
              {product.name}
            </Link>
          </h3>

          {/* Genuine Reviews Rating (Never invented) */}
          <div className="flex items-center gap-1.5 text-xs pt-0.5">
            {product.rating ? (
              <>
                <div className="flex items-center text-[#E5B93F]">
                  <Star className="w-3.5 h-3.5 fill-[#E5B93F]" />
                  <span className="ml-1 font-bold text-[#111]">{product.rating}</span>
                </div>
                <span className="text-[#888] text-[11px]">({product.reviewCount} verified {product.reviewCount === 1 ? 'review' : 'reviews'})</span>
              </>
            ) : (
              <span className="text-[#888] text-[11px]">New Arrival • Verified Genuine</span>
            )}
          </div>
        </div>

        {/* Pricing and Action Button */}
        <div className="pt-3.5 mt-2 border-t border-[#F3F3F3] flex items-center justify-between gap-2">
          <div>
            <div className="text-base sm:text-lg font-extrabold text-[#0B0B0B]">
              Rs. {product.price.toLocaleString()}
            </div>
            {product.originalPrice && (
              <div className="text-xs text-[#888] line-through">
                Rs. {product.originalPrice.toLocaleString()}
              </div>
            )}
          </div>

          <button
            onClick={handleAddToCart}
            disabled={isOutOfStock}
            className={`px-3.5 py-2.5 rounded-xl font-bold text-xs flex items-center gap-1.5 transition-all shadow-sm ${
              isOutOfStock
                ? 'bg-[#E0E0E0] text-[#888] cursor-not-allowed'
                : 'bg-[#0B0B0B] hover:bg-[#E5B93F] text-white hover:text-black hover:shadow-gold-glow'
            }`}
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">{isOutOfStock ? 'Sold Out' : 'Add to Bag'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
