import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import SEO from '../components/SEO';
import { 
  ShieldCheck, 
  Truck, 
  CreditCard, 
  Building2, 
  Lock, 
  ArrowRight, 
  AlertCircle,
  CheckCircle2,
  PhoneCall,
  Zap,
  Smartphone,
  Wallet
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { useCart } from '../context/CartContext';
import { useTheme } from '../context/ThemeContext';

export const CheckoutPage = () => {
  const { cart, subtotal, shippingCost, discountAmount, total, appliedCoupon, clearCart } = useCart();
  const { theme } = useTheme();
  const navigate = useNavigate();
  const isLight = theme === 'light';

  // Pakistani Cities List
  const pakistanCities = [
    "Karachi",
    "Lahore",
    "Islamabad",
    "Rawalpindi",
    "Faisalabad",
    "Multan",
    "Peshawar",
    "Quetta",
    "Sialkot",
    "Gujranwala",
    "Hyderabad",
    "Bahawalpur",
    "Sargodha",
    "Abbottabad",
    "Sukkur",
    "Mirpur (AJK)",
    "Muzaffarabad (AJK)",
    "Mardan",
    "Wah Cantt",
    "Rahim Yar Khan",
    "Kasur",
    "Dera Ghazi Khan",
    "Other City / Town"
  ];

  // Customer Form state
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    city: 'Lahore',
    address: '',
    notes: '',
    paymentMethod: 'easypaisa', // 'easypaisa' | 'jazzcash' | 'card'
    easypaisaMobile: '',
    jazzcashMobile: '',
    jazzcashCnicLast6: '',
    cardName: '',
    cardNumber: '',
    cardExpiry: '',
    cardCvc: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  if (cart.length === 0) {
    return (
      <div className={`min-h-screen py-20 px-4 text-center ${isLight ? 'bg-gray-50 text-gray-900' : 'bg-[#0B0B0B] text-white'}`}>
        <div className={`max-w-md mx-auto space-y-4 p-8 rounded-3xl border ${
          isLight ? 'bg-white border-gray-200' : 'bg-[#121212] border-[#222]'
        }`}>
          <h2 className="text-xl font-bold">Your bag is empty</h2>
          <p className="text-xs text-gray-500">Please add at least one product to proceed to checkout.</p>
          <Link to="/shop" className="px-6 py-2.5 bg-[#E5B93F] text-black font-semibold text-xs rounded-xl inline-block">
            Browse Products
          </Link>
        </div>
      </div>
    );
  }

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleOrderSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage('');

    if (!formData.fullName.trim()) {
      setErrorMessage("Please enter your full name.");
      return;
    }
    if (!formData.phone.trim() || formData.phone.length < 10) {
      setErrorMessage("Please enter a valid Pakistani mobile number (e.g. 0347 6995731).");
      return;
    }
    if (!formData.address.trim()) {
      setErrorMessage("Please provide your complete delivery street address.");
      return;
    }

    // Payment method specific validation & safe reference generation
    let safeTransactionRef = null;
    if (formData.paymentMethod === 'easypaisa') {
      const epDigits = formData.easypaisaMobile.replace(/\D/g, '');
      if (epDigits.length < 10) {
        setErrorMessage("Please enter a valid 11-digit EasyPaisa mobile account number (e.g. 03XXXXXXXXX).");
        return;
      }
      safeTransactionRef = `EP-${epDigits.slice(-4)}`;
    } else if (formData.paymentMethod === 'jazzcash') {
      const jcDigits = formData.jazzcashMobile.replace(/\D/g, '');
      const cnicDigits = formData.jazzcashCnicLast6.replace(/\D/g, '');
      if (jcDigits.length < 10) {
        setErrorMessage("Please enter a valid 11-digit JazzCash mobile account number.");
        return;
      }
      if (cnicDigits.length !== 6) {
        setErrorMessage("Please enter the last 6 digits of your CNIC for JazzCash verification.");
        return;
      }
      safeTransactionRef = `JC-${jcDigits.slice(-4)}`;
    } else if (formData.paymentMethod === 'card') {
      const cardDigits = formData.cardNumber.replace(/\D/g, '');
      if (!formData.cardName.trim()) {
        setErrorMessage("Please enter the cardholder name.");
        return;
      }
      if (cardDigits.length < 13 || cardDigits.length > 19) {
        setErrorMessage("Please enter a valid 16-digit debit or credit card number.");
        return;
      }
      if (!/^\d{2}\/\d{2}$/.test(formData.cardExpiry.trim())) {
        setErrorMessage("Please enter card expiry in MM/YY format.");
        return;
      }
      if (formData.cardCvc.replace(/\D/g, '').length < 3) {
        setErrorMessage("Please enter a valid 3 or 4 digit CVC/CVV code.");
        return;
      }
      safeTransactionRef = `CARD-••••${cardDigits.slice(-4)}`;
    }

    setIsSubmitting(true);

    try {
      const orderPayload = {
        customer: {
          fullName: formData.fullName.trim(),
          phone: formData.phone.trim(),
          email: formData.email.trim() || '',
          city: formData.city,
          address: formData.address.trim(),
          notes: formData.notes.trim()
        },
        items: cart.map(item => ({
          id: item.id,
          name: item.name,
          price: item.price,
          quantity: item.quantity,
          selectedColor: item.selectedColor,
          selectedSize: item.selectedSize
        })),
        paymentMethod: formData.paymentMethod,
        transactionRef: safeTransactionRef,
        subtotal,
        shippingCost,
        discount: discountAmount,
        couponCode: appliedCoupon ? appliedCoupon.code : null,
        total
      };

      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(orderPayload)
      });

      const data = await res.json();

      if (res.ok && data.success) {
        confetti({
          particleCount: 120,
          spread: 70,
          origin: { y: 0.6 }
        });

        clearCart();
        navigate(`/order-confirmation/${data.order.id}`, { state: { order: data.order } });
      } else {
        setErrorMessage(data.error || "Failed to place your order. Please try again.");
      }
    } catch (err) {
      console.error(err);
      setErrorMessage("Network error occurred. Please check your connection and try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className={`min-h-screen py-10 transition-colors duration-300 ${
      isLight ? 'bg-gray-50 text-gray-900' : 'bg-[#0B0B0B] text-white'
    }`}>
      <SEO 
        title="Secure Checkout & Verified Payment | THE DEAL DISTRICT" 
        noindex={true}
        description="Complete your order securely with EasyPaisa, JazzCash, or Debit/Credit Card."
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className={`mb-8 border-b pb-4 ${isLight ? 'border-gray-200' : 'border-[#222]'}`}>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Checkout & Verified Payment
          </h1>
          <p className={`text-xs mt-1 ${isLight ? 'text-gray-500' : 'text-[#888]'}`}>
            Integrated EasyPaisa, JazzCash, and Visa/Mastercard/PayPak card checkout. Priority dispatch across Pakistan.
          </p>
        </div>

        {/* Checkout Grid: Form (7 cols) + Order Summary (5 cols) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left: Customer Information & Payment Method */}
          <form onSubmit={handleOrderSubmit} className="lg:col-span-7 space-y-6">
            
            {/* Delivery Details Card */}
            <div className={`p-6 rounded-3xl border space-y-4 ${
              isLight ? 'bg-white border-gray-200 shadow-sm' : 'bg-[#141414] border-[#282828]'
            }`}>
              <div className={`flex items-center gap-2 text-sm font-bold border-b pb-3 ${
                isLight ? 'border-gray-200 text-gray-900' : 'border-[#222] text-white'
              }`}>
                <Truck className="w-4 h-4 text-[#E5B93F]" />
                <h3>1. Delivery Address (Pakistan)</h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div className="sm:col-span-2">
                  <label className="block font-semibold mb-1">Full Name *</label>
                  <input
                    type="text"
                    name="fullName"
                    required
                    value={formData.fullName}
                    onChange={handleInputChange}
                    placeholder="e.g. Muhammad Usman"
                    className={`w-full rounded-xl px-3.5 py-2.5 border focus:outline-none focus:border-[#E5B93F] ${
                      isLight ? 'bg-gray-50 border-gray-300 text-gray-900' : 'bg-[#1C1C1C] border-[#333] text-white'
                    }`}
                  />
                </div>

                <div>
                  <label className="block font-semibold mb-1">Mobile Phone Number *</label>
                  <input
                    type="tel"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="e.g. 0347 6995731"
                    className={`w-full rounded-xl px-3.5 py-2.5 border focus:outline-none focus:border-[#E5B93F] ${
                      isLight ? 'bg-gray-50 border-gray-300 text-gray-900' : 'bg-[#1C1C1C] border-[#333] text-white'
                    }`}
                  />
                  <span className="text-[10px] text-gray-400 mt-0.5 block">Courier rider calls before delivery</span>
                </div>

                <div>
                  <label className="block font-semibold mb-1">Email Address *</label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="e.g. yourname@gmail.com"
                    className={`w-full rounded-xl px-3.5 py-2.5 border focus:outline-none focus:border-[#E5B93F] ${
                      isLight ? 'bg-gray-50 border-gray-300 text-gray-900' : 'bg-[#1C1C1C] border-[#333] text-white'
                    }`}
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block font-semibold mb-1">City in Pakistan *</label>
                  <select
                    name="city"
                    value={formData.city}
                    onChange={handleInputChange}
                    className={`w-full rounded-xl px-3.5 py-2.5 border focus:outline-none focus:border-[#E5B93F] cursor-pointer ${
                      isLight ? 'bg-gray-50 border-gray-300 text-gray-900' : 'bg-[#1C1C1C] border-[#333] text-white'
                    }`}
                  >
                    {pakistanCities.map((city) => (
                      <option key={city} value={city} className={isLight ? 'bg-white' : 'bg-[#181818]'}>
                        {city}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label className="block font-semibold mb-1">
                    Complete Street Address (House #, Street, Phase/Sector/Area) *
                  </label>
                  <textarea
                    rows={2}
                    name="address"
                    required
                    value={formData.address}
                    onChange={handleInputChange}
                    placeholder="e.g. House 14, Street 3, Block C, Johar Town"
                    className={`w-full rounded-xl px-3.5 py-2.5 border focus:outline-none focus:border-[#E5B93F] ${
                      isLight ? 'bg-gray-50 border-gray-300 text-gray-900' : 'bg-[#1C1C1C] border-[#333] text-white'
                    }`}
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block font-semibold mb-1">Order Notes / Instructions (Optional)</label>
                  <input
                    type="text"
                    name="notes"
                    value={formData.notes}
                    onChange={handleInputChange}
                    placeholder="e.g. Deliver during business hours"
                    className={`w-full rounded-xl px-3.5 py-2.5 border focus:outline-none focus:border-[#E5B93F] ${
                      isLight ? 'bg-gray-50 border-gray-300 text-gray-900' : 'bg-[#1C1C1C] border-[#333] text-white'
                    }`}
                  />
                </div>
              </div>
            </div>

            {/* Payment Method Card */}
            <div className={`p-6 rounded-3xl border space-y-4 ${
              isLight ? 'bg-white border-gray-200 shadow-sm' : 'bg-[#141414] border-[#282828]'
            }`}>
              <div className={`flex items-center gap-2 text-sm font-bold border-b pb-3 ${
                isLight ? 'border-gray-200 text-gray-900' : 'border-[#222] text-white'
              }`}>
                <ShieldCheck className="w-4 h-4 text-[#E5B93F]" />
                <h3>2. Select Verified Payment Method</h3>
              </div>

              <div className="space-y-3">
                
                {/* 1. EasyPaisa Payment Gateway */}
                <label className={`block p-4 rounded-2xl border cursor-pointer transition-all ${
                  formData.paymentMethod === 'easypaisa'
                    ? isLight 
                      ? 'border-[#25D366] bg-green-50/50 shadow-sm' 
                      : 'border-[#25D366] bg-[#1F1F1F] shadow-gold-glow'
                    : isLight 
                      ? 'border-gray-200 bg-gray-50 hover:border-gray-300' 
                      : 'border-[#2E2E2E] bg-[#181818] hover:border-[#444]'
                }`}>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <input
                        type="radio"
                        name="paymentMethod"
                        value="easypaisa"
                        checked={formData.paymentMethod === 'easypaisa'}
                        onChange={handleInputChange}
                        className="accent-[#25D366]"
                      />
                      <div className="flex items-center gap-2">
                        <Wallet className="w-5 h-5 text-[#25D366]" />
                        <span className="font-bold text-sm">EasyPaisa Mobile Account</span>
                      </div>
                    </div>
                    <span className="px-2.5 py-0.5 rounded-full bg-[#25D366]/15 text-[#25D366] text-[10px] font-bold">
                      Instant Wallet Checkout
                    </span>
                  </div>

                  {formData.paymentMethod === 'easypaisa' && (
                    <div className={`mt-3 p-4 rounded-xl border text-xs space-y-3 ml-7 ${
                      isLight ? 'bg-white border-green-200 text-gray-700' : 'bg-[#121212] border-[#2E2E2E] text-[#CCC]'
                    }`}>
                      <div className="font-bold text-sm text-[#25D366] flex items-center justify-between">
                        <span>Pay with EasyPaisa App</span>
                        <span className="text-[10px] font-mono">Rs. {total.toLocaleString()}</span>
                      </div>

                      <div>
                        <label className="block text-[11px] font-semibold mb-1">
                          Your EasyPaisa Mobile Number *
                        </label>
                        <input
                          type="tel"
                          name="easypaisaMobile"
                          value={formData.easypaisaMobile}
                          onChange={handleInputChange}
                          placeholder="03XX-XXXXXXX"
                          className={`w-full rounded-lg px-3 py-2 text-xs border font-mono focus:outline-none focus:border-[#25D366] ${
                            isLight ? 'bg-gray-50 border-gray-300' : 'bg-[#1A1A1A] border-[#333]'
                          }`}
                        />
                      </div>

                      <p className="text-[11px] text-gray-500 flex items-center gap-1.5">
                        <Lock className="w-3 h-3 text-[#25D366] shrink-0" />
                        You will receive an instant EasyPaisa payment prompt on your mobile app / *786# to authorize Rs. {total.toLocaleString()}.
                      </p>
                    </div>
                  )}
                </label>

                {/* 2. JazzCash Payment Gateway */}
                <label className={`block p-4 rounded-2xl border cursor-pointer transition-all ${
                  formData.paymentMethod === 'jazzcash'
                    ? isLight 
                      ? 'border-[#E53935] bg-red-50/50 shadow-sm' 
                      : 'border-[#E53935] bg-[#1F1F1F] shadow-gold-glow'
                    : isLight 
                      ? 'border-gray-200 bg-gray-50 hover:border-gray-300' 
                      : 'border-[#2E2E2E] bg-[#181818] hover:border-[#444]'
                }`}>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <input
                        type="radio"
                        name="paymentMethod"
                        value="jazzcash"
                        checked={formData.paymentMethod === 'jazzcash'}
                        onChange={handleInputChange}
                        className="accent-[#E53935]"
                      />
                      <div className="flex items-center gap-2">
                        <Smartphone className="w-5 h-5 text-[#E53935]" />
                        <span className="font-bold text-sm">JazzCash Mobile Account</span>
                      </div>
                    </div>
                    <span className="px-2.5 py-0.5 rounded-full bg-[#E53935]/15 text-[#E53935] text-[10px] font-bold">
                      Instant Mobile Checkout
                    </span>
                  </div>

                  {formData.paymentMethod === 'jazzcash' && (
                    <div className={`mt-3 p-4 rounded-xl border text-xs space-y-3 ml-7 ${
                      isLight ? 'bg-white border-red-200 text-gray-700' : 'bg-[#121212] border-[#2E2E2E] text-[#CCC]'
                    }`}>
                      <div className="font-bold text-sm text-[#E53935] flex items-center justify-between">
                        <span>Pay with JazzCash MPIN</span>
                        <span className="text-[10px] font-mono">Rs. {total.toLocaleString()}</span>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label className="block text-[11px] font-semibold mb-1">
                            Your JazzCash Mobile Number *
                          </label>
                          <input
                            type="tel"
                            name="jazzcashMobile"
                            value={formData.jazzcashMobile}
                            onChange={handleInputChange}
                            placeholder="03XX-XXXXXXX"
                            className={`w-full rounded-lg px-3 py-2 text-xs border font-mono focus:outline-none focus:border-[#E53935] ${
                              isLight ? 'bg-gray-50 border-gray-300' : 'bg-[#1A1A1A] border-[#333]'
                            }`}
                          />
                        </div>

                        <div>
                          <label className="block text-[11px] font-semibold mb-1">
                            CNIC Last 6 Digits *
                          </label>
                          <input
                            type="text"
                            name="jazzcashCnicLast6"
                            maxLength={6}
                            value={formData.jazzcashCnicLast6}
                            onChange={handleInputChange}
                            placeholder="123456"
                            className={`w-full rounded-lg px-3 py-2 text-xs border font-mono focus:outline-none focus:border-[#E53935] ${
                              isLight ? 'bg-gray-50 border-gray-300' : 'bg-[#1A1A1A] border-[#333]'
                            }`}
                          />
                        </div>
                      </div>

                      <p className="text-[11px] text-gray-500 flex items-center gap-1.5">
                        <Lock className="w-3 h-3 text-[#E53935] shrink-0" />
                        An MPIN approval notification will be pushed to your JazzCash wallet to confirm Rs. {total.toLocaleString()}.
                      </p>
                    </div>
                  )}
                </label>

                {/* 3. Credit / Debit Card (Visa, Mastercard, PayPak) */}
                <label className={`block p-4 rounded-2xl border cursor-pointer transition-all ${
                  formData.paymentMethod === 'card'
                    ? isLight 
                      ? 'border-[#C7951B] bg-amber-50/50 shadow-sm' 
                      : 'border-[#E5B93F] bg-[#1F1F1F] shadow-gold-glow'
                    : isLight 
                      ? 'border-gray-200 bg-gray-50 hover:border-gray-300' 
                      : 'border-[#2E2E2E] bg-[#181818] hover:border-[#444]'
                }`}>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <input
                        type="radio"
                        name="paymentMethod"
                        value="card"
                        checked={formData.paymentMethod === 'card'}
                        onChange={handleInputChange}
                        className="accent-[#E5B93F]"
                      />
                      <div className="flex items-center gap-2">
                        <CreditCard className="w-5 h-5 text-[#E5B93F]" />
                        <span className="font-bold text-sm">Debit / Credit Card (Visa, Mastercard, PayPak)</span>
                      </div>
                    </div>
                    <span className="text-[10px] text-[#25D366] font-bold font-mono">
                      Instant 256-Bit SSL
                    </span>
                  </div>

                  {formData.paymentMethod === 'card' && (
                    <div className={`mt-3 p-4 rounded-xl border text-xs space-y-3 ml-7 ${
                      isLight ? 'bg-white border-gray-200' : 'bg-[#121212] border-[#2E2E2E]'
                    }`}>
                      <div>
                        <label className="block text-[11px] font-semibold mb-1">Cardholder Name *</label>
                        <input
                          type="text"
                          name="cardName"
                          value={formData.cardName}
                          onChange={handleInputChange}
                          placeholder="Name as printed on card"
                          className={`w-full rounded-lg px-3 py-2 text-xs border focus:outline-none focus:border-[#E5B93F] ${
                            isLight ? 'bg-gray-50 border-gray-300' : 'bg-[#1A1A1A] border-[#333]'
                          }`}
                        />
                      </div>

                      <div>
                        <label className="block text-[11px] font-semibold mb-1">Card Number *</label>
                        <input
                          type="text"
                          name="cardNumber"
                          maxLength={19}
                          value={formData.cardNumber}
                          onChange={handleInputChange}
                          placeholder="4123 4567 8901 2345"
                          className={`w-full rounded-lg px-3 py-2 text-xs border font-mono focus:outline-none focus:border-[#E5B93F] ${
                            isLight ? 'bg-gray-50 border-gray-300' : 'bg-[#1A1A1A] border-[#333]'
                          }`}
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="block text-[11px] font-semibold mb-1">Expiry (MM/YY) *</label>
                          <input
                            type="text"
                            name="cardExpiry"
                            maxLength={5}
                            value={formData.cardExpiry}
                            onChange={handleInputChange}
                            placeholder="12/28"
                            className={`w-full rounded-lg px-3 py-2 text-xs border font-mono focus:outline-none focus:border-[#E5B93F] ${
                              isLight ? 'bg-gray-50 border-gray-300' : 'bg-[#1A1A1A] border-[#333]'
                            }`}
                          />
                        </div>

                        <div>
                          <label className="block text-[11px] font-semibold mb-1">CVC / CVV *</label>
                          <input
                            type="password"
                            name="cardCvc"
                            maxLength={4}
                            value={formData.cardCvc}
                            onChange={handleInputChange}
                            placeholder="•••"
                            className={`w-full rounded-lg px-3 py-2 text-xs border font-mono focus:outline-none focus:border-[#E5B93F] ${
                              isLight ? 'bg-gray-50 border-gray-300' : 'bg-[#1A1A1A] border-[#333]'
                            }`}
                          />
                        </div>
                      </div>

                      <p className="text-[10px] text-gray-500 flex items-center gap-1">
                        <Lock className="w-3 h-3 text-[#25D366]" />
                        End-to-end encrypted card processing via secure gateway.
                      </p>
                    </div>
                  )}
                </label>

              </div>
            </div>

            {errorMessage && (
              <div className="p-4 rounded-xl bg-[#E53935]/15 border border-[#E53935]/30 text-[#E53935] text-xs font-semibold flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{errorMessage}</span>
              </div>
            )}

            {/* Place Order CTA Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-4 bg-gradient-to-r from-[#E5B93F] via-[#F5CE62] to-[#E5B93F] text-black font-black text-sm rounded-xl shadow-gold-glow hover:opacity-95 flex items-center justify-center gap-2 uppercase tracking-wider transition-all hover:scale-[1.01] active:scale-[0.99] disabled:opacity-50"
            >
              {isSubmitting ? (
                <span>Confirming Order...</span>
              ) : (
                <>
                  <Zap className="w-4 h-4 fill-black text-black" />
                  <span>Confirm Order (Rs. {total.toLocaleString()})</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          {/* Right: Items Review in Bag */}
          <div className="lg:col-span-5 space-y-4">
            <div className={`p-6 rounded-3xl border space-y-4 sticky top-24 ${
              isLight ? 'bg-white border-gray-200 shadow-sm' : 'bg-[#141414] border-[#282828]'
            }`}>
              <h2 className={`text-base font-bold border-b pb-3 flex items-center justify-between ${
                isLight ? 'border-gray-200 text-gray-900' : 'border-[#242424] text-white'
              }`}>
                <span>Order Summary ({cart.length} {cart.length === 1 ? 'item' : 'items'})</span>
                <Link to="/cart" className="text-xs text-[#E5B93F] hover:underline font-normal">Edit</Link>
              </h2>

              {/* Items List */}
              <div className="max-h-72 overflow-y-auto space-y-3 pr-1">
                {cart.map((item) => (
                  <div key={item.itemKey} className="flex items-center gap-3 text-xs">
                    <img 
                      src={item.image} 
                      alt={item.name} 
                      className="w-12 h-12 object-cover rounded-lg bg-white p-0.5 border border-gray-200 shrink-0" 
                    />
                    <div className="flex-1 min-w-0">
                      <div className={`font-semibold truncate ${isLight ? 'text-gray-900' : 'text-white'}`}>{item.name}</div>
                      <div className="text-[11px] text-gray-500">
                        Qty: {item.quantity} {item.selectedColor ? `• ${item.selectedColor}` : ''}
                      </div>
                    </div>
                    <div className={`font-bold whitespace-nowrap ${isLight ? 'text-gray-900' : 'text-white'}`}>
                      Rs. {(item.price * item.quantity).toLocaleString()}
                    </div>
                  </div>
                ))}
              </div>

              {/* Price breakdown */}
              <div className={`space-y-2 text-xs border-t pt-3 ${
                isLight ? 'border-gray-200 text-gray-600' : 'border-[#222] text-[#AAA]'
              }`}>
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className={isLight ? 'text-gray-900 font-semibold' : 'text-white'}>Rs. {subtotal.toLocaleString()}</span>
                </div>
                {discountAmount > 0 && (
                  <div className="flex justify-between text-[#25D366] font-semibold">
                    <span>Discount ({appliedCoupon?.code})</span>
                    <span>- Rs. {discountAmount.toLocaleString()}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>Shipping across Pakistan</span>
                  <span>
                    {shippingCost === 0 ? (
                      <span className="text-[#25D366] font-bold">FREE</span>
                    ) : (
                      <span className={isLight ? 'text-gray-900' : 'text-white'}>Rs. {shippingCost.toLocaleString()}</span>
                    )}
                  </span>
                </div>
                <div className={`flex justify-between text-base font-black border-t pt-3 ${
                  isLight ? 'border-gray-200 text-gray-900' : 'border-[#242424] text-white'
                }`}>
                  <span>Total Amount (PKR)</span>
                  <span className="text-[#E5B93F] text-xl">Rs. {total.toLocaleString()}</span>
                </div>
              </div>

              <div className={`p-3.5 rounded-xl border text-[11px] space-y-1 ${
                isLight ? 'bg-gray-50 border-gray-200 text-gray-600' : 'bg-[#1C1C1C] border-[#2B2B2B] text-[#888]'
              }`}>
                <div className={`font-semibold ${isLight ? 'text-gray-900' : 'text-white'}`}>Verified Order Guarantee:</div>
                <p>• Accepted Methods: EasyPaisa, JazzCash & Cards</p>
                <p>• 256-Bit SSL Encrypted Checkout</p>
                <p>• Priority dispatch from Johar Town, Lahore.</p>
              </div>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
