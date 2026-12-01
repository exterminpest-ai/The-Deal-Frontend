import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Phone, 
  Mail, 
  MapPin, 
  MessageCircle, 
  Clock
} from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

export const Footer = ({ onOpenPolicy }) => {
  const { theme } = useTheme();
  const isLight = theme === 'light';

  return (
    <footer className={`border-t transition-colors duration-300 ${
      isLight 
        ? 'bg-gray-100 text-gray-600 border-gray-200' 
        : 'bg-[#0B0B0B] text-[#B8B8B8] border-[#1F1F1F]'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          
          {/* Brand Info (2 cols on lg) */}
          <div className="lg:col-span-2 space-y-4">
            <Link to="/" className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-white p-0.5 flex items-center justify-center shadow-gold-glow overflow-hidden shrink-0 border border-[#E5B93F]/30">
                <img src="/logo.png" alt="THE DEAL DISTRICT Logo" className="w-full h-full object-contain" />
              </div>
              <div>
                <span className={`font-extrabold text-base tracking-wider uppercase font-sans ${isLight ? 'text-gray-900' : 'text-white'}`}>
                  The Deal <span className="text-[#E5B93F]">District</span>
                </span>
                <span className={`block text-[9px] uppercase tracking-[0.2em] font-medium ${isLight ? 'text-gray-500' : 'text-[#A0A0A0]'}`}>
                  Big Deals. Better Living.
                </span>
              </div>
            </Link>

            <p className="text-xs leading-relaxed max-w-sm">
              Pakistan's premium all-year ecommerce destination. Delivering authentic electronics, winter fashion, beauty essentials, home accessories, and festive gifts across Karachi, Lahore, Islamabad, and nationwide via priority courier logistics.
            </p>

            {/* Social channels */}
            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className={`w-8 h-8 rounded-lg border flex items-center justify-center transition-colors text-xs font-bold ${
                  isLight 
                    ? 'bg-white border-gray-300 text-gray-700 hover:text-[#E5B93F] hover:border-[#E5B93F]' 
                    : 'bg-[#181818] border-[#2A2A2A] text-[#CCC] hover:text-[#E5B93F] hover:border-[#E5B93F]'
                }`}
                aria-label="Facebook"
              >
                FB
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className={`w-8 h-8 rounded-lg border flex items-center justify-center transition-colors text-xs font-bold ${
                  isLight 
                    ? 'bg-white border-gray-300 text-gray-700 hover:text-[#E5B93F] hover:border-[#E5B93F]' 
                    : 'bg-[#181818] border-[#2A2A2A] text-[#CCC] hover:text-[#E5B93F] hover:border-[#E5B93F]'
                }`}
                aria-label="Instagram"
              >
                IG
              </a>
              <a
                href="https://tiktok.com"
                target="_blank"
                rel="noopener noreferrer"
                className={`w-8 h-8 rounded-lg border flex items-center justify-center transition-colors text-xs font-bold ${
                  isLight 
                    ? 'bg-white border-gray-300 text-gray-700 hover:text-[#E5B93F] hover:border-[#E5B93F]' 
                    : 'bg-[#181818] border-[#2A2A2A] text-[#CCC] hover:text-[#E5B93F] hover:border-[#E5B93F]'
                }`}
                aria-label="TikTok"
              >
                TT
              </a>
              <a
                href="https://wa.me/923476995731"
                target="_blank"
                rel="noopener noreferrer"
                className={`w-8 h-8 rounded-lg border flex items-center justify-center transition-colors text-xs font-bold ${
                  isLight 
                    ? 'bg-white border-gray-300 text-gray-700 hover:text-[#25D366] hover:border-[#25D366]' 
                    : 'bg-[#181818] border-[#2A2A2A] text-[#CCC] hover:text-[#25D366] hover:border-[#25D366]'
                }`}
                aria-label="WhatsApp"
              >
                WA
              </a>
            </div>
          </div>

          {/* Quick Categories */}
          <div className="space-y-3">
            <h4 className={`font-bold text-xs uppercase tracking-wider font-mono ${isLight ? 'text-gray-900' : 'text-white'}`}>
              Shop Categories
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link to="/shop?category=electronics" className="hover:text-[#E5B93F] transition-colors">
                  Electronics & Gadgets
                </Link>
              </li>
              <li>
                <Link to="/shop?category=fashion" className="hover:text-[#E5B93F] transition-colors">
                  Fashion & Winter Wear
                </Link>
              </li>
              <li>
                <Link to="/shop?category=beauty" className="hover:text-[#E5B93F] transition-colors">
                  Beauty & Personal Care
                </Link>
              </li>
              <li>
                <Link to="/shop?category=home-kitchen" className="hover:text-[#E5B93F] transition-colors">
                  Home & Kitchen
                </Link>
              </li>
              <li>
                <Link to="/shop?category=toys-gifts" className="hover:text-[#E5B93F] transition-colors">
                  Toys & Games
                </Link>
              </li>
              <li>
                <Link to="/shop?collection=christmas" className="text-[#E5B93F] font-semibold hover:underline">
                  Christmas Gift Collection
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer Care & Policies */}
          <div className="space-y-3">
            <h4 className={`font-bold text-xs uppercase tracking-wider font-mono ${isLight ? 'text-gray-900' : 'text-white'}`}>
              Customer Care
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link to="/track" className="hover:text-[#E5B93F] transition-colors">
                  Track Order Status
                </Link>
              </li>
              <li>
                <button 
                  onClick={() => onOpenPolicy('shipping')} 
                  className="hover:text-[#E5B93F] transition-colors text-left"
                >
                  Shipping Policy
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onOpenPolicy('returns')} 
                  className="hover:text-[#E5B93F] transition-colors text-left"
                >
                  Return and Refund Policy
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onOpenPolicy('payment')} 
                  className="hover:text-[#E5B93F] transition-colors text-left font-semibold text-[#E5B93F]"
                >
                  Payment Policy
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onOpenPolicy('privacy')} 
                  className="hover:text-[#E5B93F] transition-colors text-left"
                >
                  Privacy Policy
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onOpenPolicy('terms')} 
                  className="hover:text-[#E5B93F] transition-colors text-left"
                >
                  Terms and Conditions
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onOpenPolicy('faqs')} 
                  className="hover:text-[#E5B93F] transition-colors text-left"
                >
                  FAQs
                </button>
              </li>
            </ul>
          </div>

          {/* Pakistan Contact Info */}
          <div className="space-y-3">
            <h4 className={`font-bold text-xs uppercase tracking-wider font-mono ${isLight ? 'text-gray-900' : 'text-white'}`}>
              Contact Us
            </h4>
            <div className="space-y-2.5 text-xs">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#E5B93F] shrink-0 mt-0.5" />
                <span>Johar Town, Lahore, Pakistan</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#E5B93F] shrink-0" />
                <span>+92 347 6995731</span>
              </div>
              <div className="flex items-center gap-2">
                <MessageCircle className="w-4 h-4 text-[#25D366] shrink-0" />
                <span>WhatsApp: +92 347 6995731</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#E5B93F] shrink-0" />
                <span>asharabid99@gmail.com</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 opacity-50 shrink-0" />
                <span>Mon – Sat: 9:00 AM – 9:00 PM</span>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className={`pt-10 mt-10 border-t flex flex-col sm:flex-row items-center justify-between gap-4 text-xs ${
          isLight ? 'border-gray-200 text-gray-500' : 'border-[#1C1C1C] text-[#777]'
        }`}>
          <div>
            © 2026 The Deal District. All Rights Reserved.
          </div>
          <div className="flex flex-wrap items-center gap-3 text-[11px]">
            <span>Currency: <strong>PKR (Rs.)</strong></span>
            <span>•</span>
            <span className="text-[#25D366] font-bold">EasyPaisa</span>
            <span>•</span>
            <span className="text-[#E53935] font-bold">JazzCash</span>
            <span>•</span>
            <span className="text-[#E5B93F] font-bold">Visa / Mastercard / PayPak</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
