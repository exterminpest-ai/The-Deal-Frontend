import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import SEO from '../components/SEO';
import { 
  Heart, 
  ShoppingBag, 
  ArrowLeft, 
  Truck, 
  ShieldCheck, 
  RefreshCw, 
  Star, 
  Check, 
  Plus, 
  Minus, 
  Share2, 
  MapPin, 
  Clock,
  Sparkles,
  Zap,
  ZoomIn,
  Building2
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useTheme } from '../context/ThemeContext';
import { ProductCard } from '../components/ProductCard';

export const ProductDetailPage = () => {
  const { identifier } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();
  const { theme } = useTheme();
  const isLight = theme === 'light';

  const [product, setProduct] = useState(null);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [recentlyViewed, setRecentlyViewed] = useState([]);
  const [loading, setLoading] = useState(true);

  // Interaction states
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [isZoomed, setIsZoomed] = useState(false);
  const [selectedColor, setSelectedColor] = useState(null);
  const [selectedSize, setSelectedSize] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('specs');
  const [copiedLink, setCopiedLink] = useState(false);

  useEffect(() => {
    const fetchProduct = async () => {
      setLoading(true);
      try {
        const res = await fetch(`/api/products/${identifier}`);
        if (!res.ok) throw new Error("Product not found");
        const data = await res.json();
        setProduct(data);
        setSelectedImageIndex(0);
        setSelectedColor(data.colors?.[0] || null);
        setSelectedSize(data.sizes?.[0] || null);
        setQuantity(1);

        // Fetch related products in the same category
        const relRes = await fetch(`/api/products?category=${data.category}`);
        const relData = await relRes.json();
        setRelatedProducts(relData.filter(p => p.id !== data.id).slice(0, 4));

        // Save to Recently Viewed
        try {
          const recents = JSON.parse(localStorage.getItem('tbf_recent') || '[]');
          const filtered = [data, ...recents.filter(p => p.id !== data.id)].slice(0, 6);
          localStorage.setItem('tbf_recent', JSON.stringify(filtered));
          setRecentlyViewed(filtered.filter(p => p.id !== data.id).slice(0, 4));
        } catch (e) {
          console.error(e);
        }

      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
    window.scrollTo(0, 0);
  }, [identifier]);

  if (loading) {
    return (
      <div className={`min-h-screen flex items-center justify-center py-24 ${isLight ? 'bg-gray-50 text-gray-900' : 'bg-[#0B0B0B] text-white'}`}>
        <div className="text-center space-y-3">
          <div className="w-12 h-12 border-2 border-[#E5B93F] border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="text-xs text-gray-400">Loading product specifications...</p>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className={`min-h-screen flex flex-col items-center justify-center py-24 text-center px-4 ${isLight ? 'bg-gray-50 text-gray-900' : 'bg-[#0B0B0B] text-white'}`}>
        <h2 className="text-2xl font-bold mb-2">Product Not Found</h2>
        <p className="text-xs text-gray-400 mb-6">The item you are looking for may have been moved or updated.</p>
        <Link to="/shop" className="px-6 py-2.5 bg-[#E5B93F] text-black font-semibold text-xs rounded-xl">
          Back to Shop Catalog
        </Link>
      </div>
    );
  }

  const isFavorited = isInWishlist(product.id);
  const isOutOfStock = product.stock === 0;

  const handleAddToCart = () => {
    if (isOutOfStock) return;
    addToCart(product, quantity, selectedColor, selectedSize);
  };

  const handleBuyNow = () => {
    if (isOutOfStock) return;
    addToCart(product, quantity, selectedColor, selectedSize);
    navigate('/checkout');
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: product.name,
        text: `Check out ${product.name} on THE DEAL DISTRICT for Rs. ${product.price}!`,
        url: window.location.href,
      }).catch(() => {});
    } else {
      navigator.clipboard.writeText(window.location.href);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    }
  };

  // Schemas for Rich Search Snippets
  const productSchema = product ? {
    "@type": "Product",
    "name": product.name,
    "image": product.images || [product.image],
    "description": product.description || product.name,
    "sku": product.id,
    "mpn": product.id,
    "brand": {
      "@type": "Brand",
      "name": "THE DEAL DISTRICT"
    },
    "offers": {
      "@type": "Offer",
      "url": `https://thedealdistrict.pk/product/${product.id}`,
      "priceCurrency": "PKR",
      "price": product.price,
      "priceValidUntil": "2027-12-31",
      "itemCondition": "https://schema.org/NewCondition",
      "availability": product.inStock ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
      "seller": {
        "@type": "Organization",
        "name": "THE DEAL DISTRICT"
      }
    },
    ...(product.rating ? {
      "aggregateRating": {
        "@type": "AggregateRating",
        "ratingValue": product.rating,
        "reviewCount": product.reviewCount || 5,
        "bestRating": "5",
        "worstRating": "1"
      }
    } : {})
  } : null;

  const breadcrumbSchema = product ? {
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": "https://thedealdistrict.pk/"
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": product.category,
        "item": `https://thedealdistrict.pk/shop?category=${product.category}`
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": product.name,
        "item": `https://thedealdistrict.pk/product/${product.id}`
      }
    ]
  } : null;

  return (
    <div className={`min-h-screen py-8 transition-colors duration-300 ${
      isLight ? 'bg-gray-50 text-gray-900' : 'bg-[#0B0B0B] text-white'
    }`}>
      {product && (
        <SEO 
          title={`${product.name} — Rs. ${product.price?.toLocaleString()} | THE DEAL DISTRICT`}
          description={`Order ${product.name} for Rs. ${product.price?.toLocaleString()} online in Pakistan. Pay with EasyPaisa, JazzCash & Card with swift nationwide delivery.`}
          canonical={`https://thedealdistrict.pk/product/${product.id}`}
          ogImage={product.image || product.images?.[0]}
          schemas={[productSchema, breadcrumbSchema].filter(Boolean)}
        />
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Breadcrumb Navigation */}
        <div className="flex items-center gap-2 text-xs text-gray-400 mb-6 overflow-x-auto scrollbar-none font-mono">
          <Link to="/" className="hover:text-current transition-colors">Home</Link>
          <span>/</span>
          <Link to={`/shop?category=${product.category}`} className="hover:text-current transition-colors capitalize">
            {product.category.replace('-', ' ')}
          </Link>
          <span>/</span>
          <span className="font-semibold truncate max-w-xs">{product.name}</span>
        </div>

        {/* Main Product Layout */}
        <div className={`grid grid-cols-1 lg:grid-cols-12 gap-10 p-6 sm:p-8 rounded-3xl border ${
          isLight ? 'bg-white border-gray-200 shadow-sm' : 'bg-[#121212] border-[#222]'
        }`}>
          
          {/* Left Column: Image Gallery with Zoom */}
          <div className="lg:col-span-7 space-y-4">
            <div 
              className={`relative aspect-square w-full rounded-2xl overflow-hidden bg-white p-6 cursor-zoom-in transition-all border ${
                isLight ? 'border-gray-200' : 'border-transparent'
              } ${isZoomed ? 'scale-105 shadow-2xl z-20' : ''}`}
              onClick={() => setIsZoomed(!isZoomed)}
            >
              <img
                src={product.images?.[selectedImageIndex] || product.images?.[0]}
                alt={product.name}
                className="w-full h-full object-contain transition-transform duration-300"
              />

              <div className="absolute top-4 right-4 p-2 rounded-full bg-black/60 text-white backdrop-blur-sm pointer-events-none text-xs flex items-center gap-1">
                <ZoomIn className="w-3.5 h-3.5" />
                <span className="text-[10px] hidden sm:inline">{isZoomed ? 'Close Zoom' : 'Zoom'}</span>
              </div>

              {product.isBlackFridayPick && (
                <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#E53935] text-white text-[10px] font-black uppercase tracking-wider shadow">
                  Deal District Exclusive
                </div>
              )}
            </div>

            {/* Thumbnail Selectors */}
            {product.images && product.images.length > 1 && (
              <div className="flex items-center gap-3 overflow-x-auto pb-2 scrollbar-none">
                {product.images.map((imgUrl, idx) => (
                  <button
                    key={idx}
                    onClick={() => {
                      setSelectedImageIndex(idx);
                      setIsZoomed(false);
                    }}
                    className={`relative w-20 h-20 rounded-xl overflow-hidden bg-white p-1 shrink-0 border-2 transition-all ${
                      selectedImageIndex === idx 
                        ? 'border-[#E5B93F] ring-2 ring-[#E5B93F]/30 scale-105' 
                        : 'border-gray-200 opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img src={imgUrl} alt={`Thumbnail ${idx + 1}`} className="w-full h-full object-contain" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right Column: Purchasing & Specifications */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Title & SKU */}
            <div className={`space-y-1.5 border-b pb-4 ${isLight ? 'border-gray-200' : 'border-[#222]'}`}>
              <div className="flex items-center justify-between text-xs text-gray-500 font-mono">
                <span>SKU: {product.sku}</span>
                <span className="capitalize text-[#E5B93F] font-bold">{product.category.replace('-', ' ')}</span>
              </div>
              <h1 className={`text-2xl sm:text-3xl font-extrabold leading-tight ${isLight ? 'text-gray-900' : 'text-white'}`}>
                {product.name}
              </h1>

              {/* Reviews & Stock */}
              <div className="flex items-center gap-3 pt-1">
                {product.rating ? (
                  <div className="flex items-center gap-1 text-[#E5B93F] text-xs">
                    <Star className="w-4 h-4 fill-[#E5B93F]" />
                    <span className="font-bold">{product.rating}</span>
                    <span className="text-gray-500">({product.reviewCount} customer {product.reviewCount === 1 ? 'review' : 'reviews'})</span>
                  </div>
                ) : (
                  <span className="text-xs text-gray-500">Verified authentic Pakistani inventory</span>
                )}
                
                <span className="opacity-40">•</span>

                {isOutOfStock ? (
                  <span className="text-xs font-bold text-[#E53935]">Out of stock</span>
                ) : (
                  <span className="text-xs font-bold text-[#25D366] flex items-center gap-1">
                    <Check className="w-3.5 h-3.5" /> In Stock ({product.stock} units available)
                  </span>
                )}
              </div>
            </div>

            {/* Pricing Box */}
            <div className={`p-4 rounded-2xl border space-y-1 ${
              isLight ? 'bg-gray-50 border-gray-200' : 'bg-[#181818] border-[#282828]'
            }`}>
              <div className="text-[11px] font-mono text-gray-500 uppercase tracking-wider">Verified Selling Price</div>
              <div className="flex items-baseline gap-3">
                <span className="text-3xl sm:text-4xl font-black text-[#E5B93F]">
                  Rs. {product.price.toLocaleString()}
                </span>
                {product.originalPrice && (
                  <span className="text-base text-gray-400 line-through font-medium">
                    Rs. {product.originalPrice.toLocaleString()}
                  </span>
                )}
              </div>
              <div className="text-[11px] text-[#25D366] flex items-center gap-1 pt-1 font-medium">
                <Truck className="w-3.5 h-3.5" />
                {product.price >= 2000 ? 'Eligible for 100% FREE Delivery across Pakistan' : 'Standard flat shipping Rs. 200'}
              </div>
            </div>

            {/* Color Variations */}
            {product.colors && product.colors.length > 0 && (
              <div className="space-y-2">
                <div className="text-xs font-semibold">
                  Select Color: <span className="text-[#E5B93F] font-bold">{selectedColor}</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {product.colors.map(col => (
                    <button
                      key={col}
                      onClick={() => setSelectedColor(col)}
                      className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold border transition-all ${
                        selectedColor === col
                          ? 'border-[#E5B93F] bg-[#E5B93F] text-black shadow-gold-glow'
                          : isLight ? 'border-gray-300 bg-white text-gray-700 hover:border-gray-400' : 'border-[#333] bg-[#181818] text-[#CCC] hover:border-[#555]'
                      }`}
                    >
                      {col}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Size Variations */}
            {product.sizes && product.sizes.length > 0 && (
              <div className="space-y-2">
                <div className="text-xs font-semibold">
                  Select Size: <span className="text-[#E5B93F] font-bold">{selectedSize}</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map(sz => (
                    <button
                      key={sz}
                      onClick={() => setSelectedSize(sz)}
                      className={`w-11 h-11 rounded-xl text-xs font-bold border transition-all flex items-center justify-center ${
                        selectedSize === sz
                          ? 'border-[#E5B93F] bg-[#E5B93F] text-black shadow-gold-glow'
                          : isLight ? 'border-gray-300 bg-white text-gray-700' : 'border-[#333] bg-[#181818] text-[#CCC]'
                      }`}
                    >
                      {sz}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity Selector & Action Buttons */}
            <div className="space-y-3 pt-2">
              <div className="flex items-center gap-4">
                <div className="text-xs font-semibold">Quantity:</div>
                <div className={`flex items-center border rounded-xl overflow-hidden ${
                  isLight ? 'border-gray-300 bg-white' : 'border-[#333] bg-[#181818]'
                }`}>
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    disabled={quantity <= 1 || isOutOfStock}
                    className="p-2.5 text-gray-400 hover:text-[#E5B93F] disabled:opacity-30 transition-colors"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="px-4 text-xs font-bold">{quantity}</span>
                  <button
                    onClick={() => setQuantity(Math.min(product.stock || 10, quantity + 1))}
                    disabled={quantity >= (product.stock || 10) || isOutOfStock}
                    className="p-2.5 text-gray-400 hover:text-[#E5B93F] disabled:opacity-30 transition-colors"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>

                {/* Wishlist toggle */}
                <button
                  onClick={() => toggleWishlist(product)}
                  className={`p-3 rounded-xl border transition-all ml-auto ${
                    isFavorited 
                      ? 'bg-[#E53935] border-[#E53935] text-white' 
                      : isLight ? 'border-gray-300 bg-white text-gray-700 hover:border-gray-400' : 'border-[#333] bg-[#181818] text-[#AAA] hover:text-white'
                  }`}
                  title="Save to Wishlist"
                >
                  <Heart className={`w-5 h-5 ${isFavorited ? 'fill-white' : ''}`} />
                </button>

                {/* Share button */}
                <button
                  onClick={handleShare}
                  className={`p-3 rounded-xl border transition-all relative ${
                    isLight ? 'border-gray-300 bg-white text-gray-700' : 'border-[#333] bg-[#181818] text-[#AAA]'
                  }`}
                  title="Share product"
                >
                  <Share2 className="w-5 h-5" />
                  {copiedLink && (
                    <span className="absolute -top-7 right-0 text-[10px] bg-[#E5B93F] text-black px-2 py-0.5 rounded font-bold">
                      Copied!
                    </span>
                  )}
                </button>
              </div>

              {/* Add to Bag and Instant Buy Now */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <button
                  onClick={handleAddToCart}
                  disabled={isOutOfStock}
                  className={`py-3.5 px-6 rounded-xl border font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all disabled:opacity-40 ${
                    isLight 
                      ? 'bg-gray-100 hover:bg-gray-200 border-gray-300 text-gray-900' 
                      : 'bg-[#1C1C1C] hover:bg-[#252525] border-[#3A3A3A] hover:border-[#E5B93F] text-white'
                  }`}
                >
                  <ShoppingBag className="w-4 h-4 text-[#E5B93F]" />
                  Add to Cart
                </button>

                <button
                  onClick={handleBuyNow}
                  disabled={isOutOfStock}
                  className="py-3.5 px-6 rounded-xl bg-gradient-to-r from-[#E5B93F] via-[#F5CE62] to-[#E5B93F] hover:opacity-95 text-black font-extrabold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-gold-glow transition-all hover:scale-[1.02] active:scale-[0.98] disabled:opacity-40"
                >
                  <Zap className="w-4 h-4 text-black fill-black" />
                  Instant Order Now
                </button>
              </div>
            </div>

            {/* Quick Trust Badges (COD Removed) */}
            <div className={`grid grid-cols-2 gap-2 pt-4 border-t text-[11px] ${
              isLight ? 'border-gray-200 text-gray-600' : 'border-[#222] text-[#A0A0A0]'
            }`}>
              <div className={`flex items-center gap-2 p-2.5 rounded-xl border ${
                isLight ? 'bg-gray-50 border-gray-200' : 'bg-[#181818] border-[#262626]'
              }`}>
                <Truck className="w-4 h-4 text-[#E5B93F] shrink-0" />
                <span>2–4 Days Nationwide Delivery</span>
              </div>
              <div className={`flex items-center gap-2 p-2.5 rounded-xl border ${
                isLight ? 'bg-gray-50 border-gray-200' : 'bg-[#181818] border-[#262626]'
              }`}>
                <RefreshCw className="w-4 h-4 text-[#25D366] shrink-0" />
                <span>7-Day Checking Warranty</span>
              </div>
              <div className={`flex items-center gap-2 p-2.5 rounded-xl border ${
                isLight ? 'bg-gray-50 border-gray-200' : 'bg-[#181818] border-[#262626]'
              }`}>
                <Building2 className="w-4 h-4 text-[#E5B93F] shrink-0" />
                <span>EasyPaisa, JazzCash & Card</span>
              </div>
              <div className={`flex items-center gap-2 p-2.5 rounded-xl border ${
                isLight ? 'bg-gray-50 border-gray-200' : 'bg-[#181818] border-[#262626]'
              }`}>
                <Sparkles className="w-4 h-4 text-[#E5B93F] shrink-0" />
                <span>100% Quality-Checked Parcel</span>
              </div>
            </div>

          </div>

        </div>

        {/* Detailed Information Tabs */}
        <div className={`mt-12 rounded-3xl border overflow-hidden ${
          isLight ? 'bg-white border-gray-200 shadow-sm' : 'bg-[#121212] border-[#222]'
        }`}>
          <div className={`flex border-b ${isLight ? 'bg-gray-50 border-gray-200' : 'bg-[#161616] border-[#242424]'}`}>
            <button
              onClick={() => setActiveTab('specs')}
              className={`px-6 py-4 text-xs font-bold uppercase tracking-wider border-b-2 transition-colors ${
                activeTab === 'specs'
                  ? 'border-[#E5B93F] text-[#E5B93F]'
                  : 'border-transparent text-gray-500 hover:text-current'
              }`}
            >
              Description & Specifications
            </button>
            <button
              onClick={() => setActiveTab('shipping')}
              className={`px-6 py-4 text-xs font-bold uppercase tracking-wider border-b-2 transition-colors ${
                activeTab === 'shipping'
                  ? 'border-[#E5B93F] text-[#E5B93F]'
                  : 'border-transparent text-gray-500 hover:text-current'
              }`}
            >
              Shipping & Payment Options
            </button>
            <button
              onClick={() => setActiveTab('returns')}
              className={`px-6 py-4 text-xs font-bold uppercase tracking-wider border-b-2 transition-colors ${
                activeTab === 'returns'
                  ? 'border-[#E5B93F] text-[#E5B93F]'
                  : 'border-transparent text-gray-500 hover:text-current'
              }`}
            >
              Warranty & Returns
            </button>
          </div>

          <div className="p-6 sm:p-8">
            {activeTab === 'specs' && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-sm font-bold mb-2 uppercase tracking-wider font-mono text-[#E5B93F]">
                    Product Overview
                  </h3>
                  <p className="text-xs sm:text-sm leading-relaxed max-w-3xl opacity-90">
                    {product.description}
                  </p>
                </div>

                {product.specs && Object.keys(product.specs).length > 0 && (
                  <div>
                    <h3 className="text-sm font-bold mb-3 uppercase tracking-wider font-mono text-[#E5B93F]">
                      Technical Specifications
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-3xl">
                      {Object.entries(product.specs).map(([key, value]) => (
                        <div key={key} className={`p-3 rounded-xl border flex justify-between text-xs ${
                          isLight ? 'bg-gray-50 border-gray-200' : 'bg-[#181818] border-[#282828]'
                        }`}>
                          <span className="font-semibold text-gray-500">{key}</span>
                          <span className="font-medium">{value}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {activeTab === 'shipping' && (
              <div className="space-y-4 max-w-2xl text-xs sm:text-sm opacity-90">
                <h3 className="text-sm font-bold text-[#E5B93F] uppercase tracking-wider font-mono">
                  Pakistani Logistics & Payment
                </h3>
                <p>
                  Orders placed before 4:00 PM are verified and dispatched the same or next business day via TCS, Leopards, or Trax express couriers upon payment confirmation.
                </p>
                <div className={`p-4 rounded-xl border space-y-1.5 text-xs ${
                  isLight ? 'bg-gray-50 border-gray-200' : 'bg-[#181818] border-[#2A2A2A]'
                }`}>
                  <div className="font-bold">Estimated Delivery Timelines:</div>
                  <p>• Karachi, Lahore, Islamabad, Rawalpindi: 2–3 Days</p>
                  <p>• Faisalabad, Multan, Peshawar, Sialkot, Gujranwala: 3–4 Days</p>
                  <p>• Other regions across Pakistan: 4–6 Days</p>
                </div>
                <p className="text-xs text-gray-500">
                  Payments are accepted via EasyPaisa, JazzCash, or Visa/Mastercard/PayPak debit and credit cards.
                </p>
              </div>
            )}

            {activeTab === 'returns' && (
              <div className="space-y-4 max-w-2xl text-xs sm:text-sm opacity-90">
                <h3 className="text-sm font-bold text-[#E5B93F] uppercase tracking-wider font-mono">
                  7-Day Checking Warranty
                </h3>
                <p>
                  We stand by the authenticity and quality of every product listed on <strong>THE DEAL DISTRICT</strong>. Every customer receives a 7-day checking warranty from the day of delivery.
                </p>
                <div className={`p-4 rounded-xl border text-xs space-y-1 ${
                  isLight ? 'bg-gray-50 border-gray-200' : 'bg-[#181818] border-[#2A2A2A]'
                }`}>
                  <div className="font-bold">How replacement works:</div>
                  <p>1. If any defect is detected, simply message our WhatsApp support with your Order ID (#TDD-XXXX).</p>
                  <p>2. We will arrange a doorstep swap or reverse pickup at zero additional expense to you.</p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="mt-16 space-y-6">
            <h2 className="text-2xl font-extrabold tracking-tight">
              Related Products in this Category
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map(rel => (
                <ProductCard key={rel.id} product={rel} />
              ))}
            </div>
          </div>
        )}

        {/* Recently Viewed Products */}
        {recentlyViewed.length > 0 && (
          <div className={`mt-16 space-y-6 border-t pt-12 ${isLight ? 'border-gray-200' : 'border-[#222]'}`}>
            <h2 className="text-xl font-bold tracking-tight">
              Recently Viewed
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {recentlyViewed.map(item => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
