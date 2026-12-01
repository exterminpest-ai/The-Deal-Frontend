import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { CartProvider, useCart } from './context/CartContext';
import { WishlistProvider } from './context/WishlistContext';
import { ThemeProvider, useTheme } from './context/ThemeContext';

import { AnnouncementBar } from './components/AnnouncementBar';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { CartDrawer } from './components/CartDrawer';
import { ShippingInfoModal } from './components/ShippingInfoModal';
import { PolicyModal } from './components/PolicyModal';
import { WhatsAppButton } from './components/WhatsAppButton';

import { HomePage } from './pages/HomePage';
import { ShopPage } from './pages/ShopPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { CartPage } from './pages/CartPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { OrderConfirmationPage } from './pages/OrderConfirmationPage';
import { TrackOrderPage } from './pages/TrackOrderPage';
import { WishlistPage } from './pages/WishlistPage';
import { ContactPage } from './pages/ContactPage';
import { AdminPage } from './pages/AdminPage';

// Toast Notification component
const ToastNotification = () => {
  const { toastMessage } = useCart();
  if (!toastMessage) return null;

  return (
    <div className="fixed bottom-20 left-1/2 -translate-x-1/2 z-50 bg-[#1A1A1A] text-white border border-[#E5B93F]/40 shadow-gold-glow px-5 py-3 rounded-2xl text-xs font-semibold flex items-center gap-2 animate-bounce">
      <span className="w-2 h-2 rounded-full bg-[#E5B93F]" />
      <span>{toastMessage}</span>
    </div>
  );
};

// Scroll to top on route change
const ScrollToTop = () => {
  const { pathname } = useLocation();
  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const AppContent = () => {
  const [shippingModalOpen, setShippingModalOpen] = useState(false);
  const [policyModalOpen, setPolicyModalOpen] = useState(false);
  const [policyTab, setPolicyTab] = useState('shipping');
  const location = useLocation();
  const { theme } = useTheme();

  const isAdminRoute = location.pathname.startsWith('/admin');

  const handleOpenPolicy = (tab = 'shipping') => {
    setPolicyTab(tab);
    setPolicyModalOpen(true);
  };

  return (
    <div className={`min-h-screen flex flex-col transition-colors duration-300 ${
      theme === 'light' ? 'bg-[#F8F9FA] text-[#0F172A]' : 'bg-[#0B0B0B] text-white'
    }`}>
      <ScrollToTop />
      
      {/* Show Announcement Bar & Header only on storefront (hide top bars in admin) */}
      {!isAdminRoute && (
        <>
          <AnnouncementBar onOpenShippingInfo={() => setShippingModalOpen(true)} />
          <Header />
        </>
      )}

      {/* Main Pages Content */}
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/shop" element={<ShopPage />} />
          <Route path="/product/:identifier" element={<ProductDetailPage />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route path="/order-confirmation/:id" element={<OrderConfirmationPage />} />
          <Route path="/track" element={<TrackOrderPage />} />
          <Route path="/wishlist" element={<WishlistPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/admin" element={<AdminPage />} />
          <Route path="*" element={<HomePage />} />
        </Routes>
      </main>

      {/* Global Modals & Drawers */}
      <CartDrawer />
      <ShippingInfoModal 
        isOpen={shippingModalOpen} 
        onClose={() => setShippingModalOpen(false)} 
      />
      <PolicyModal 
        isOpen={policyModalOpen} 
        onClose={() => setPolicyModalOpen(false)} 
        initialTab={policyTab}
      />
      <ToastNotification />

      {/* Storefront Footer & Floating WhatsApp */}
      {!isAdminRoute && (
        <>
          <Footer onOpenPolicy={handleOpenPolicy} />
          <WhatsAppButton />
        </>
      )}
    </div>
  );
};

export default function App() {
  return (
    <BrowserRouter>
      <ThemeProvider>
        <CartProvider>
          <WishlistProvider>
            <AppContent />
          </WishlistProvider>
        </CartProvider>
      </ThemeProvider>
    </BrowserRouter>
  );
}
