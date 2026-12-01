import React, { useState } from 'react';
import SEO from '../components/SEO';
import { 
  Phone, 
  Mail, 
  MapPin, 
  MessageCircle, 
  Clock, 
  Send, 
  CheckCircle2, 
  ShieldCheck 
} from 'lucide-react';

export const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    subject: 'Order Inquiry',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const whatsappMessage = encodeURIComponent("Hello THE DEAL DISTRICT team, I would like to make an inquiry regarding your products/orders.");

  return (
    <div className="min-h-screen bg-[#0B0B0B] py-12 text-white">
      <SEO 
        title="Contact Us & Official Support | THE DEAL DISTRICT"
        description="Get in touch with THE DEAL DISTRICT team. Direct WhatsApp assistance (+92 347 6995731), email support (asharabid99@gmail.com), and order resolution based in Johar Town, Lahore."
        canonical="https://thedealdistrict.pk/contact"
        schemas={[
          {
            "@type": "ContactPage",
            "name": "Contact THE DEAL DISTRICT",
            "url": "https://thedealdistrict.pk/contact"
          }
        ]}
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Title */}
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <div className="text-xs font-bold text-[#E5B93F] uppercase tracking-widest font-mono">
            Always At Your Service
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Contact Customer Support
          </h1>
          <p className="text-xs sm:text-sm text-[#888]">
            Questions about product specifications, order verification, or delivery status across Pakistan? Our dedicated helpline team is ready to help.
          </p>
        </div>

        {/* Contact Info Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="p-6 rounded-2xl bg-[#141414] border border-[#252525] space-y-3">
            <div className="w-10 h-10 rounded-xl bg-[#E5B93F]/10 text-[#E5B93F] flex items-center justify-center">
              <Phone className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-sm text-white">Direct Phone Helpline</h3>
            <p className="text-xs text-[#888]">Call our agent directly for urgent inquiries.</p>
            <a href="tel:+923476995731" className="text-xs font-bold text-[#E5B93F] hover:underline block">
              +92 347 6995731
            </a>
          </div>

          <div className="p-6 rounded-2xl bg-[#141414] border border-[#252525] space-y-3">
            <div className="w-10 h-10 rounded-xl bg-[#25D366]/10 text-[#25D366] flex items-center justify-center">
              <MessageCircle className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-sm text-white">Official WhatsApp</h3>
            <p className="text-xs text-[#888]">Fastest response for tracking & receipts.</p>
            <a 
              href={`https://wa.me/923476995731?text=${whatsappMessage}`} 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-xs font-bold text-[#25D366] hover:underline block"
            >
              Chat on WhatsApp (+92 347 6995731) →
            </a>
          </div>

          <div className="p-6 rounded-2xl bg-[#141414] border border-[#252525] space-y-3">
            <div className="w-10 h-10 rounded-xl bg-[#E5B93F]/10 text-[#E5B93F] flex items-center justify-center">
              <Mail className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-sm text-white">Email Inquiries</h3>
            <p className="text-xs text-[#888]">For corporate orders and supplier proposals.</p>
            <a href="mailto:asharabid99@gmail.com" className="text-xs font-bold text-[#E5B93F] hover:underline block">
              asharabid99@gmail.com
            </a>
          </div>

          <div className="p-6 rounded-2xl bg-[#141414] border border-[#252525] space-y-3">
            <div className="w-10 h-10 rounded-xl bg-[#E5B93F]/10 text-[#E5B93F] flex items-center justify-center">
              <Clock className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-sm text-white">Working Hours</h3>
            <p className="text-xs text-[#888]">Monday through Saturday</p>
            <div className="text-xs font-bold text-white">
              9:00 AM — 9:00 PM (PKT)
            </div>
          </div>
        </div>

        {/* Form and Hub Location */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 bg-[#121212] p-6 sm:p-10 rounded-3xl border border-[#222]">
          
          {/* Form */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <h2 className="text-xl font-bold text-white">Send Us a Direct Message</h2>
              <p className="text-xs text-[#888] mt-1">We typically reply within 2–4 hours during standard operational hours.</p>
            </div>

            {submitted ? (
              <div className="p-6 rounded-2xl bg-[#25D366]/15 border border-[#25D366]/30 text-center space-y-2">
                <CheckCircle2 className="w-8 h-8 text-[#25D366] mx-auto" />
                <h4 className="font-bold text-white text-sm">Message Sent Successfully!</h4>
                <p className="text-xs text-[#CCC]">
                  Our representative will contact you via WhatsApp or Email shortly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 text-xs">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-semibold text-[#BBB] mb-1">Your Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Bilal Farooq"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-[#1A1A1A] border border-[#333] rounded-xl px-3.5 py-2.5 text-white placeholder-[#666] focus:outline-none focus:border-[#E5B93F]"
                    />
                  </div>

                  <div>
                    <label className="block font-semibold text-[#BBB] mb-1">Phone Number *</label>
                    <input
                      type="tel"
                      required
                      placeholder="e.g. 0347 6995731"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full bg-[#1A1A1A] border border-[#333] rounded-xl px-3.5 py-2.5 text-white placeholder-[#666] focus:outline-none focus:border-[#E5B93F]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-semibold text-[#BBB] mb-1">Email Address</label>
                  <input
                    type="email"
                    placeholder="e.g. yourname@gmail.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-[#1A1A1A] border border-[#333] rounded-xl px-3.5 py-2.5 text-white placeholder-[#666] focus:outline-none focus:border-[#E5B93F]"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-[#BBB] mb-1">Subject</label>
                  <select
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full bg-[#1A1A1A] border border-[#333] rounded-xl px-3.5 py-2.5 text-white focus:outline-none focus:border-[#E5B93F]"
                  >
                    <option value="Order Inquiry">Order Inquiry & Tracking</option>
                    <option value="Payment Inquiry">EasyPaisa / JazzCash / Card Verification</option>
                    <option value="Product Details">Product Specification Question</option>
                    <option value="Exchange/Warranty">7-Day Warranty / Replacement</option>
                    <option value="Wholesale">Wholesale & Bulk Inquiries</option>
                  </select>
                </div>

                <div>
                  <label className="block font-semibold text-[#BBB] mb-1">Your Message *</label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Write your question, transaction ID, or order number here..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full bg-[#1A1A1A] border border-[#333] rounded-xl px-3.5 py-2.5 text-white placeholder-[#666] focus:outline-none focus:border-[#E5B93F]"
                  />
                </div>

                <button
                  type="submit"
                  className="px-8 py-3 bg-[#E5B93F] hover:bg-[#F5CE62] text-black font-extrabold rounded-xl shadow-gold-glow flex items-center gap-2 uppercase tracking-wider transition-all"
                >
                  <Send className="w-4 h-4 text-black" />
                  Send Message
                </button>
              </form>
            )}
          </div>

          {/* Fulfillment Hub & Pakistan details */}
          <div className="lg:col-span-5 p-6 rounded-2xl bg-[#161616] border border-[#262626] space-y-4">
            <h3 className="font-bold text-white text-base">Fulfillment Logistics Center</h3>
            <p className="text-xs text-[#888] leading-relaxed">
              Our centralized logistics hub operates from Johar Town, Lahore. We process and dispatch priority shipments via TCS, Leopards, and Trax couriers to all provinces across Pakistan.
            </p>

            <div className="space-y-3 pt-2 text-xs text-[#AAA]">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#E5B93F] shrink-0 mt-0.5" />
                <span>Johar Town, Lahore, Pakistan</span>
              </div>
              <div className="flex items-center gap-2.5">
                <ShieldCheck className="w-4 h-4 text-[#25D366] shrink-0" />
                <span>Official Registered Ecommerce Store</span>
              </div>
            </div>

            <div className="pt-4 border-t border-[#252525]">
              <a
                href={`https://wa.me/923476995731?text=${whatsappMessage}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 bg-[#25D366] hover:bg-[#20ba5a] text-white font-bold rounded-xl flex items-center justify-center gap-2 transition-colors text-xs"
              >
                <MessageCircle className="w-4 h-4" />
                Direct WhatsApp Hotline (+92 347 6995731)
              </a>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
