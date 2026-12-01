import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import SEO from '../components/SEO';
import { 
  ShoppingBag, 
  Trash2, 
  Plus, 
  Minus, 
  ArrowRight, 
  Truck, 
  Tag, 
  ShieldCheck, 
  ArrowLeft,
  Building2 
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useTheme } from '../context/ThemeContext';

export const CartPage = () => {
  const {
    cart,
    removeFromCart,
    updateQuantity,
    clearCart,
    subtotal,
    shippingCost,
    discountAmount,
    total,
    appliedCoupon,
    applyCoupon,
    removeCoupon,
    freeShippingThreshold
  } = useCart();
  const { theme } = useTheme();
  const isLight = theme === 'light';

  const [couponCode, setCouponCode] = useState('');
  const [couponError, setCouponError] = useState('');
  const [isApplying, setIsApplying] = useState(false);
  const navigate = useNavigate();

  const handleApplyCoupon = async (e) => {
    e.preventDefault();
    if (!couponCode.trim()) return;
    setIsApplying(true);
    setCouponError('');
    const res = await applyCoupon(couponCode.trim());
    setIsApplying(false);
    if (!res.success) {
      setCouponError(res.message);
    } else {
      setCouponCode('');
    }
  };

  const progress = Math.min(100, (subtotal / freeShippingThreshold) * 100);
  const remaining = Math.max(0, freeShippingThreshold - subtotal);

  if (cart.length === 0) {
    return (
      <div className={`min-h-screen py-20 px-4 text-center ${isLight ? 'bg-gray-50 text-gray-900' : 'bg-[#0B0B0B] text-white'}`}>
        <div className={`max-w-md mx-auto space-y-5 p-8 sm:p-12 rounded-3xl border ${
          isLight ? 'bg-white border-gray-200 shadow-sm' : 'bg-[#121212] border-[#222]'
        }`}>
          <div className="w-16 h-16 rounded-full bg-amber-500/10 flex items-center justify-center mx-auto text-[#E5B93F]">
            <ShoppingBag className="w-8 h-8" />
          </div>
          <h1 className="text-2xl font-bold">Your Shopping Bag is Empty</h1>
          <p className="text-xs text-gray-500 leading-relaxed">
            Looks like you haven't added anything to your cart yet. Discover high-demand Deal District offers across all 50 verified products.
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
    <div className={`min-h-screen py-10 transition-colors duration-300 ${
      isLight ? 'bg-gray-50 text-gray-900' : 'bg-[#0B0B0B] text-white'
    }`}>
      <SEO 
        title="Your Shopping Cart | THE DEAL DISTRICT" 
        noindex={true}
        description="Review your selected items and proceed to secure checkout on THE DEAL DISTRICT."
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className={`mb-8 border-b pb-4 flex items-center justify-between ${
          isLight ? 'border-gray-200' : 'border-[#222]'
        }`}>
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight">
              Shopping Bag
            </h1>
            <p className="text-xs text-gray-500 mt-1">
              Review your items, apply discount promo codes, and proceed to checkout.
            </p>
          </div>
          <button
            onClick={clearCart}
            className="text-xs text-gray-500 hover:text-[#E53935] flex items-center gap-1 transition-colors"
          >
            <Trash2 className="w-3.5 h-3.5" /> Empty Bag
          </button>
        </div>

        {/* Free Shipping Alert Bar */}
        <div className={`p-4 rounded-2xl border mb-8 ${
          isLight ? 'bg-white border-gray-200 shadow-sm' : 'bg-[#141414] border-[#252525]'
        }`}>
          <div className="flex items-center justify-between text-xs mb-2">
            <span className="flex items-center gap-2 font-medium">
              <Truck className="w-4 h-4 text-[#E5B93F]" />
              {subtotal >= freeShippingThreshold ? (
                <span className="text-[#25D366] font-bold">You qualify for 100% Free Shipping anywhere in Pakistan!</span>
              ) : (
                <span>Add items worth <strong className="text-[#E5B93F]">Rs. {remaining.toLocaleString()}</strong> more to get Free Delivery</span>
              )}
            </span>
            <span className="font-mono text-xs text-gray-500">{Math.round(progress)}%</span>
          </div>
          <div className={`w-full h-2 rounded-full overflow-hidden ${isLight ? 'bg-gray-200' : 'bg-[#222]'}`}>
            <div 
              className="h-full bg-gradient-to-r from-[#E5B93F] to-[#25D366] transition-all duration-500 rounded-full"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Layout: Items Table (2/3) + Summary Box (1/3) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Cart Items List */}
          <div className="lg:col-span-8 space-y-4">
            {cart.map((item) => (
              <div
                key={item.itemKey}
                className={`flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-4 rounded-2xl border transition-colors ${
                  isLight 
                    ? 'bg-white border-gray-200 hover:border-gray-300 shadow-sm' 
                    : 'bg-[#141414] border-[#242424] hover:border-[#333]'
                }`}
              >
                <div className="flex items-center gap-4 min-w-0">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-20 h-20 object-cover rounded-xl bg-white p-1 shrink-0 border border-gray-200"
                  />
                  <div className="space-y-1 min-w-0">
                    <h3 className={`font-bold text-sm hover:text-[#E5B93F] transition-colors truncate ${
                      isLight ? 'text-gray-900' : 'text-white'
                    }`}>
                      <Link to={`/product/${item.id}`}>{item.name}</Link>
                    </h3>
                    <div className="flex flex-wrap gap-2 text-xs text-gray-500">
                      {item.selectedColor && <span>Color: <strong className={isLight ? 'text-gray-700' : 'text-[#CCC]'}>{item.selectedColor}</strong></span>}
                      {item.selectedSize && <span>Size: <strong className={isLight ? 'text-gray-700' : 'text-[#CCC]'}>{item.selectedSize}</strong></span>}
                    </div>
                    <div className="text-xs font-bold text-[#E5B93F] sm:hidden">
                      Rs. {item.price.toLocaleString()}
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between sm:justify-end gap-6 w-full sm:w-auto pt-2 sm:pt-0 border-t sm:border-0 border-theme">
                  {/* Quantity controls */}
                  <div className={`flex items-center border rounded-xl overflow-hidden ${
                    isLight ? 'border-gray-300 bg-gray-50' : 'border-[#333] bg-[#1A1A1A]'
                  }`}>
                    <button
                      onClick={() => updateQuantity(item.itemKey, item.quantity - 1)}
                      className="p-2 text-gray-500 hover:text-[#E5B93F] transition-colors"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="px-3 text-xs font-bold">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.itemKey, item.quantity + 1)}
                      className="p-2 text-gray-500 hover:text-[#E5B93F] transition-colors"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  {/* Line Total */}
                  <div className="text-right min-w-[90px]">
                    <div className={`text-sm font-black ${isLight ? 'text-gray-900' : 'text-white'}`}>
                      Rs. {(item.price * item.quantity).toLocaleString()}
                    </div>
                    <div className="text-[10px] text-gray-400">
                      Rs. {item.price.toLocaleString()} each
                    </div>
                  </div>

                  {/* Remove */}
                  <button
                    onClick={() => removeFromCart(item.itemKey)}
                    className="p-2 text-gray-400 hover:text-[#E53935] transition-colors"
                    title="Remove item"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}

            <div className="pt-4">
              <Link
                to="/shop"
                className="inline-flex items-center gap-2 text-xs text-[#E5B93F] hover:underline font-semibold"
              >
                <ArrowLeft className="w-3.5 h-3.5" /> Continue Shopping For More Deals
              </Link>
            </div>
          </div>

          {/* Order Summary Card */}
          <div className="lg:col-span-4">
            <div className={`p-6 rounded-3xl border space-y-6 sticky top-24 ${
              isLight ? 'bg-white border-gray-200 shadow-sm' : 'bg-[#141414] border-[#282828]'
            }`}>
              <h2 className={`text-lg font-bold border-b pb-3 ${
                isLight ? 'border-gray-200 text-gray-900' : 'border-[#242424] text-white'
              }`}>
                Order Summary
              </h2>

              {/* Coupon form */}
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1.5">
                  Have a Promo Code?
                </label>
                {appliedCoupon ? (
                  <div className="flex items-center justify-between p-3 rounded-xl bg-[#E5B93F]/15 border border-[#E5B93F]/30 text-xs text-[#E5B93F]">
                    <div className="flex items-center gap-1.5">
                      <Tag className="w-4 h-4" />
                      <span>Coupon <strong>{appliedCoupon.code}</strong></span>
                    </div>
                    <button
                      onClick={removeCoupon}
                      className="text-xs text-[#E53935] hover:underline font-semibold"
                    >
                      Remove
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleApplyCoupon} className="space-y-1">
                    <div className="flex gap-2">
                      <input
                        type="text"
                        placeholder="e.g. WELCOME10"
                        value={couponCode}
                        onChange={(e) => setCouponCode(e.target.value.toUpperCase())}
                        className={`flex-1 rounded-xl px-3 py-2 text-xs border focus:outline-none focus:border-[#E5B93F] ${
                          isLight ? 'bg-gray-50 border-gray-300 text-gray-900' : 'bg-[#1C1C1C] border-[#333] text-white'
                        }`}
                      />
                      <button
                        type="submit"
                        disabled={isApplying || !couponCode.trim()}
                        className={`px-4 py-2 text-xs font-semibold rounded-xl border disabled:opacity-40 transition-colors ${
                          isLight ? 'bg-gray-100 hover:bg-gray-200 border-gray-300 text-gray-800' : 'bg-[#252525] hover:bg-[#333] text-white border-[#3A3A3A]'
                        }`}
                      >
                        {isApplying ? 'Checking...' : 'Apply'}
                      </button>
                    </div>
                    {couponError && (
                      <p className="text-[11px] text-[#E53935]">{couponError}</p>
                    )}
                  </form>
                )}
              </div>

              {/* Cost Calculations */}
              <div className={`space-y-2.5 text-xs border-t pt-4 ${
                isLight ? 'border-gray-200 text-gray-600' : 'border-[#222] text-[#AAA]'
              }`}>
                <div className="flex justify-between">
                  <span>Cart Subtotal</span>
                  <span className={`font-semibold ${isLight ? 'text-gray-900' : 'text-white'}`}>Rs. {subtotal.toLocaleString()}</span>
                </div>
                {discountAmount > 0 && (
                  <div className="flex justify-between text-[#25D366] font-semibold">
                    <span>Coupon Discount</span>
                    <span>- Rs. {discountAmount.toLocaleString()}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>Nationwide Shipping</span>
                  <span>
                    {shippingCost === 0 ? (
                      <span className="text-[#25D366] font-bold">FREE</span>
                    ) : (
                      <span className={`font-medium ${isLight ? 'text-gray-900' : 'text-white'}`}>Rs. {shippingCost.toLocaleString()}</span>
                    )}
                  </span>
                </div>
                <div className={`flex justify-between text-base font-extrabold border-t pt-3 ${
                  isLight ? 'border-gray-200 text-gray-900' : 'border-[#242424] text-white'
                }`}>
                  <span>Total Amount (PKR)</span>
                  <span className="text-[#E5B93F] text-lg">Rs. {total.toLocaleString()}</span>
                </div>
              </div>

              {/* Checkout CTA */}
              <button
                onClick={() => navigate('/checkout')}
                className="w-full py-4 bg-gradient-to-r from-[#E5B93F] via-[#F5CE62] to-[#E5B93F] text-black font-black text-sm rounded-xl shadow-gold-glow hover:opacity-95 flex items-center justify-center gap-2 uppercase tracking-wider transition-all hover:scale-[1.02] active:scale-[0.98]"
              >
                Proceed to Checkout <ArrowRight className="w-4 h-4" />
              </button>

              <div className="text-[11px] space-y-1 text-center text-gray-500">
                <div className={`flex items-center justify-center gap-1.5 ${isLight ? 'text-gray-700' : 'text-[#CCC]'}`}>
                  <ShieldCheck className="w-3.5 h-3.5 text-[#E5B93F]" />
                  <span>EasyPaisa, JazzCash & Card Checkout</span>
                </div>
                <p>Order safely with 7-Day checking warranty</p>
              </div>

            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
