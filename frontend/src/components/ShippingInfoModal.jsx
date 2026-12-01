import React from 'react';
import { X, Truck, ShieldCheck, Clock, CheckCircle2, Building2, CreditCard } from 'lucide-react';

export const ShippingInfoModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
      <div className="relative w-full max-w-2xl bg-[#141414] border border-[#2A2A2A] rounded-2xl shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-[#242424]">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-[#E5B93F]/10 text-[#E5B93F]">
              <Truck className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-white">Shipping & Delivery Information</h3>
              <p className="text-xs text-[#B8B8B8]">Transparent, verified delivery details across all Pakistan</p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-2 rounded-lg text-[#B8B8B8] hover:text-white hover:bg-[#222] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6 max-h-[75vh] overflow-y-auto">
          {/* Free shipping banner */}
          <div className="p-4 rounded-xl bg-gradient-to-r from-[#E5B93F]/15 via-[#E5B93F]/5 to-transparent border border-[#E5B93F]/30">
            <div className="flex items-center gap-2 text-[#E5B93F] font-semibold text-sm mb-1">
              <CheckCircle2 className="w-4 h-4" /> FREE DELIVERY ON ORDERS OVER RS. 2,000
            </div>
            <p className="text-xs text-[#B8B8B8]">
              Add items worth Rs. 2,000 or more to your shopping bag to automatically receive 100% Free Shipping anywhere in Pakistan. Standard shipping is flat Rs. 200 for smaller orders.
            </p>
          </div>

          {/* Delivery Timelines */}
          <div>
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-3 flex items-center gap-2">
              <Clock className="w-4 h-4 text-[#E5B93F]" /> Estimated Delivery Timelines
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="p-3.5 rounded-xl bg-[#1A1A1A] border border-[#262626]">
                <div className="font-semibold text-white text-sm">Karachi, Lahore & Islamabad</div>
                <div className="text-[#E5B93F] text-xs font-medium mt-0.5">2 — 3 Working Days</div>
                <p className="text-[11px] text-[#888] mt-1">Priority dispatch via premium express courier service.</p>
              </div>
              <div className="p-3.5 rounded-xl bg-[#1A1A1A] border border-[#262626]">
                <div className="font-semibold text-white text-sm">Other Major Cities</div>
                <div className="text-[#E5B93F] text-xs font-medium mt-0.5">3 — 4 Working Days</div>
                <p className="text-[11px] text-[#888] mt-1">Rawalpindi, Faisalabad, Multan, Peshawar, Sialkot, Hyderabad, Gujranwala.</p>
              </div>
              <div className="p-3.5 rounded-xl bg-[#1A1A1A] border border-[#262626]">
                <div className="font-semibold text-white text-sm">Balochistan, AJ&K & Remote Areas</div>
                <div className="text-[#E5B93F] text-xs font-medium mt-0.5">4 — 6 Working Days</div>
                <p className="text-[11px] text-[#888] mt-1">Dependable delivery via Pakistan Post and authorized rural logistics partners.</p>
              </div>
              <div className="p-3.5 rounded-xl bg-[#1A1A1A] border border-[#262626]">
                <div className="font-semibold text-white text-sm">Order Verification</div>
                <div className="text-[#E5B93F] text-xs font-medium mt-0.5">Instant Automated Verification</div>
                <p className="text-[11px] text-[#888] mt-1">Payments via EasyPaisa, JazzCash, and Card are confirmed promptly upon checkout.</p>
              </div>
            </div>
          </div>

          {/* Courier partners */}
          <div>
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-3 flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#E5B93F]" /> Trusted Courier Partners
            </h4>
            <div className="flex flex-wrap gap-2 text-xs">
              <span className="px-3 py-1.5 rounded-lg bg-[#222] text-[#CCC] border border-[#333]">TCS Express</span>
              <span className="px-3 py-1.5 rounded-lg bg-[#222] text-[#CCC] border border-[#333]">Leopards Courier</span>
              <span className="px-3 py-1.5 rounded-lg bg-[#222] text-[#CCC] border border-[#333]">Trax Logistics</span>
              <span className="px-3 py-1.5 rounded-lg bg-[#222] text-[#CCC] border border-[#333]">M&P Express</span>
            </div>
          </div>

          {/* Secure Payment Methods Notice */}
          <div className="p-4 rounded-xl bg-[#1F1F1F] border border-[#333] text-xs text-[#BBB] space-y-2">
            <div className="font-semibold text-white text-sm flex items-center gap-2">
              <CreditCard className="w-4 h-4 text-[#E5B93F]" />
              Accepted Payment Methods:
            </div>
            <p>1. <strong>EasyPaisa:</strong> Instant mobile wallet payment directly at checkout.</p>
            <p>2. <strong>JazzCash:</strong> Fast & secure mobile account payment at checkout.</p>
            <p>3. <strong>Debit / Credit Card:</strong> Visa, Mastercard & PayPak protected by 256-bit SSL encryption.</p>
            <p>4. Every order is protected by our comprehensive 7-Day Replacement & Verification Warranty.</p>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-[#242424] bg-[#0F0F0F] flex justify-end">
          <button 
            onClick={onClose}
            className="px-6 py-2.5 bg-[#E5B93F] text-black font-semibold text-sm rounded-xl hover:bg-[#F5CE62] transition-colors"
          >
            Got It, Thanks
          </button>
        </div>
      </div>
    </div>
  );
};
