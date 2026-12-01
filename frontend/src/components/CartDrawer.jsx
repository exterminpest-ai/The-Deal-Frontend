import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { X, Trash2, Plus, Minus, ShoppingBag, ArrowRight, Tag, Check, Truck } from 'lucide-react';
import { useCart } from '../context/CartContext';

export const CartDrawer = () => {
  const {
    cart,
    isCartOpen,
    setIsCartOpen,
    removeFromCart,
    updateQuantity,
    subtotal,
    shippingCost,
    discountAmount,
    total,
    appliedCoupon,
    applyCoupon,
    removeCoupon,
    freeShippingThreshold
  } = useCart();

  const [couponInput, setCouponInput] = useState('');
  const [couponError, setCouponError] = useState('');
  const [isApplying, setIsApplying] = useState(false);
  const navigate = useNavigate();

  if (!isCartOpen) return null;

  const handleApplyCoupon = async (e) => {
    e.preventDefault();
    if (!couponInput.trim()) return;
    setIsApplying(true);
    setCouponError('');
    const res = await applyCoupon(couponInput.trim());
    setIsApplying(false);
    if (!res.success) {
      setCouponError(res.message);
    } else {
      setCouponInput('');
    }
  };

  const progressToFreeShipping = Math.min(100, (subtotal / freeShippingThreshold) * 100);
  const remainingForFreeShipping = Math.max(0, freeShippingThreshold - subtotal);

  return (
    <div className="fixed inset-0 z-50 overflow-hidden animate-fadeIn">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/75 backdrop-blur-sm transition-opacity"
        onClick={() => setIsCartOpen(false)}
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-[#121212] border-l border-[#262626] shadow-2xl flex flex-col">
          {/* Header */}
          <div className="p-5 border-b border-[#242424] flex items-center justify-between bg-[#161616]">
            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-lg bg-[#E5B93F]/10 text-[#E5B93F]">
                <ShoppingBag className="w-5 h-5" />
              </div>
              <div>
                <h2 className="font-bold text-white text-base">Your Shopping Bag</h2>
                <p className="text-xs text-[#888]">
                  {cart.length} {cart.length === 1 ? 'item' : 'items'} in your cart
                </p>
              </div>
            </div>
            <button
              onClick={() => setIsCartOpen(false)}
              className="p-2 text-[#999] hover:text-white hover:bg-[#252525] rounded-lg transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Free Shipping Progress */}
          <div className="p-4 bg-[#181818] border-b border-[#242424]">
            <div className="flex items-center justify-between text-xs mb-1.5">
              <span className="flex items-center gap-1.5 text-white font-medium">
                <Truck className="w-3.5 h-3.5 text-[#E5B93F]" />
                {subtotal >= freeShippingThreshold ? (
                  <span className="text-[#25D366] font-semibold">Congratulations! You unlocked FREE Delivery!</span>
                ) : (
                  <span>Add <strong className="text-[#E5B93F]">Rs. {remainingForFreeShipping.toLocaleString()}</strong> more for FREE Shipping</span>
                )}
              </span>
              <span className="text-[#888] font-mono text-[11px]">{Math.round(progressToFreeShipping)}%</span>
            </div>
            <div className="w-full h-1.5 bg-[#2A2A2A] rounded-full overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-[#E5B93F] to-[#25D366] transition-all duration-500 rounded-full"
                style={{ width: `${progressToFreeShipping}%` }}
              />
            </div>
          </div>

          {/* Cart Items List */}
          <div className="flex-1 overflow-y-auto p-5 space-y-4">
            {cart.length === 0 ? (
              <div className="py-16 text-center space-y-4">
                <div className="w-16 h-16 mx-auto rounded-full bg-[#1F1F1F] flex items-center justify-center text-[#666]">
                  <ShoppingBag className="w-8 h-8" />
                </div>
                <div>
                  <h3 className="text-base font-semibold text-white">Your bag is empty</h3>
                  <p className="text-xs text-[#888] max-w-xs mx-auto mt-1">
                    Explore our Deal District catalog and grab authentic lifestyle products at great prices.
                  </p>
                </div>
                <button
                  onClick={() => {
                    setIsCartOpen(false);
                    navigate('/shop');
                  }}
                  className="px-6 py-2.5 bg-[#E5B93F] text-black font-semibold text-xs rounded-xl hover:bg-[#F5CE62] transition-colors"
                >
                  Start Shopping
                </button>
              </div>
            ) : (
              cart.map((item) => (
                <div 
                  key={item.itemKey}
                  className="flex gap-3.5 p-3 rounded-xl bg-[#181818] border border-[#242424] hover:border-[#333] transition-colors"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-18 h-18 w-[72px] h-[72px] object-cover rounded-lg bg-white p-1"
                  />
                  <div className="flex-1 min-w-0">
                    <h4 className="text-xs font-semibold text-white truncate hover:text-[#E5B93F] transition-colors">
                      <Link 
                        to={`/product/${item.id}`}
                        onClick={() => setIsCartOpen(false)}
                      >
                        {item.name}
                      </Link>
                    </h4>
                    
                    <div className="flex flex-wrap gap-2 text-[11px] text-[#888] mt-0.5">
                      {item.selectedColor && (
                        <span>Color: <span className="text-[#CCC]">{item.selectedColor}</span></span>
                      )}
                      {item.selectedSize && (
                        <span>Size: <span className="text-[#CCC]">{item.selectedSize}</span></span>
                      )}
                    </div>

                    <div className="text-xs font-bold text-[#E5B93F] mt-1">
                      Rs. {item.price.toLocaleString()}
                    </div>

                    {/* Quantity controls */}
                    <div className="flex items-center justify-between mt-2.5">
                      <div className="flex items-center border border-[#333] rounded-lg bg-[#121212] overflow-hidden">
                        <button
                          onClick={() => updateQuantity(item.itemKey, item.quantity - 1)}
                          className="p-1 hover:text-[#E5B93F] text-[#999] hover:bg-[#222] transition-colors"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="px-2.5 text-xs font-semibold text-white">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.itemKey, item.quantity + 1)}
                          className="p-1 hover:text-[#E5B93F] text-[#999] hover:bg-[#222] transition-colors"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      <button
                        onClick={() => removeFromCart(item.itemKey)}
                        className="text-[#777] hover:text-[#E53935] p-1 transition-colors"
                        title="Remove item"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Cart Footer */}
          {cart.length > 0 && (
            <div className="p-5 border-t border-[#242424] bg-[#141414] space-y-4">
              {/* Coupon section */}
              {appliedCoupon ? (
                <div className="flex items-center justify-between p-2.5 rounded-lg bg-[#E5B93F]/10 border border-[#E5B93F]/30 text-xs">
                  <div className="flex items-center gap-1.5 text-[#E5B93F]">
                    <Tag className="w-3.5 h-3.5" />
                    <span>Coupon <strong>{appliedCoupon.code}</strong> applied</span>
                  </div>
                  <button
                    onClick={removeCoupon}
                    className="text-xs text-[#E53935] hover:underline"
                  >
                    Remove
                  </button>
                </div>
              ) : (
                <form onSubmit={handleApplyCoupon} className="space-y-1">
                  <div className="flex gap-2">
                    <input
                      type="text"
                      placeholder="Promo code (e.g. WELCOME10)"
                      value={couponInput}
                      onChange={(e) => setCouponInput(e.target.value.toUpperCase())}
                      className="flex-1 bg-[#1F1F1F] border border-[#333] rounded-xl px-3 py-2 text-xs text-white placeholder-[#666] focus:outline-none focus:border-[#E5B93F]"
                    />
                    <button
                      type="submit"
                      disabled={isApplying || !couponInput.trim()}
                      className="px-4 py-2 bg-[#262626] hover:bg-[#333] text-white text-xs font-semibold rounded-xl border border-[#3A3A3A] disabled:opacity-50 transition-colors"
                    >
                      {isApplying ? 'Applying...' : 'Apply'}
                    </button>
                  </div>
                  {couponError && (
                    <p className="text-[11px] text-[#E53935]">{couponError}</p>
                  )}
                </form>
              )}

              {/* Subtotal breakdown */}
              <div className="space-y-1.5 text-xs text-[#999] pt-2 border-t border-[#222]">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="text-white font-medium">Rs. {subtotal.toLocaleString()}</span>
                </div>
                {discountAmount > 0 && (
                  <div className="flex justify-between text-[#25D366]">
                    <span>Discount</span>
                    <span>- Rs. {discountAmount.toLocaleString()}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>Shipping Across Pakistan</span>
                  <span>
                    {shippingCost === 0 ? (
                      <span className="text-[#25D366] font-semibold">FREE</span>
                    ) : (
                      <span className="text-white font-medium">Rs. {shippingCost.toLocaleString()}</span>
                    )}
                  </span>
                </div>
                <div className="flex justify-between text-sm font-bold text-white pt-2 border-t border-[#242424]">
                  <span>Total (PKR)</span>
                  <span className="text-[#E5B93F] text-base">Rs. {total.toLocaleString()}</span>
                </div>
              </div>

              {/* Actions */}
              <div className="space-y-2 pt-1">
                <button
                  onClick={() => {
                    setIsCartOpen(false);
                    navigate('/checkout');
                  }}
                  className="w-full py-3.5 bg-gradient-to-r from-[#E5B93F] via-[#F5CE62] to-[#E5B93F] text-black font-extrabold text-sm rounded-xl hover:opacity-95 shadow-gold-glow flex items-center justify-center gap-2 transition-all"
                >
                  Proceed to Checkout <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  onClick={() => {
                    setIsCartOpen(false);
                    navigate('/cart');
                  }}
                  className="w-full py-2.5 bg-transparent hover:bg-[#1E1E1E] text-[#B8B8B8] hover:text-white text-xs font-semibold rounded-xl border border-[#2E2E2E] transition-colors"
                >
                  View Full Cart & Summary
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
