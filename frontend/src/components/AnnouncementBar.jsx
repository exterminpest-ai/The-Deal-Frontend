import React from 'react';
import { Truck, Sparkles, ChevronRight, ShieldCheck } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

export const AnnouncementBar = ({ onOpenShippingInfo }) => {
  const { theme } = useTheme();
  const isLight = theme === 'light';

  return (
    <div className={`text-xs py-2 px-4 transition-colors duration-300 border-b ${
      isLight 
        ? 'bg-amber-50 text-amber-900 border-amber-200' 
        : 'bg-[#121212] text-[#E5B93F] border-[#222222]'
    }`}>
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className={`hidden sm:flex items-center gap-2 text-[11px] ${
          isLight ? 'text-gray-600' : 'text-[#999999]'
        }`}>
          <span>🇵🇰 Nationwide Delivery Across Pakistan</span>
          <span className="opacity-40">•</span>
          <span className="flex items-center gap-1 font-medium">
            <ShieldCheck className="w-3.5 h-3.5 text-[#E5B93F]" />
            EasyPaisa, JazzCash & Card Payments
          </span>
        </div>

        <div className="flex-1 sm:flex-initial flex items-center justify-center gap-2 text-center font-medium tracking-wide">
          <Sparkles className="w-3.5 h-3.5 text-[#E5B93F] animate-pulse" />
          <span className={`font-semibold ${isLight ? 'text-gray-900' : 'text-white'}`}>
            WELCOME TO THE DEAL DISTRICT — SHOP YOUR FAVORITES TODAY!
          </span>
          <button
            onClick={onOpenShippingInfo}
            className="inline-flex items-center gap-0.5 text-[#E5B93F] hover:underline underline-offset-2 ml-2 transition-colors font-normal text-[11px]"
          >
            <Truck className="w-3 h-3 mr-1" />
            Shipping Info
            <ChevronRight className="w-3 h-3" />
          </button>
        </div>

        <div className={`hidden lg:flex items-center gap-3 text-[11px] ${
          isLight ? 'text-gray-600' : 'text-[#999999]'
        }`}>
          <span className="text-[#E5B93F] font-semibold">FREE Delivery</span>
          <span>on orders over Rs. 2,000</span>
        </div>
      </div>
    </div>
  );
};
