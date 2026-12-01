import React from 'react';
import { ShieldCheck, Truck, CheckCircle2, Headphones } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

export const TrustFeatures = () => {
  const { theme } = useTheme();
  const isLight = theme === 'light';

  const features = [
    {
      icon: ShieldCheck,
      title: "Secure Payment Guarantee",
      description: "Pay securely via EasyPaisa, JazzCash, or Visa/Mastercard/PayPak debit & credit cards with instant confirmation.",
    },
    {
      icon: Truck,
      title: "Convenient Delivery Across Pakistan",
      description: "Dispatched via TCS, Leopards & Trax with delivery within 2–4 business days to your doorstep.",
    },
    {
      icon: CheckCircle2,
      title: "Quality-Checked Products",
      description: "Every item undergoes multi-point inspection before packing to ensure pristine condition.",
    },
    {
      icon: Headphones,
      title: "Customer Support",
      description: "Dedicated WhatsApp and call assistance 6 days a week for tracking, inquiries, and returns.",
    },
  ];

  return (
    <section className={`py-14 border-y transition-colors duration-300 ${
      isLight ? 'bg-gray-50 border-gray-200' : 'bg-[#111111] border-[#202020]'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-xl mx-auto mb-10">
          <span className="text-xs font-bold text-[#E5B93F] uppercase tracking-widest font-mono">
            Guaranteed Standards
          </span>
          <h2 className={`text-2xl font-bold tracking-tight mt-1 ${isLight ? 'text-gray-900' : 'text-white'}`}>
            Why Shop With Us?
          </h2>
          <p className={`text-xs mt-1 ${isLight ? 'text-gray-500' : 'text-[#888]'}`}>
            Transparent commitments that we reliably fulfill on every single Pakistani order.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feat, index) => {
            const Icon = feat.icon;
            return (
              <div 
                key={index}
                className={`p-6 rounded-2xl border transition-all duration-300 space-y-3 group ${
                  isLight 
                    ? 'bg-white border-gray-200 hover:border-[#E5B93F] shadow-sm' 
                    : 'bg-[#161616] border-[#262626] hover:border-[#E5B93F]/40'
                }`}
              >
                <div className="w-12 h-12 rounded-xl bg-[#E5B93F]/10 text-[#E5B93F] flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className={`font-bold text-base ${isLight ? 'text-gray-900' : 'text-white'}`}>
                  {feat.title}
                </h3>
                <p className={`text-xs leading-relaxed ${isLight ? 'text-gray-600' : 'text-[#9E9E9E]'}`}>
                  {feat.description}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
