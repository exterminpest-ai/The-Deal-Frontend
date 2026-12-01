import React from 'react';
import { X, Shield, RefreshCw, FileText, HelpCircle, PhoneCall, Building2, CreditCard } from 'lucide-react';

export const PolicyModal = ({ isOpen, onClose, initialTab = 'shipping' }) => {
  const [activeTab, setActiveTab] = React.useState(initialTab);

  React.useEffect(() => {
    if (initialTab) setActiveTab(initialTab);
  }, [initialTab]);

  if (!isOpen) return null;

  const tabs = [
    { id: 'shipping', label: 'Shipping Policy', icon: FileText },
    { id: 'returns', label: 'Returns & Refunds', icon: RefreshCw },
    { id: 'payment', label: 'Payment Policy', icon: CreditCard },
    { id: 'privacy', label: 'Privacy Policy', icon: Shield },
    { id: 'terms', label: 'Terms & Conditions', icon: FileText },
    { id: 'faqs', label: 'Frequently Asked Questions', icon: HelpCircle },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-3xl bg-[#121212] border border-[#2B2B2B] rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[85vh]">
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-[#242424] bg-[#161616]">
          <div>
            <h3 className="text-lg font-bold text-white tracking-wide">Store Policies & Information</h3>
            <p className="text-xs text-[#B8B8B8]">THE DEAL DISTRICT — Transparent & verified ecommerce guidelines</p>
          </div>
          <button 
            onClick={onClose}
            className="p-2 rounded-lg text-[#B8B8B8] hover:text-white hover:bg-[#252525] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="flex border-b border-[#242424] bg-[#0E0E0E] overflow-x-auto scrollbar-none">
          {tabs.map(tab => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-4 py-3 text-xs font-semibold whitespace-nowrap transition-colors border-b-2 ${
                  isActive 
                    ? 'border-[#E5B93F] text-[#E5B93F] bg-[#181818]' 
                    : 'border-transparent text-[#999] hover:text-white hover:bg-[#141414]'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Body Content */}
        <div className="p-6 overflow-y-auto space-y-4 text-sm text-[#CCCCCC] leading-relaxed">
          {activeTab === 'shipping' && (
            <div className="space-y-4">
              <h4 className="text-base font-bold text-white">Shipping Policy Across Pakistan</h4>
              <p>We deliver to every accessible city, town, and postal code across Pakistan. Orders are dispatched from our centralized fulfillment hub within 24 to 48 hours of payment confirmation.</p>
              
              <div className="p-4 rounded-xl bg-[#191919] border border-[#2A2A2A] space-y-2 text-xs">
                <div className="font-semibold text-[#E5B93F] text-sm">Delivery Charges:</div>
                <p>• Orders of Rs. 2,000 or above qualify for <strong>FREE Delivery</strong>.</p>
                <p>• Orders under Rs. 2,000 carry a flat shipping fee of Rs. 200 anywhere in Pakistan.</p>
                <p>• No hidden surcharges or unexpected destination fees.</p>
              </div>

              <div className="space-y-2 text-xs">
                <div className="font-semibold text-white">Delivery Timeline Estimates:</div>
                <p>• Major Metropolitan Areas (Karachi, Lahore, Islamabad, Rawalpindi): 2-3 business days.</p>
                <p>• Second-tier Cities (Peshawar, Multan, Faisalabad, Sialkot, Hyderabad, Gujranwala): 3-4 business days.</p>
                <p>• Remote & Rural Regions: 4-6 business days.</p>
              </div>
            </div>
          )}

          {activeTab === 'payment' && (
            <div className="space-y-4">
              <h4 className="text-base font-bold text-white">Payment Methods & Security</h4>
              <p>To ensure fast, seamless, and secure online transactions across Pakistan, THE DEAL DISTRICT integrates EasyPaisa, JazzCash, and Credit/Debit Card payment gateways.</p>
              
              <div className="p-4 rounded-xl bg-[#191919] border border-[#2A2A2A] space-y-2 text-xs">
                <div className="font-semibold text-[#25D366] text-sm">1. EasyPaisa Mobile Wallet:</div>
                <p>• Pay directly at checkout using your registered EasyPaisa mobile account number.</p>
                <p>• Approve the instant mobile payment prompt from your EasyPaisa app or USSD menu.</p>
              </div>

              <div className="p-4 rounded-xl bg-[#191919] border border-[#2A2A2A] space-y-2 text-xs">
                <div className="font-semibold text-[#E53935] text-sm">2. JazzCash Mobile Account:</div>
                <p>• Pay seamlessly at checkout by entering your JazzCash mobile number and verification details.</p>
                <p>• Instant confirmation with zero extra convenience fees.</p>
              </div>

              <div className="p-4 rounded-xl bg-[#191919] border border-[#2A2A2A] space-y-2 text-xs">
                <div className="font-semibold text-[#E5B93F] text-sm">3. Debit / Credit Card (Visa, Mastercard, PayPak):</div>
                <p>We accept Visa, Mastercard, and PayPak cards with 256-bit SSL encrypted checkout processing.</p>
              </div>
            </div>
          )}

          {activeTab === 'returns' && (
            <div className="space-y-4">
              <h4 className="text-base font-bold text-white">7-Day Return and Replacement Policy</h4>
              <p>At <strong>THE DEAL DISTRICT</strong>, customer satisfaction and trust come first. We provide a straightforward 7-day checking warranty on all non-consumable products.</p>
              
              <div className="space-y-2 text-xs">
                <div className="font-semibold text-white">Eligibility Criteria for Returns:</div>
                <p>1. Item arrived defective, damaged during transit, or dead-on-arrival.</p>
                <p>2. Delivered product does not match the specifications or variant ordered.</p>
                <p>3. Product must retain original packaging, tags, accessories, and user manuals.</p>
              </div>

              <div className="p-4 rounded-xl bg-[#191919] border border-[#2A2A2A] space-y-2 text-xs">
                <div className="font-semibold text-[#E5B93F] text-sm">How to initiate a return:</div>
                <p>Contact our WhatsApp support team at <strong>+92 347 6995731</strong> or email <strong>asharabid99@gmail.com</strong> with your Order ID (#TDD-XXXX) and an unboxing photo/video showing the issue. We arrange exchange pickup or process a refund within 3-5 business days upon receiving the parcel at Johar Town, Lahore.</p>
              </div>
            </div>
          )}

          {activeTab === 'privacy' && (
            <div className="space-y-4">
              <h4 className="text-base font-bold text-white">Customer Privacy & Data Protection</h4>
              <p>Your privacy is strictly respected. We collect only the information required to process and fulfill your orders:</p>
              <ul className="list-disc pl-5 space-y-1 text-xs">
                <li>Your name, delivery address, phone number, and email address for courier dispatch and status updates.</li>
                <li>Order history and communication logs for customer service assistance.</li>
                <li>We do NOT sell, rent, or trade your personal data to any external advertising agencies.</li>
                <li>Payment credentials for EasyPaisa, JazzCash, and Cards are processed via encrypted channels and never stored in plain text on public servers.</li>
              </ul>
            </div>
          )}

          {activeTab === 'terms' && (
            <div className="space-y-4">
              <h4 className="text-base font-bold text-white">Terms of Service</h4>
              <p>By accessing and placing orders through <strong>THE DEAL DISTRICT</strong>, you agree to our fair trading terms:</p>
              <ul className="list-disc pl-5 space-y-1 text-xs">
                <li>All prices listed on the store are denominated in Pakistani Rupees (PKR) and include applicable local taxes.</li>
                <li>Orders are verified and queued for dispatch upon payment confirmation via EasyPaisa, JazzCash, or Card.</li>
                <li>Every order is covered by a 7-day replacement checking warranty against manufacturer defects.</li>
              </ul>
            </div>
          )}

          {activeTab === 'faqs' && (
            <div className="space-y-4">
              <h4 className="text-base font-bold text-white">Frequently Asked Questions</h4>
              <div className="space-y-3 text-xs">
                <div className="p-3 rounded-lg bg-[#191919] border border-[#2A2A2A]">
                  <div className="font-semibold text-white mb-1">Q: How do I pay for my order?</div>
                  <p className="text-[#AAA]">You can pay seamlessly at checkout using EasyPaisa, JazzCash, or your Visa/Mastercard/PayPak debit or credit card.</p>
                </div>
                <div className="p-3 rounded-lg bg-[#191919] border border-[#2A2A2A]">
                  <div className="font-semibold text-white mb-1">Q: How do I track my parcel?</div>
                  <p className="text-[#AAA]">Use the "Track Order" link in our header with your Order ID (e.g., TDD-8921) to see live status updates from dispatch to doorstep delivery.</p>
                </div>
                <div className="p-3 rounded-lg bg-[#191919] border border-[#2A2A2A]">
                  <div className="font-semibold text-white mb-1">Q: Are product warranties included?</div>
                  <p className="text-[#AAA]">Every electronic gadget and home appliance includes a 7-day checking and replacement warranty. If anything fails upon arrival, we replace it promptly.</p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-[#242424] bg-[#141414] flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs text-[#888]">
            <PhoneCall className="w-3.5 h-3.5 text-[#E5B93F]" />
            Helpline: +92 347 6995731
          </div>
          <button 
            onClick={onClose}
            className="px-5 py-2 bg-[#E5B93F] text-black font-semibold text-xs rounded-xl hover:bg-[#F5CE62] transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
