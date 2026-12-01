import React, { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, Play, Pause, Volume2, VolumeX, Flame, Star, ShieldCheck, Zap } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

export const HeroBanner = () => {
  const { theme } = useTheme();
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const videoRef = useRef(null);

  // High quality streaming lifestyle/tech ecommerce looping videos
  // Fallback video source from verified CDN
  const videoUrl = "https://assets.mixkit.co/videos/preview/mixkit-hands-of-a-person-unboxing-a-new-smartwatch-42861-large.mp4";
  const posterUrl = "https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&w=1400&q=80";

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  const isLight = theme === 'light';

  return (
    <section className="relative overflow-hidden min-h-[580px] sm:min-h-[660px] flex items-center border-b border-theme transition-colors duration-300">
      
      {/* Video Background Container */}
      <div className="absolute inset-0 w-full h-full overflow-hidden">
        <video
          ref={videoRef}
          autoPlay
          loop
          muted={isMuted}
          playsInline
          poster={posterUrl}
          className="w-full h-full object-cover object-center scale-105 transform motion-safe:animate-subtle-zoom"
        >
          <source src={videoUrl} type="video/mp4" />
          Your browser does not support the video tag.
        </video>

        {/* Dynamic Dark / Light Gradient Overlays for peak legibility */}
        <div 
          className={`absolute inset-0 transition-all duration-300 ${
            isLight 
              ? 'bg-gradient-to-r from-white/95 via-white/85 to-white/60 backdrop-blur-[2px]' 
              : 'bg-gradient-to-r from-[#0B0B0B]/95 via-[#0B0B0B]/85 to-black/60 backdrop-blur-[1px]'
          }`} 
        />
        
        {/* Subtle radial lighting */}
        <div className="absolute -top-32 -left-32 w-96 h-96 bg-[#E5B93F]/15 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute -bottom-32 right-10 w-96 h-96 bg-[#E53935]/10 rounded-full blur-[120px] pointer-events-none" />
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          {/* Left Column: Headlines & Call-to-actions */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            
            {/* Live Video Indicator Badge */}
            <div className={`inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border shadow-sm ${
              isLight 
                ? 'bg-white/90 border-[#E5B93F]/50 text-[#8A6200]' 
                : 'bg-[#181818]/90 border-[#E5B93F]/40 text-[#E5B93F]'
            }`}>
              <span className="flex h-2.5 w-2.5 rounded-full bg-[#E53935] animate-ping" />
              <span className="text-[11px] font-extrabold tracking-wider uppercase font-mono">
                TRENDING NOW • CINEMATIC SHOWCASE
              </span>
              <span className={`text-[11px] font-semibold ${isLight ? 'text-gray-600' : 'text-gray-300'}`}>
                Verified Pakistan Deals
              </span>
            </div>

            {/* Main Headline */}
            <h1 className={`text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-[1.08] ${
              isLight ? 'text-[#0F172A]' : 'text-white'
            }`}>
              THE BIGGEST DEALS.{' '}
              <span className="gold-gradient-text block mt-1">
                THE BEST FINDS.
              </span>
            </h1>

            {/* Subheading */}
            <p className={`text-base sm:text-lg max-w-2xl leading-relaxed ${
              isLight ? 'text-gray-700' : 'text-[#B8B8B8]'
            }`}>
              Discover high-demand smart gadgets, winter fleece, beauty combos, and aesthetic home essentials. Verified authentic quality, express nationwide shipping, and seamless EasyPaisa, JazzCash & Card payments.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
              <Link
                to="/shop?bestseller=true"
                className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-[#E5B93F] via-[#F5CE62] to-[#E5B93F] text-black font-extrabold text-xs sm:text-sm rounded-xl shadow-gold-glow hover:shadow-gold-glow-lg hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2 uppercase tracking-wider"
              >
                SHOP BESTSELLERS
                <ArrowRight className="w-4 h-4 text-black" />
              </Link>
              <Link
                to="/shop"
                className={`w-full sm:w-auto px-8 py-4 font-bold text-xs sm:text-sm rounded-xl border transition-all flex items-center justify-center gap-2 uppercase tracking-wider ${
                  isLight 
                    ? 'bg-white hover:bg-gray-100 text-gray-900 border-gray-300 hover:border-[#E5B93F]' 
                    : 'bg-[#181818]/90 hover:bg-[#222222] text-white border-[#333333] hover:border-[#E5B93F]'
                }`}
              >
                EXPLORE COLLECTIONS
              </Link>
            </div>

            {/* Trust Points (Removed COD, focused on Genuine Quality & Fast Logistics) */}
            <div className={`grid grid-cols-3 gap-3 pt-6 border-t max-w-lg mx-auto lg:mx-0 text-left ${
              isLight ? 'border-gray-200' : 'border-[#222]'
            }`}>
              <div className="space-y-0.5">
                <div className="text-[#E5B93F] font-bold text-sm sm:text-base">50+ Products</div>
                <div className={`text-[11px] ${isLight ? 'text-gray-500' : 'text-[#888]'}`}>Curated catalog</div>
              </div>
              <div className="space-y-0.5">
                <div className={`font-bold text-sm sm:text-base ${isLight ? 'text-gray-900' : 'text-white'}`}>Instant Payment</div>
                <div className={`text-[11px] ${isLight ? 'text-gray-500' : 'text-[#888]'}`}>EasyPaisa, JazzCash & Card</div>
              </div>
              <div className="space-y-0.5">
                <div className="text-[#25D366] font-bold text-sm sm:text-base">7-Day Warranty</div>
                <div className={`text-[11px] ${isLight ? 'text-gray-500' : 'text-[#888]'}`}>Checking guarantee</div>
              </div>
            </div>
          </div>

          {/* Right Column: Floating Hot Products Glassmorphic Cards & Video Controls */}
          <div className="lg:col-span-5 relative space-y-4">
            
            {/* Featured Hot Product Glass Card */}
            <div className={`p-5 rounded-3xl border shadow-2xl backdrop-blur-md transition-all duration-300 relative ${
              isLight 
                ? 'bg-white/90 border-gray-200 shadow-xl' 
                : 'bg-[#141414]/90 border-[#2A2A2A] shadow-luxury'
            }`}>
              
              {/* Badge */}
              <div className="flex items-center justify-between pb-3 border-b border-theme mb-3">
                <div className="flex items-center gap-1.5 text-xs font-bold text-[#E53935] uppercase font-mono">
                  <Flame className="w-4 h-4 fill-[#E53935]" /> Hot Product on Screen
                </div>
                <span className="text-[10px] px-2.5 py-0.5 rounded-full bg-[#E5B93F]/20 text-[#E5B93F] font-bold font-mono">
                  Trending #1
                </span>
              </div>

              {/* Product Info */}
              <div className="flex items-center gap-4">
                <img
                  src="/images/products/s8-ultra-smartwatch-2.jpg"
                  alt="S8 Ultra Smartwatch"
                  className="w-18 h-18 w-[72px] h-[72px] object-contain rounded-xl bg-white p-1 border border-gray-200 shadow-sm"
                />
                <div className="flex-1 min-w-0">
                  <h4 className={`text-sm font-bold truncate ${isLight ? 'text-gray-900' : 'text-white'}`}>
                    S8 Ultra-style Smartwatch
                  </h4>
                  <p className={`text-[11px] truncate ${isLight ? 'text-gray-500' : 'text-gray-400'}`}>
                    2.0" HD IPS Infinite Screen • Bluetooth Calling
                  </p>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-base font-black text-[#E5B93F]">
                      Rs. 2,000
                    </span>
                    <span className="text-[10px] text-[#25D366] font-semibold flex items-center gap-0.5">
                      <Zap className="w-3 h-3" /> Ready to Dispatch
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-3 pt-3 border-t border-theme flex items-center justify-between">
                <Link
                  to="/product/prod-1"
                  className="text-xs font-bold text-[#E5B93F] hover:underline flex items-center gap-1"
                >
                  View Details & Order <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <span className={`text-[10px] ${isLight ? 'text-gray-500' : 'text-gray-400'}`}>
                  EasyPaisa / JazzCash / Card
                </span>
              </div>
            </div>

            {/* Secondary 2 Mini Hot Products Cards */}
            <div className="grid grid-cols-2 gap-3">
              <Link
                to="/product/prod-2"
                className={`p-3 rounded-2xl border transition-all group ${
                  isLight 
                    ? 'bg-white/85 border-gray-200 hover:border-[#E5B93F]' 
                    : 'bg-[#141414]/85 border-[#2A2A2A] hover:border-[#E5B93F]'
                }`}
              >
                <div className="text-[10px] font-bold text-[#E53935] uppercase mb-1">Hot Audio</div>
                <div className={`text-xs font-bold truncate group-hover:text-[#E5B93F] transition-colors ${
                  isLight ? 'text-gray-900' : 'text-white'
                }`}>
                  TWS Wireless Earbuds
                </div>
                <div className="text-xs font-black text-[#E5B93F] mt-0.5">Rs. 1,299</div>
              </Link>

              <Link
                to="/product/prod-43"
                className={`p-3 rounded-2xl border transition-all group ${
                  isLight 
                    ? 'bg-white/85 border-gray-200 hover:border-[#E5B93F]' 
                    : 'bg-[#141414]/85 border-[#2A2A2A] hover:border-[#E5B93F]'
                }`}
              >
                <div className="text-[10px] font-bold text-[#E5B93F] uppercase mb-1">Trending Gift</div>
                <div className={`text-xs font-bold truncate group-hover:text-[#E5B93F] transition-colors ${
                  isLight ? 'text-gray-900' : 'text-white'
                }`}>
                  Crystal-Style Gift Lamp
                </div>
                <div className="text-xs font-black text-[#E5B93F] mt-0.5">Rs. 949</div>
              </Link>
            </div>

            {/* Video Controls (Play/Pause, Sound) */}
            <div className="flex items-center justify-end gap-2 pt-1">
              <button
                onClick={togglePlay}
                className={`p-2 rounded-full border text-xs flex items-center gap-1.5 transition-colors ${
                  isLight 
                    ? 'bg-white/90 border-gray-300 text-gray-700 hover:text-black' 
                    : 'bg-black/60 border-white/20 text-gray-300 hover:text-white'
                }`}
                title={isPlaying ? "Pause Video" : "Play Video"}
              >
                {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                <span className="text-[10px] font-semibold">{isPlaying ? 'Pause' : 'Play'}</span>
              </button>

              <button
                onClick={toggleMute}
                className={`p-2 rounded-full border text-xs flex items-center gap-1.5 transition-colors ${
                  isLight 
                    ? 'bg-white/90 border-gray-300 text-gray-700 hover:text-black' 
                    : 'bg-black/60 border-white/20 text-gray-300 hover:text-white'
                }`}
                title={isMuted ? "Unmute Video" : "Mute Video"}
              >
                {isMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
                <span className="text-[10px] font-semibold">{isMuted ? 'Muted' : 'Sound On'}</span>
              </button>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
