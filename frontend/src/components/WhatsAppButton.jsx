import React from 'react';
import { MessageCircle } from 'lucide-react';

export const WhatsAppButton = () => {
  const whatsappNumber = "923476995731";
  const defaultMessage = encodeURIComponent("Hello! I am browsing THE DEAL DISTRICT store and have a question about placing an order.");

  return (
    <a
      href={`https://wa.me/${whatsappNumber}?text=${defaultMessage}`}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-40 flex items-center gap-2.5 px-4 py-3 rounded-full bg-[#25D366] text-white font-semibold text-xs shadow-2xl hover:bg-[#20ba5a] hover:scale-105 active:scale-95 transition-all duration-300 group"
      aria-label="WhatsApp Support"
    >
      <div className="relative">
        <MessageCircle className="w-5 h-5 fill-white text-[#25D366]" />
        <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-[#E5B93F] rounded-full ring-2 ring-[#25D366] animate-ping" />
      </div>
      <span className="hidden md:inline font-medium">WhatsApp Support</span>
    </a>
  );
};
