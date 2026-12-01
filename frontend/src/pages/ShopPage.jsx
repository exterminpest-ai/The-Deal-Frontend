import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import SEO from '../components/SEO';
import { 
  Filter, 
  X, 
  Search, 
  SlidersHorizontal, 
  ArrowUpDown, 
  Check, 
  Star,
  Sparkles 
} from 'lucide-react';
import { ProductCard } from '../components/ProductCard';
import { useTheme } from '../context/ThemeContext';

export const ShopPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const { theme } = useTheme();
  const isLight = theme === 'light';

  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  // Filters state
  const initialCategory = searchParams.get('category') || 'all';
  const initialSearch = searchParams.get('search') || '';
  const isChristmas = searchParams.get('collection') === 'christmas';
  const isBestsellerParam = searchParams.get('bestseller') === 'true';

  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [searchKeyword, setSearchKeyword] = useState(initialSearch);
  const [maxPrice, setMaxPrice] = useState(3000);
  const [onlyInStock, setOnlyInStock] = useState(false);
  const [selectedRating, setSelectedRating] = useState(0);
  const [sortBy, setSortBy] = useState('default');
  const [christmasOnly, setChristmasOnly] = useState(isChristmas);
  const [bestsellerOnly, setBestsellerOnly] = useState(isBestsellerParam);

  useEffect(() => {
    const fetchCats = async () => {
      try {
        const res = await fetch('/api/categories');
        const data = await res.json();
        setCategories(data);
      } catch (e) {
        console.error(e);
      }
    };
    fetchCats();
  }, []);

  useEffect(() => {
    // Sync URL params
    const cat = searchParams.get('category');
    if (cat) setSelectedCategory(cat);

    const s = searchParams.get('search');
    if (s !== null) setSearchKeyword(s);

    if (searchParams.get('collection') === 'christmas') {
      setChristmasOnly(true);
    }
    if (searchParams.get('bestseller') === 'true') {
      setBestsellerOnly(true);
    }
  }, [searchParams]);

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        const queryParams = new URLSearchParams();
        if (selectedCategory && selectedCategory !== 'all') {
          queryParams.append('category', selectedCategory);
        }
        if (searchKeyword) {
          queryParams.append('search', searchKeyword);
        }
        if (bestsellerOnly) {
          queryParams.append('isBestseller', 'true');
        }
        if (christmasOnly) {
          queryParams.append('isChristmasGift', 'true');
        }
        if (onlyInStock) {
          queryParams.append('inStock', 'true');
        }
        if (maxPrice < 3000) {
          queryParams.append('maxPrice', maxPrice.toString());
        }
        if (sortBy) {
          queryParams.append('sort', sortBy);
        }

        const res = await fetch(`/api/products?${queryParams.toString()}`);
        let data = await res.json();

        // Client-side rating filter if selected
        if (selectedRating > 0) {
          data = data.filter(p => (p.rating || 0) >= selectedRating);
        }

        setProducts(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [selectedCategory, searchKeyword, maxPrice, onlyInStock, selectedRating, sortBy, christmasOnly, bestsellerOnly]);

  const resetFilters = () => {
    setSelectedCategory('all');
    setSearchKeyword('');
    setMaxPrice(3000);
    setOnlyInStock(false);
    setSelectedRating(0);
    setSortBy('default');
    setChristmasOnly(false);
    setBestsellerOnly(false);
    setSearchParams({});
  };

  // Generate ItemList Schema for Category & Collection Browsing
  const itemListSchema = {
    "@type": "ItemList",
    "name": selectedCategory !== 'all' ? `Category: ${selectedCategory}` : "All Products",
    "numberOfItems": products.length,
    "itemListElement": products.slice(0, 10).map((p, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "url": `https://thedealdistrict.pk/product/${p.id}`,
      "name": p.name
    }))
  };

  const dynamicTitle = selectedCategory !== 'all' 
    ? `${selectedCategory.toUpperCase()} Deals in Pakistan | THE DEAL DISTRICT`
    : (bestsellerOnly ? 'Bestsellers — Hot Trending Deals | THE DEAL DISTRICT' : 'Shop All Products (PKR) | THE DEAL DISTRICT');

  return (
    <div className={`min-h-screen py-8 transition-colors duration-300 ${
      isLight ? 'bg-gray-50 text-gray-900' : 'bg-[#0B0B0B] text-white'
    }`}>
      <SEO 
        title={dynamicTitle}
        description={`Explore our curated collection of ${selectedCategory !== 'all' ? selectedCategory : 'lifestyle products'} in Pakistan. Pay with EasyPaisa, JazzCash & Card for express dispatch from Lahore.`}
        canonical={`https://thedealdistrict.pk/shop${selectedCategory !== 'all' ? `?category=${selectedCategory}` : ''}`}
        schemas={[itemListSchema]}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Breadcrumb & Title */}
        <div className={`mb-8 border-b pb-6 ${isLight ? 'border-gray-200' : 'border-[#222]'}`}>
          <div className="text-xs text-gray-500 font-mono uppercase mb-2">
            The Deal District Store / Pakistani Catalog (PKR)
          </div>
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h1 className="text-3xl font-extrabold tracking-tight flex items-center gap-2">
                All Products
                <span className="text-sm font-normal text-[#E5B93F] bg-[#E5B93F]/10 px-3 py-1 rounded-full border border-[#E5B93F]/20">
                  {products.length} Products Found
                </span>
              </h1>
              <p className="text-xs text-gray-500 mt-1">
                Authentic prices in PKR. Seamless EasyPaisa, JazzCash & Visa/Mastercard checkout.
              </p>
            </div>

            {/* Mobile Filter Toggle & Sort */}
            <div className="flex items-center gap-2.5">
              <button
                onClick={() => setMobileFilterOpen(true)}
                className={`lg:hidden flex items-center gap-2 px-4 py-2 rounded-xl border text-xs font-semibold ${
                  isLight ? 'bg-white border-gray-300 text-gray-800' : 'bg-[#181818] border-[#333] text-white'
                }`}
              >
                <SlidersHorizontal className="w-4 h-4 text-[#E5B93F]" />
                Filters
              </button>

              <div className={`flex items-center gap-2 border rounded-xl px-3 py-2 text-xs ${
                isLight ? 'bg-white border-gray-300 text-gray-900' : 'bg-[#181818] border-[#333] text-white'
              }`}>
                <ArrowUpDown className="w-3.5 h-3.5 text-[#E5B93F]" />
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="bg-transparent focus:outline-none text-xs cursor-pointer"
                >
                  <option value="default" className={isLight ? 'bg-white' : 'bg-[#181818]'}>Sort: Featured / Popular</option>
                  <option value="price-low" className={isLight ? 'bg-white' : 'bg-[#181818]'}>Price: Low to High</option>
                  <option value="price-high" className={isLight ? 'bg-white' : 'bg-[#181818]'}>Price: High to Low</option>
                  <option value="rating" className={isLight ? 'bg-white' : 'bg-[#181818]'}>Highest Customer Rating</option>
                  <option value="newest" className={isLight ? 'bg-white' : 'bg-[#181818]'}>New Arrivals</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Content Layout: Sidebar + Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          
          {/* Desktop Filter Sidebar */}
          <div className={`hidden lg:block space-y-6 p-6 rounded-2xl border h-fit sticky top-24 ${
            isLight ? 'bg-white border-gray-200 shadow-sm' : 'bg-[#121212] border-[#222]'
          }`}>
            <div className={`flex items-center justify-between pb-3 border-b ${isLight ? 'border-gray-200' : 'border-[#222]'}`}>
              <div className="font-bold text-sm flex items-center gap-2">
                <Filter className="w-4 h-4 text-[#E5B93F]" />
                Filters
              </div>
              <button
                onClick={resetFilters}
                className="text-xs text-[#E5B93F] hover:underline"
              >
                Reset All
              </button>
            </div>

            {/* Keyword Search */}
            <div>
              <label className="block text-xs font-semibold mb-1.5 opacity-80">Search within catalog</label>
              <div className="relative">
                <input
                  type="text"
                  placeholder="e.g. Smartwatch, Hoodie..."
                  value={searchKeyword}
                  onChange={(e) => setSearchKeyword(e.target.value)}
                  className={`w-full border rounded-xl py-2 pl-8 pr-3 text-xs focus:outline-none focus:border-[#E5B93F] ${
                    isLight ? 'bg-gray-50 border-gray-300 text-gray-900 placeholder-gray-400' : 'bg-[#1A1A1A] border-[#333] text-white placeholder-[#666]'
                  }`}
                />
                <Search className="w-3.5 h-3.5 text-gray-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
              </div>
            </div>

            {/* Categories */}
            <div>
              <label className="block text-xs font-semibold mb-2 uppercase tracking-wider font-mono opacity-80">
                Categories
              </label>
              <div className="space-y-1">
                <button
                  onClick={() => setSelectedCategory('all')}
                  className={`w-full text-left px-3 py-2 rounded-xl text-xs transition-colors flex items-center justify-between ${
                    selectedCategory === 'all'
                      ? 'bg-[#E5B93F] text-black font-bold'
                      : isLight ? 'text-gray-700 hover:bg-gray-100' : 'text-[#BBB] hover:bg-[#1E1E1E] hover:text-white'
                  }`}
                >
                  <span>All Categories</span>
                  <span className="text-[10px] opacity-70">50</span>
                </button>
                {categories.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => {
                      setSelectedCategory(cat.id);
                      setChristmasOnly(false);
                    }}
                    className={`w-full text-left px-3 py-2 rounded-xl text-xs transition-colors flex items-center justify-between ${
                      selectedCategory === cat.id
                        ? 'bg-[#E5B93F] text-black font-bold'
                        : isLight ? 'text-gray-700 hover:bg-gray-100' : 'text-[#BBB] hover:bg-[#1E1E1E] hover:text-white'
                    }`}
                  >
                    <span className="truncate">{cat.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Collections Toggles */}
            <div className={`space-y-2 pt-2 border-t ${isLight ? 'border-gray-200' : 'border-[#222]'}`}>
              <label className="block text-xs font-semibold uppercase tracking-wider font-mono opacity-80">
                Featured Collections
              </label>
              <label className="flex items-center gap-2 text-xs cursor-pointer">
                <input
                  type="checkbox"
                  checked={christmasOnly}
                  onChange={(e) => setChristmasOnly(e.target.checked)}
                  className="rounded border-gray-400 text-[#E5B93F] focus:ring-0"
                />
                <span className="flex items-center gap-1 text-[#E5B93F] font-semibold">
                  <Sparkles className="w-3 h-3" /> Christmas Gifts
                </span>
              </label>
              <label className="flex items-center gap-2 text-xs cursor-pointer">
                <input
                  type="checkbox"
                  checked={bestsellerOnly}
                  onChange={(e) => setBestsellerOnly(e.target.checked)}
                  className="rounded border-gray-400 text-[#E5B93F] focus:ring-0"
                />
                <span>Bestsellers Only</span>
              </label>
              <label className="flex items-center gap-2 text-xs cursor-pointer">
                <input
                  type="checkbox"
                  checked={onlyInStock}
                  onChange={(e) => setOnlyInStock(e.target.checked)}
                  className="rounded border-gray-400 text-[#E5B93F] focus:ring-0"
                />
                <span>In Stock Items Only</span>
              </label>
            </div>

            {/* Price Range Slider */}
            <div className={`pt-2 border-t ${isLight ? 'border-gray-200' : 'border-[#222]'}`}>
              <div className="flex items-center justify-between text-xs mb-1.5">
                <span className="font-semibold uppercase tracking-wider font-mono opacity-80">Max Price</span>
                <span className="text-[#E5B93F] font-bold">Rs. {maxPrice.toLocaleString()}</span>
              </div>
              <input
                type="range"
                min="99"
                max="3000"
                step="50"
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="w-full accent-[#E5B93F] cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-gray-400 mt-1">
                <span>Rs. 99</span>
                <span>Rs. 3,000</span>
              </div>
            </div>

            {/* Customer Rating Filter */}
            <div className={`pt-2 border-t ${isLight ? 'border-gray-200' : 'border-[#222]'}`}>
              <label className="block text-xs font-semibold mb-1.5 uppercase tracking-wider font-mono opacity-80">
                Customer Rating
              </label>
              <div className="space-y-1">
                {[4, 3, 0].map((starVal) => (
                  <button
                    key={starVal}
                    onClick={() => setSelectedRating(starVal)}
                    className={`w-full text-left px-2.5 py-1.5 rounded-lg text-xs flex items-center justify-between ${
                      selectedRating === starVal
                        ? 'bg-[#E5B93F]/15 text-[#E5B93F] font-bold'
                        : isLight ? 'text-gray-600 hover:bg-gray-100' : 'text-[#999] hover:bg-[#1A1A1A] hover:text-white'
                    }`}
                  >
                    <span>{starVal === 0 ? 'All Ratings' : `${starVal} Stars & Above`}</span>
                    {starVal > 0 && (
                      <div className="flex items-center text-[#E5B93F]">
                        {[...Array(starVal)].map((_, i) => (
                          <Star key={i} className="w-3 h-3 fill-[#E5B93F]" />
                        ))}
                      </div>
                    )}
                  </button>
                ))}
              </div>
            </div>

          </div>

          {/* Product Grid Area (3 Cols on lg) */}
          <div className="lg:col-span-3">
            {loading ? (
              <div className="py-20 text-center space-y-3">
                <div className="w-10 h-10 border-2 border-[#E5B93F] border-t-transparent rounded-full animate-spin mx-auto" />
                <p className="text-xs text-gray-400">Loading catalog items...</p>
              </div>
            ) : products.length === 0 ? (
              <div className={`py-20 text-center space-y-4 rounded-2xl border p-8 ${
                isLight ? 'bg-white border-gray-200' : 'bg-[#121212] border-[#222]'
              }`}>
                <div className="text-4xl">🔍</div>
                <h3 className="text-base font-bold">No products found matching your filters</h3>
                <p className="text-xs text-gray-500 max-w-sm mx-auto">
                  Try clearing your search terms or adjusting the price slider to view more results.
                </p>
                <button
                  onClick={resetFilters}
                  className="px-6 py-2 bg-[#E5B93F] text-black font-semibold text-xs rounded-xl hover:bg-[#F5CE62]"
                >
                  Reset All Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {products.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}
          </div>

        </div>

      </div>
    </div>
  );
};
