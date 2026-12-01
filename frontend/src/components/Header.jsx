import React, { useState, useEffect, useRef } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { 
  Search, 
  ShoppingBag, 
  Heart, 
  Menu, 
  X, 
  Sparkles, 
  Package,
  Sun,
  Moon
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useTheme } from '../context/ThemeContext';

export const Header = () => {
  const { totalCount, setIsCartOpen } = useCart();
  const { wishlistCount } = useWishlist();
  const { theme, toggleTheme } = useTheme();

  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);
  const [showSearchDropdown, setShowSearchDropdown] = useState(false);
  const searchRef = useRef(null);
  const navigate = useNavigate();

  const isLight = theme === 'light';

  // Sticky scroll listener
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Debounced search
  useEffect(() => {
    if (!searchQuery.trim() || searchQuery.length < 2) {
      setSearchResults([]);
      setShowSearchDropdown(false);
      return;
    }

    const timer = setTimeout(async () => {
      setIsSearching(true);
      try {
        const res = await fetch(`/api/products?search=${encodeURIComponent(searchQuery)}`);
        const data = await res.json();
        setSearchResults(data.slice(0, 5));
        setShowSearchDropdown(true);
      } catch (err) {
        console.error(err);
      } finally {
        setIsSearching(false);
      }
    }, 250);

    return () => clearTimeout(timer);
  }, [searchQuery]);

  // Click outside search dropdown
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (searchRef.current && !searchRef.current.contains(e.target)) {
        setShowSearchDropdown(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    setShowSearchDropdown(false);
    navigate(`/shop?search=${encodeURIComponent(searchQuery.trim())}`);
  };

  const navLinks = [
    { label: 'Home', path: '/' },
    { label: 'Shop All', path: '/shop' },
    { label: 'Electronics', path: '/shop?category=electronics' },
    { label: 'Fashion', path: '/shop?category=fashion' },
    { label: 'Beauty', path: '/shop?category=beauty' },
    { label: 'Home & Kitchen', path: '/shop?category=home-kitchen' },
    { label: 'Toys & Gifts', path: '/shop?category=toys-gifts' },
    { label: 'Christmas Collection', path: '/shop?collection=christmas', highlight: true },
    { label: 'Contact Us', path: '/contact' },
  ];

  return (
    <header className={`sticky top-0 z-40 w-full transition-all duration-300 ${
      isLight
        ? isScrolled 
          ? 'bg-white/95 backdrop-blur-md shadow-md border-b border-gray-200 py-2.5 text-gray-900' 
          : 'bg-white border-b border-gray-200 py-3.5 text-gray-900'
        : isScrolled 
          ? 'bg-[#0B0B0B]/95 backdrop-blur-md shadow-2xl border-b border-[#242424] py-2.5 text-white' 
          : 'bg-[#0B0B0B] border-b border-[#1F1F1F] py-3.5 text-white'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Header Bar */}
        <div className="flex items-center justify-between gap-4">
          
          {/* Mobile menu button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className={`lg:hidden p-2 transition-colors ${isLight ? 'text-gray-700 hover:text-black' : 'text-[#CCC] hover:text-[#E5B93F]'}`}
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>

          {/* Brand Logo */}
          <Link to="/" className="flex items-center gap-2.5 group">
            <div className="w-11 h-11 rounded-xl bg-white p-0.5 flex items-center justify-center shadow-gold-glow group-hover:scale-105 transition-transform overflow-hidden shrink-0 border border-[#E5B93F]/30">
              <img src="/logo.png" alt="THE DEAL DISTRICT Logo" className="w-full h-full object-contain" />
            </div>
            <div>
              <div className="flex items-center gap-1">
                <span className={`font-extrabold text-base tracking-wider uppercase font-sans ${isLight ? 'text-gray-950' : 'text-white'}`}>
                  The Deal <span className="text-[#E5B93F]">District</span>
                </span>
              </div>
              <span className={`block text-[9px] uppercase tracking-[0.2em] font-medium ${isLight ? 'text-gray-500' : 'text-[#A0A0A0]'}`}>
                Big Deals. Better Living.
              </span>
            </div>
          </Link>

          {/* Search Bar (Desktop) */}
          <div ref={searchRef} className="hidden md:block flex-1 max-w-md relative mx-4">
            <form onSubmit={handleSearchSubmit} className="relative">
              <input
                type="text"
                placeholder="Search smartwatch, hoodies, blenders, gifts in PKR..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onFocus={() => {
                  if (searchResults.length > 0) setShowSearchDropdown(true);
                }}
                className={`w-full rounded-full py-2 pl-10 pr-10 text-xs focus:outline-none focus:border-[#E5B93F] focus:ring-1 focus:ring-[#E5B93F] transition-all border ${
                  isLight 
                    ? 'bg-gray-100 border-gray-300 text-gray-900 placeholder-gray-500' 
                    : 'bg-[#181818] border-[#2E2E2E] text-white placeholder-[#777]'
                }`}
              />
              <Search className={`absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 ${isLight ? 'text-gray-400' : 'text-[#777]'}`} />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className={`absolute right-3.5 top-1/2 -translate-y-1/2 ${isLight ? 'text-gray-400 hover:text-black' : 'text-[#777] hover:text-white'}`}
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </form>

            {/* Instant Search Results Dropdown */}
            {showSearchDropdown && searchResults.length > 0 && (
              <div className={`absolute left-0 right-0 top-full mt-2 rounded-2xl shadow-2xl p-2 z-50 overflow-hidden border ${
                isLight ? 'bg-white border-gray-200' : 'bg-[#161616] border-[#2E2E2E]'
              }`}>
                <div className={`text-[10px] uppercase font-bold px-3 py-1 tracking-wider ${isLight ? 'text-gray-500' : 'text-[#777]'}`}>
                  Quick Results
                </div>
                {searchResults.map((product) => (
                  <Link
                    key={product.id}
                    to={`/product/${product.id}`}
                    onClick={() => {
                      setShowSearchDropdown(false);
                      setSearchQuery('');
                    }}
                    className={`flex items-center gap-3 p-2 rounded-xl transition-colors ${
                      isLight ? 'hover:bg-gray-100' : 'hover:bg-[#222]'
                    }`}
                  >
                    <img 
                      src={product.images[0]} 
                      alt={product.name}
                      className="w-10 h-10 object-cover rounded-lg bg-white p-0.5 border border-gray-200" 
                    />
                    <div className="flex-1 min-w-0">
                      <div className={`text-xs font-medium truncate ${isLight ? 'text-gray-900' : 'text-white'}`}>{product.name}</div>
                      <div className="text-[11px] font-bold text-[#E5B93F]">Rs. {product.price.toLocaleString()}</div>
                    </div>
                  </Link>
                ))}
                <button
                  onClick={handleSearchSubmit}
                  className={`w-full mt-1 py-1.5 text-center text-xs text-[#E5B93F] rounded-lg font-semibold transition-colors ${
                    isLight ? 'hover:bg-gray-100' : 'hover:bg-[#222]'
                  }`}
                >
                  View all results for "{searchQuery}" →
                </button>
              </div>
            )}
          </div>

          {/* Action Icons */}
          <div className="flex items-center gap-2 sm:gap-3">
            
            {/* THEME TOGGLE BUTTON (WHITE / BLACK) */}
            <button
              onClick={toggleTheme}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold transition-all border ${
                isLight
                  ? 'bg-gray-100 hover:bg-gray-200 border-gray-300 text-gray-800'
                  : 'bg-[#181818] hover:bg-[#222222] border-[#333333] text-[#E5B93F]'
              }`}
              title={`Switch to ${isLight ? 'Black' : 'White'} theme`}
              aria-label="Toggle Light and Dark Theme"
            >
              {isLight ? (
                <>
                  <Moon className="w-4 h-4 text-gray-800" />
                  <span className="hidden sm:inline">Dark</span>
                </>
              ) : (
                <>
                  <Sun className="w-4 h-4 text-[#E5B93F]" />
                  <span className="hidden sm:inline">Light</span>
                </>
              )}
            </button>

            {/* Track Order shortcut */}
            <Link
              to="/track"
              className={`hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold transition-colors border ${
                isLight
                  ? 'text-gray-700 hover:text-black hover:bg-gray-100 border-transparent hover:border-gray-200'
                  : 'text-[#CCC] hover:text-[#E5B93F] hover:bg-[#1A1A1A] border-transparent hover:border-[#333]'
              }`}
              title="Track Your Order"
            >
              <Package className="w-3.5 h-3.5 text-[#E5B93F]" />
              <span className="hidden xl:inline">Track Order</span>
            </Link>

            {/* Wishlist */}
            <Link
              to="/wishlist"
              className={`relative p-2.5 rounded-full transition-colors ${
                isLight ? 'text-gray-700 hover:text-black hover:bg-gray-100' : 'text-[#CCC] hover:text-white hover:bg-[#1A1A1A]'
              }`}
              aria-label="Wishlist"
            >
              <Heart className="w-5 h-5" />
              {wishlistCount > 0 && (
                <span className="absolute top-1 right-1 w-4 h-4 bg-[#E53935] text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                  {wishlistCount}
                </span>
              )}
            </Link>

            {/* Shopping Bag Button */}
            <button
              onClick={() => setIsCartOpen(true)}
              className={`relative flex items-center gap-2 px-3 py-2 rounded-full border transition-all group ${
                isLight 
                  ? 'bg-gray-900 text-white hover:bg-black border-transparent' 
                  : 'bg-[#181818] border-[#2A2A2A] hover:border-[#E5B93F] text-white'
              }`}
              aria-label="Open Shopping Bag"
            >
              <ShoppingBag className="w-5 h-5 text-[#E5B93F] group-hover:scale-110 transition-transform" />
              <span className="hidden sm:inline text-xs font-semibold">Bag</span>
              {totalCount > 0 && (
                <span className="w-5 h-5 bg-[#E5B93F] text-black text-xs font-bold rounded-full flex items-center justify-center">
                  {totalCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Mobile Search input */}
        <div className="md:hidden mt-3">
          <form onSubmit={handleSearchSubmit} className="relative">
            <input
              type="text"
              placeholder="Search products in PKR..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className={`w-full rounded-xl py-2 pl-9 pr-8 text-xs focus:outline-none focus:border-[#E5B93F] border ${
                isLight 
                  ? 'bg-gray-100 border-gray-300 text-gray-900 placeholder-gray-500' 
                  : 'bg-[#161616] border-[#2E2E2E] text-white placeholder-[#777]'
              }`}
            />
            <Search className={`absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 ${isLight ? 'text-gray-400' : 'text-[#777]'}`} />
          </form>
        </div>

        {/* Navigation Bar (Desktop) */}
        <nav className={`hidden lg:flex items-center justify-start gap-1 mt-3 pt-2.5 border-t overflow-x-auto scrollbar-none ${
          isLight ? 'border-gray-200' : 'border-[#1C1C1C]'
        }`}>
          {navLinks.map((link) => (
            <NavLink
              key={link.label}
              to={link.path}
              className={({ isActive }) => `px-3 py-1.5 text-xs font-medium rounded-lg transition-all whitespace-nowrap flex items-center gap-1.5 ${
                link.highlight 
                  ? 'text-[#E5B93F] font-bold hover:bg-[#E5B93F]/10' 
                  : isActive && link.path === window.location.pathname
                    ? isLight ? 'text-black font-semibold bg-gray-200' : 'text-white font-semibold bg-[#1C1C1C]'
                    : isLight ? 'text-gray-600 hover:text-black hover:bg-gray-100' : 'text-[#AAAAAA] hover:text-white hover:bg-[#161616]'
              }`}
            >
              {link.highlight && <Sparkles className="w-3 h-3 text-[#E5B93F]" />}
              {link.label}
            </NavLink>
          ))}
        </nav>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 z-50 bg-black/80 backdrop-blur-sm">
          <div className={`fixed inset-y-0 left-0 w-4/5 max-w-sm border-r p-6 flex flex-col justify-between ${
            isLight ? 'bg-white text-gray-900 border-gray-200' : 'bg-[#121212] text-white border-[#262626]'
          }`}>
            <div>
              <div className="flex items-center justify-between pb-6 border-b border-theme">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-lg bg-white p-0.5 flex items-center justify-center overflow-hidden border border-[#E5B93F]/30">
                    <img src="/logo.png" alt="THE DEAL DISTRICT" className="w-full h-full object-contain" />
                  </div>
                  <span className="font-bold text-sm">THE DEAL DISTRICT</span>
                </div>
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-1.5 text-[#888] hover:text-current"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Theme switcher inside mobile drawer */}
              <div className="py-3 border-b border-theme flex items-center justify-between">
                <span className="text-xs font-semibold">Store Theme:</span>
                <button
                  onClick={toggleTheme}
                  className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border ${
                    isLight ? 'bg-gray-100 text-gray-900 border-gray-300' : 'bg-[#1E1E1E] text-[#E5B93F] border-[#333]'
                  }`}
                >
                  {isLight ? <Moon className="w-3.5 h-3.5" /> : <Sun className="w-3.5 h-3.5" />}
                  <span>{isLight ? 'Switch to Dark' : 'Switch to White'}</span>
                </button>
              </div>

              <div className="py-4 space-y-1">
                {navLinks.map((link) => (
                  <Link
                    key={link.label}
                    to={link.path}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`flex items-center gap-2 px-3 py-2.5 rounded-xl text-sm font-medium ${
                      link.highlight 
                        ? 'text-[#E5B93F] font-bold bg-[#E5B93F]/10' 
                        : isLight ? 'text-gray-700 hover:text-black hover:bg-gray-100' : 'text-[#DDD] hover:text-white hover:bg-[#1C1C1C]'
                    }`}
                  >
                    {link.highlight && <Sparkles className="w-4 h-4 text-[#E5B93F]" />}
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-theme space-y-2">
              <Link
                to="/track"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-2 px-3 py-2 text-xs text-[#E5B93F]"
              >
                <Package className="w-4 h-4 text-[#E5B93F]" />
                Track Order Status
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
