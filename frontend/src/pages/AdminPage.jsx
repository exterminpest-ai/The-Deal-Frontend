import React, { useState, useEffect } from 'react';
import SEO from '../components/SEO';
import { 
  ShieldCheck, 
  Package, 
  ShoppingBag, 
  Users, 
  DollarSign, 
  TrendingUp, 
  AlertTriangle, 
  Plus, 
  Edit, 
  Trash2, 
  CheckCircle, 
  X, 
  Search, 
  Filter, 
  Tag, 
  Star, 
  Lock, 
  LogOut, 
  RefreshCw,
  ExternalLink,
  Truck
} from 'lucide-react';

export const AdminPage = () => {
  // Auth state
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    return !!localStorage.getItem('tbf_admin_token');
  });
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  // Active dashboard tab: 'overview' | 'products' | 'orders' | 'coupons' | 'reviews' | 'customers'
  const [activeTab, setActiveTab] = useState('overview');

  // Data states
  const [stats, setStats] = useState(null);
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [coupons, setCoupons] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);

  // Product modal states (Add & Edit)
  const [showProductModal, setShowProductModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [productForm, setProductForm] = useState({
    name: '',
    sku: '',
    category: 'electronics',
    price: '',
    originalPrice: '',
    stock: 25,
    images: '',
    description: '',
    isBestseller: false,
    isBlackFridayPick: true,
    isChristmasGift: false
  });

  // Coupon modal state
  const [showCouponModal, setShowCouponModal] = useState(false);
  const [couponForm, setCouponForm] = useState({
    code: '',
    discountPercent: 15,
    minOrderPKR: 1000,
    freeShipping: false,
    description: ''
  });

  // Filter/search in product table
  const [productSearch, setProductSearch] = useState('');
  const [productCategoryFilter, setProductCategoryFilter] = useState('all');

  // Order status modal
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [trackingNumberInput, setTrackingNumberInput] = useState('');

  const getAuthHeaders = (includeJson = false) => {
    const token = localStorage.getItem('tbf_admin_token');
    const headers = {};
    if (token) headers['Authorization'] = `Bearer ${token}`;
    if (includeJson) headers['Content-Type'] = 'application/json';
    return headers;
  };

  // Fetch all admin data
  const fetchAllData = async () => {
    setLoading(true);
    try {
      const authHeaders = getAuthHeaders();
      const [statsRes, prodRes, ordRes, coupRes, revRes, catRes] = await Promise.all([
        fetch('/api/admin/stats', { headers: authHeaders }),
        fetch('/api/products'),
        fetch('/api/orders', { headers: authHeaders }),
        fetch('/api/coupons'),
        fetch('/api/reviews'),
        fetch('/api/categories')
      ]);

      if (statsRes.status === 401 || ordRes.status === 401) {
        localStorage.removeItem('tbf_admin_token');
        setIsAuthenticated(false);
        return;
      }

      const [statsData, prodData, ordData, coupData, revData, catData] = await Promise.all([
        statsRes.json(),
        prodRes.json(),
        ordRes.json(),
        coupRes.json(),
        revRes.json(),
        catRes.json()
      ]);

      setStats(statsData);
      setProducts(prodData);
      setOrders(ordData);
      setCoupons(coupData);
      setReviews(revData);
      setCategories(catData);
    } catch (err) {
      console.error("Failed to load admin data:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isAuthenticated) {
      fetchAllData();
    }
  }, [isAuthenticated]);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoginError('');
    setIsLoggingIn(true);

    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password })
      });

      const data = await res.json();
      if (res.ok && data.success) {
        localStorage.setItem('tbf_admin_token', data.token);
        setIsAuthenticated(true);
      } else {
        setLoginError(data.error || "Invalid username or password");
      }
    } catch (err) {
      setLoginError("Could not connect to authentication server.");
    } finally {
      setIsLoggingIn(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('tbf_admin_token');
    setIsAuthenticated(false);
    setPassword('');
  };

  // Product CRUD
  const handleOpenAddProduct = () => {
    setEditingProduct(null);
    setProductForm({
      name: '',
      sku: `TBF-GEN-${Math.floor(1000 + Math.random() * 9000)}`,
      category: 'electronics',
      price: '',
      originalPrice: '',
      stock: 25,
      images: '/images/products/s8-ultra-smartwatch-2.jpg',
      description: '',
      isBestseller: false,
      isBlackFridayPick: true,
      isChristmasGift: false
    });
    setShowProductModal(true);
  };

  const handleOpenEditProduct = (prod) => {
    setEditingProduct(prod);
    setProductForm({
      name: prod.name,
      sku: prod.sku || '',
      category: prod.category,
      price: prod.price,
      originalPrice: prod.originalPrice || '',
      stock: prod.stock,
      images: prod.images?.join(', ') || '',
      description: prod.description || '',
      isBestseller: !!prod.isBestseller,
      isBlackFridayPick: !!prod.isBlackFridayPick,
      isChristmasGift: !!prod.isChristmasGift
    });
    setShowProductModal(true);
  };

  const handleSaveProduct = async (e) => {
    e.preventDefault();
    const imagesArray = productForm.images
      .split(',')
      .map(s => s.trim())
      .filter(Boolean);

    const payload = {
      ...productForm,
      price: Number(productForm.price),
      originalPrice: productForm.originalPrice ? Number(productForm.originalPrice) : null,
      stock: Number(productForm.stock),
      images: imagesArray.length > 0 ? imagesArray : ["/images/products/s8-ultra-smartwatch-2.jpg"]
    };

    try {
      const url = editingProduct ? `/api/products/${editingProduct.id}` : '/api/products';
      const method = editingProduct ? 'PUT' : 'POST';

      const res = await fetch(url, {
        method,
        headers: getAuthHeaders(true),
        body: JSON.stringify(payload)
      });

      if (res.status === 401) { handleLogout(); return; }
      if (res.ok) {
        setShowProductModal(false);
        fetchAllData();
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleDeleteProduct = async (id) => {
    if (!window.confirm("Are you sure you want to delete this product from the live catalog?")) return;
    try {
      const res = await fetch(`/api/products/${id}`, { method: 'DELETE', headers: getAuthHeaders() });
      if (res.status === 401) { handleLogout(); return; }
      if (res.ok) {
        fetchAllData();
      }
    } catch (err) {
      console.error(err);
    }
  };

  // Order status update
  const handleUpdateOrderStatus = async (orderId, newStatus, trackingNum) => {
    try {
      const res = await fetch(`/api/orders/${orderId}/status`, {
        method: 'PUT',
        headers: getAuthHeaders(true),
        body: JSON.stringify({ 
          status: newStatus, 
          trackingNumber: trackingNum !== undefined ? trackingNum : undefined 
        })
      });
      if (res.status === 401) { handleLogout(); return; }
      if (res.ok) {
        fetchAllData();
        if (selectedOrder && selectedOrder.id === orderId) {
          setSelectedOrder(prev => ({ ...prev, status: newStatus, trackingNumber: trackingNum }));
        }
      }
    } catch (err) {
      console.error(err);
    }
  };

  // Coupon create
  const handleCreateCoupon = async (e) => {
    e.preventDefault();
    if (!couponForm.code.trim()) return;

    try {
      const res = await fetch('/api/coupons', {
        method: 'POST',
        headers: getAuthHeaders(true),
        body: JSON.stringify(couponForm)
      });
      if (res.status === 401) { handleLogout(); return; }
      if (res.ok) {
        setShowCouponModal(false);
        setCouponForm({ code: '', discountPercent: 15, minOrderPKR: 1000, freeShipping: false, description: '' });
        fetchAllData();
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleDeleteCoupon = async (code) => {
    if (!window.confirm(`Delete coupon ${code}?`)) return;
    try {
      const res = await fetch(`/api/coupons/${code}`, { method: 'DELETE', headers: getAuthHeaders() });
      if (res.status === 401) { handleLogout(); return; }
      if (res.ok) fetchAllData();
    } catch (err) {
      console.error(err);
    }
  };

  // If not logged in, show Login Screen
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-[#0B0B0B] flex items-center justify-center p-4 text-white">
        <SEO title="Admin Login | THE DEAL DISTRICT" noindex={true} />
        <div className="w-full max-w-md bg-[#141414] border border-[#2A2A2A] rounded-3xl p-8 shadow-2xl space-y-6">
          <div className="text-center space-y-2">
            <div className="w-16 h-16 rounded-2xl bg-white p-1 flex items-center justify-center mx-auto shadow-gold-glow overflow-hidden border border-[#E5B93F]/30">
              <img src="/logo.png" alt="THE DEAL DISTRICT" className="w-full h-full object-contain" />
            </div>
            <h1 className="text-2xl font-black tracking-tight text-white uppercase">
              THE DEAL DISTRICT
            </h1>
            <p className="text-xs text-[#888]">
              Administrator Management Portal
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4 text-xs">
            <div>
              <label className="block text-[#BBB] font-semibold mb-1">Username</label>
              <input
                type="text"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full bg-[#1C1C1C] border border-[#333] rounded-xl px-3.5 py-2.5 text-white focus:outline-none focus:border-[#E5B93F]"
              />
            </div>

            <div>
              <label className="block text-[#BBB] font-semibold mb-1">Password</label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter admin password..."
                className="w-full bg-[#1C1C1C] border border-[#333] rounded-xl px-3.5 py-2.5 text-white focus:outline-none focus:border-[#E5B93F]"
              />
            </div>

            {loginError && (
              <div className="p-3 rounded-xl bg-[#E53935]/15 border border-[#E53935]/30 text-[#E53935] text-xs font-semibold">
                {loginError}
              </div>
            )}

            <button
              type="submit"
              disabled={isLoggingIn}
              className="w-full py-3 bg-[#E5B93F] hover:bg-[#F5CE62] text-black font-extrabold rounded-xl shadow-gold-glow transition-all uppercase tracking-wider"
            >
              {isLoggingIn ? 'Authenticating...' : 'Sign In as Administrator'}
            </button>
          </form>
        </div>
      </div>
    );
  }

  // Filtered products list for product catalog manager
  const filteredProducts = products.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(productSearch.toLowerCase()) || 
                          (p.sku && p.sku.toLowerCase().includes(productSearch.toLowerCase()));
    const matchesCategory = productCategoryFilter === 'all' || p.category === productCategoryFilter;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-[#0B0B0B] text-white">
      <SEO title="Admin Command Center | THE DEAL DISTRICT" noindex={true} />
      {/* Top Admin Navbar */}
      <header className="bg-[#121212] border-b border-[#242424] px-4 sm:px-8 py-3.5 flex items-center justify-between sticky top-0 z-30">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-white p-0.5 flex items-center justify-center overflow-hidden border border-[#E5B93F]/30">
            <img src="/logo.png" alt="THE DEAL DISTRICT" className="w-full h-full object-contain" />
          </div>
          <div>
            <div className="font-bold text-sm text-white flex items-center gap-2">
              THE DEAL DISTRICT — Store Manager
              <span className="px-2 py-0.5 rounded-full bg-[#E5B93F]/15 border border-[#E5B93F]/30 text-[#E5B93F] text-[10px] font-bold">
                Admin
              </span>
            </div>
            <span className="text-[10px] text-[#888]">Pakistan Marketplace Operations</span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={fetchAllData}
            className="p-2 text-[#888] hover:text-white rounded-lg hover:bg-[#1E1E1E] transition-colors"
            title="Refresh Data"
          >
            <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
          </button>
          <button
            onClick={handleLogout}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#1C1C1C] hover:bg-[#252525] border border-[#333] text-xs font-semibold text-[#CCC] hover:text-white transition-colors"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Sign Out</span>
          </button>
        </div>
      </header>

      {/* Main Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        
        {/* Navigation Tabs */}
        <div className="flex border-b border-[#222] overflow-x-auto scrollbar-none gap-2">
          {[
            { id: 'overview', label: 'Dashboard Overview', icon: TrendingUp },
            { id: 'products', label: `Products (${products.length})`, icon: Package },
            { id: 'orders', label: `Orders Pipeline (${orders.length})`, icon: ShoppingBag },
            { id: 'coupons', label: `Coupons (${coupons.length})`, icon: Tag },
            { id: 'reviews', label: `Reviews (${reviews.length})`, icon: Star },
            { id: 'customers', label: 'Customers', icon: Users },
          ].map(tab => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-4 py-3 text-xs font-bold whitespace-nowrap border-b-2 transition-all ${
                  isActive 
                    ? 'border-[#E5B93F] text-[#E5B93F] bg-[#141414] rounded-t-xl' 
                    : 'border-transparent text-[#888] hover:text-white'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* 1. OVERVIEW TAB */}
        {activeTab === 'overview' && stats && (
          <div className="space-y-8 animate-fadeIn">
            {/* KPI Metrics Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="p-5 rounded-2xl bg-[#141414] border border-[#252525] space-y-1">
                <span className="text-[11px] font-mono text-[#888] uppercase tracking-wider">Total Revenue (PKR)</span>
                <div className="text-2xl font-black text-[#E5B93F]">
                  Rs. {stats.totalSales.toLocaleString()}
                </div>
                <div className="text-[11px] text-[#25D366] font-medium">Excludes cancelled orders</div>
              </div>

              <div className="p-5 rounded-2xl bg-[#141414] border border-[#252525] space-y-1">
                <span className="text-[11px] font-mono text-[#888] uppercase tracking-wider">Total Placed Orders</span>
                <div className="text-2xl font-black text-white">
                  {stats.totalOrders}
                </div>
                <div className="text-[11px] text-[#888]">Across Pakistan cities</div>
              </div>

              <div className="p-5 rounded-2xl bg-[#141414] border border-[#252525] space-y-1">
                <span className="text-[11px] font-mono text-[#888] uppercase tracking-wider">Total Unique Customers</span>
                <div className="text-2xl font-black text-white">
                  {stats.totalCustomers}
                </div>
                <div className="text-[11px] text-[#888]">Verified phone numbers</div>
              </div>

              <div className="p-5 rounded-2xl bg-[#141414] border border-[#252525] space-y-1">
                <span className="text-[11px] font-mono text-[#888] uppercase tracking-wider">Low Stock Alerts</span>
                <div className="text-2xl font-black text-[#E53935]">
                  {stats.lowStockCount} Items
                </div>
                <div className="text-[11px] text-[#888]">Requires warehouse reorder</div>
              </div>
            </div>

            {/* Order status breakdown & Bestsellers */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              
              {/* Pipeline Status Breakdown */}
              <div className="p-6 rounded-2xl bg-[#141414] border border-[#252525] space-y-4">
                <h3 className="font-bold text-sm text-white uppercase tracking-wider font-mono">
                  Order Status Pipeline
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs">
                  {stats.ordersByStatus && Object.entries(stats.ordersByStatus).map(([status, count]) => (
                    <div key={status} className="p-3 rounded-xl bg-[#1A1A1A] border border-[#282828] space-y-1">
                      <div className="uppercase font-semibold text-[#888] text-[10px]">{status}</div>
                      <div className="text-lg font-black text-white">{count}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bestseller Products List */}
              <div className="p-6 rounded-2xl bg-[#141414] border border-[#252525] space-y-4">
                <h3 className="font-bold text-sm text-white uppercase tracking-wider font-mono">
                  Bestselling Products
                </h3>
                <div className="space-y-2.5 max-h-60 overflow-y-auto pr-1">
                  {stats.bestsellers?.map(p => (
                    <div key={p.id} className="flex items-center justify-between p-2.5 rounded-xl bg-[#1A1A1A] text-xs">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <img src={p.images[0]} alt={p.name} className="w-8 h-8 rounded object-cover bg-white p-0.5" />
                        <span className="font-semibold text-white truncate max-w-[200px]">{p.name}</span>
                      </div>
                      <div className="text-right">
                        <span className="text-[#E5B93F] font-bold">Rs. {p.price.toLocaleString()}</span>
                        <div className="text-[10px] text-[#888]">Stock: {p.stock}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </div>
        )}

        {/* 2. PRODUCT CATALOG MANAGEMENT TAB */}
        {activeTab === 'products' && (
          <div className="space-y-6 animate-fadeIn">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="text-xl font-bold text-white">Product Catalog Management</h2>
                <p className="text-xs text-[#888]">Add, modify prices, update stock, or manage product images in real time.</p>
              </div>
              <button
                onClick={handleOpenAddProduct}
                className="px-4 py-2.5 bg-[#E5B93F] hover:bg-[#F5CE62] text-black font-bold text-xs rounded-xl shadow-gold-glow flex items-center gap-1.5 transition-all self-start sm:self-auto"
              >
                <Plus className="w-4 h-4 text-black" />
                Add New Product
              </button>
            </div>

            {/* Filter & Search Bar */}
            <div className="flex flex-col sm:flex-row items-center gap-3 bg-[#141414] p-3 rounded-2xl border border-[#252525]">
              <div className="relative flex-1 w-full">
                <input
                  type="text"
                  placeholder="Search products by name or SKU..."
                  value={productSearch}
                  onChange={(e) => setProductSearch(e.target.value)}
                  className="w-full bg-[#1A1A1A] border border-[#333] rounded-xl py-2 pl-9 pr-3 text-xs text-white placeholder-[#666] focus:outline-none focus:border-[#E5B93F]"
                />
                <Search className="w-3.5 h-3.5 text-[#777] absolute left-3 top-1/2 -translate-y-1/2" />
              </div>

              <select
                value={productCategoryFilter}
                onChange={(e) => setProductCategoryFilter(e.target.value)}
                className="bg-[#1A1A1A] border border-[#333] rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-[#E5B93F] w-full sm:w-auto"
              >
                <option value="all">All Categories</option>
                {categories.map(c => (
                  <option key={c.id} value={c.id}>{c.name}</option>
                ))}
              </select>
            </div>

            {/* Products Table */}
            <div className="bg-[#141414] border border-[#252525] rounded-2xl overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-[#181818] text-[#888] uppercase font-mono border-b border-[#242424]">
                    <tr>
                      <th className="py-3 px-4">Product</th>
                      <th className="py-3 px-4">Category</th>
                      <th className="py-3 px-4">Price (PKR)</th>
                      <th className="py-3 px-4">Stock</th>
                      <th className="py-3 px-4">Flags</th>
                      <th className="py-3 px-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#222]">
                    {filteredProducts.map(p => (
                      <tr key={p.id} className="hover:bg-[#1A1A1A] transition-colors">
                        <td className="py-3 px-4 flex items-center gap-3">
                          <img src={p.images[0]} alt={p.name} className="w-10 h-10 object-cover rounded-lg bg-white p-0.5 shrink-0" />
                          <div className="min-w-0">
                            <div className="font-semibold text-white truncate max-w-xs">{p.name}</div>
                            <div className="text-[10px] text-[#777] font-mono">{p.sku}</div>
                          </div>
                        </td>
                        <td className="py-3 px-4 text-[#CCC] capitalize">
                          {p.category.replace('-', ' ')}
                        </td>
                        <td className="py-3 px-4 font-bold text-[#E5B93F]">
                          Rs. {p.price.toLocaleString()}
                        </td>
                        <td className="py-3 px-4">
                          <span className={`px-2 py-0.5 rounded-full font-bold text-[10px] ${
                            p.stock === 0 ? 'bg-[#E53935]/15 text-[#E53935]' : p.stock <= 10 ? 'bg-[#E65100]/15 text-[#FFA726]' : 'bg-[#25D366]/15 text-[#25D366]'
                          }`}>
                            {p.stock} units
                          </span>
                        </td>
                        <td className="py-3 px-4">
                          <div className="flex gap-1">
                            {p.isBestseller && <span className="text-[9px] bg-[#E5B93F]/20 text-[#E5B93F] px-1.5 py-0.5 rounded font-bold">Best</span>}
                            {p.isBlackFridayPick && <span className="text-[9px] bg-[#E53935]/20 text-[#E53935] px-1.5 py-0.5 rounded font-bold">BF</span>}
                          </div>
                        </td>
                        <td className="py-3 px-4 text-right space-x-2">
                          <button
                            onClick={() => handleOpenEditProduct(p)}
                            className="p-1.5 rounded-lg bg-[#222] hover:bg-[#333] text-[#CCC] hover:text-[#E5B93F] transition-colors"
                            title="Edit Product"
                          >
                            <Edit className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => handleDeleteProduct(p.id)}
                            className="p-1.5 rounded-lg bg-[#222] hover:bg-[#333] text-[#CCC] hover:text-[#E53935] transition-colors"
                            title="Delete Product"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* 3. ORDER PIPELINE MANAGEMENT TAB */}
        {activeTab === 'orders' && (
          <div className="space-y-6 animate-fadeIn">
            <div>
              <h2 className="text-xl font-bold text-white">Order Pipeline & Logistics</h2>
              <p className="text-xs text-[#888]">Manage customer dispatch lifecycle across all Pakistani provinces.</p>
            </div>

            <div className="space-y-4">
              {orders.map(order => (
                <div
                  key={order.id}
                  className="p-5 rounded-2xl bg-[#141414] border border-[#252525] space-y-4"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#222] pb-3">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-mono font-bold text-white text-sm">{order.id}</span>
                        <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                          order.status === 'delivered' ? 'bg-[#25D366]/15 text-[#25D366]' :
                          order.status === 'shipped' ? 'bg-[#E5B93F]/15 text-[#E5B93F]' :
                          order.status === 'cancelled' ? 'bg-[#E53935]/15 text-[#E53935]' :
                          'bg-[#333] text-[#CCC]'
                        }`}>
                          {order.status}
                        </span>
                      </div>
                      <div className="text-[11px] text-[#888] mt-0.5">
                        {new Date(order.createdAt).toLocaleString('en-PK')} • Payment: <strong>{order.paymentMethod?.toUpperCase()}</strong>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <select
                        value={order.status}
                        onChange={(e) => handleUpdateOrderStatus(order.id, e.target.value)}
                        className="bg-[#1E1E1E] border border-[#333] rounded-xl px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-[#E5B93F]"
                      >
                        <option value="pending">Pending</option>
                        <option value="confirmed">Confirmed</option>
                        <option value="processing">Processing</option>
                        <option value="shipped">Shipped</option>
                        <option value="delivered">Delivered</option>
                        <option value="cancelled">Cancelled</option>
                      </select>
                    </div>
                  </div>

                  {/* Customer details & items */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
                    <div>
                      <span className="text-[#888] font-bold uppercase font-mono text-[10px]">Customer:</span>
                      <div className="text-white font-semibold">{order.customer?.fullName}</div>
                      <div className="text-[#AAA]">{order.customer?.phone}</div>
                      <div className="text-[#888]">{order.customer?.city}</div>
                      <div className="text-[#777] text-[11px] mt-0.5">{order.customer?.address}</div>
                    </div>

                    <div className="md:col-span-2">
                      <span className="text-[#888] font-bold uppercase font-mono text-[10px]">Line Items:</span>
                      <div className="space-y-1 mt-1">
                        {order.items?.map((item, idx) => (
                          <div key={idx} className="flex justify-between text-[#AAA]">
                            <span>{item.quantity}x {item.name} {item.selectedColor ? `(${item.selectedColor})` : ''}</span>
                            <span className="text-white font-semibold">Rs. {(item.price * item.quantity).toLocaleString()}</span>
                          </div>
                        ))}
                      </div>
                      <div className="border-t border-[#222] mt-2 pt-1 flex justify-between font-bold text-white">
                        <span>Total:</span>
                        <span className="text-[#E5B93F]">Rs. {order.total?.toLocaleString()}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 4. COUPONS TAB */}
        {activeTab === 'coupons' && (
          <div className="space-y-6 animate-fadeIn">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold text-white">Discount Coupon Manager</h2>
                <p className="text-xs text-[#888]">Create and manage promotional discount voucher codes.</p>
              </div>
              <button
                onClick={() => setShowCouponModal(true)}
                className="px-4 py-2 bg-[#E5B93F] text-black font-bold text-xs rounded-xl flex items-center gap-1.5"
              >
                <Plus className="w-4 h-4 text-black" />
                Create Coupon
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {coupons.map(c => (
                <div key={c.code} className="p-5 rounded-2xl bg-[#141414] border border-[#252525] space-y-2 relative">
                  <button
                    onClick={() => handleDeleteCoupon(c.code)}
                    className="absolute top-4 right-4 text-[#666] hover:text-[#E53935]"
                    title="Delete coupon"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>

                  <div className="text-xs font-mono font-black text-[#E5B93F] bg-[#E5B93F]/10 px-2.5 py-1 rounded-md inline-block">
                    {c.code}
                  </div>
                  <div className="text-sm font-bold text-white">
                    {c.discountPercent ? `${c.discountPercent}% OFF` : 'Free Shipping'}
                  </div>
                  <p className="text-xs text-[#888]">{c.description}</p>
                  <div className="text-[10px] text-[#666]">
                    Min Order: Rs. {c.minOrderPKR?.toLocaleString()}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 5. REVIEWS TAB */}
        {activeTab === 'reviews' && (
          <div className="space-y-6 animate-fadeIn">
            <div>
              <h2 className="text-xl font-bold text-white">Customer Reviews Moderation</h2>
              <p className="text-xs text-[#888]">Review verified shopper ratings and testimonials.</p>
            </div>

            <div className="space-y-3">
              {reviews.map(rev => (
                <div key={rev.id} className="p-4 rounded-xl bg-[#141414] border border-[#252525] flex items-start justify-between gap-4 text-xs">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-white">{rev.customerName}</span>
                      <span className="text-[#888]">({rev.city})</span>
                      <div className="flex text-[#E5B93F]">
                        {[...Array(rev.rating)].map((_, i) => (
                          <Star key={i} className="w-3 h-3 fill-[#E5B93F]" />
                        ))}
                      </div>
                    </div>
                    <p className="text-[#CCC] italic">"{rev.comment}"</p>
                    <div className="text-[10px] text-[#666]">{rev.date}</div>
                  </div>

                  <span className="px-2 py-0.5 rounded-full bg-[#25D366]/15 text-[#25D366] text-[10px] font-bold shrink-0">
                    Verified
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 6. CUSTOMERS TAB */}
        {activeTab === 'customers' && (
          <div className="space-y-6 animate-fadeIn">
            <div>
              <h2 className="text-xl font-bold text-white">Customer Information Directory</h2>
              <p className="text-xs text-[#888]">Directory of verified buyers from checkout transactions.</p>
            </div>

            <div className="bg-[#141414] border border-[#252525] rounded-2xl overflow-hidden">
              <table className="w-full text-left text-xs">
                <thead className="bg-[#181818] text-[#888] uppercase font-mono border-b border-[#242424]">
                  <tr>
                    <th className="py-3 px-4">Customer Name</th>
                    <th className="py-3 px-4">Contact Phone</th>
                    <th className="py-3 px-4">City</th>
                    <th className="py-3 px-4">Email</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#222]">
                  {orders.map((o, idx) => (
                    <tr key={idx} className="hover:bg-[#1A1A1A]">
                      <td className="py-3 px-4 font-semibold text-white">{o.customer?.fullName}</td>
                      <td className="py-3 px-4 text-[#E5B93F] font-mono">{o.customer?.phone}</td>
                      <td className="py-3 px-4 text-[#CCC]">{o.customer?.city}</td>
                      <td className="py-3 px-4 text-[#888]">{o.customer?.email}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

      </div>

      {/* Add / Edit Product Modal */}
      {showProductModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm animate-fadeIn">
          <div className="w-full max-w-2xl bg-[#141414] border border-[#333] rounded-3xl p-6 sm:p-8 max-h-[90vh] overflow-y-auto space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-[#222]">
              <h3 className="font-bold text-lg text-white">
                {editingProduct ? 'Edit Product Details' : 'Add New Product to Catalog'}
              </h3>
              <button onClick={() => setShowProductModal(false)} className="text-[#888] hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveProduct} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-[#BBB] font-semibold mb-1">Product Title *</label>
                  <input
                    type="text"
                    required
                    value={productForm.name}
                    onChange={(e) => setProductForm({ ...productForm, name: e.target.value })}
                    className="w-full bg-[#1C1C1C] border border-[#333] rounded-xl px-3 py-2 text-white focus:outline-none focus:border-[#E5B93F]"
                  />
                </div>

                <div>
                  <label className="block text-[#BBB] font-semibold mb-1">Category *</label>
                  <select
                    value={productForm.category}
                    onChange={(e) => setProductForm({ ...productForm, category: e.target.value })}
                    className="w-full bg-[#1C1C1C] border border-[#333] rounded-xl px-3 py-2 text-white focus:outline-none focus:border-[#E5B93F]"
                  >
                    <option value="electronics">Electronics and Mobile Accessories</option>
                    <option value="fashion">Fashion and Winter Wear</option>
                    <option value="beauty">Beauty and Personal Care</option>
                    <option value="home-kitchen">Home and Kitchen</option>
                    <option value="toys-gifts">Toys, Gifts and Seasonal Products</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[#BBB] font-semibold mb-1">Selling Price (PKR) *</label>
                  <input
                    type="number"
                    required
                    value={productForm.price}
                    onChange={(e) => setProductForm({ ...productForm, price: e.target.value })}
                    className="w-full bg-[#1C1C1C] border border-[#333] rounded-xl px-3 py-2 text-white focus:outline-none focus:border-[#E5B93F]"
                  />
                </div>

                <div>
                  <label className="block text-[#BBB] font-semibold mb-1">Original Price (Only if genuine verified discount)</label>
                  <input
                    type="number"
                    value={productForm.originalPrice}
                    onChange={(e) => setProductForm({ ...productForm, originalPrice: e.target.value })}
                    placeholder="Leave blank if standard reference price"
                    className="w-full bg-[#1C1C1C] border border-[#333] rounded-xl px-3 py-2 text-white focus:outline-none focus:border-[#E5B93F]"
                  />
                </div>

                <div>
                  <label className="block text-[#BBB] font-semibold mb-1">Stock Units *</label>
                  <input
                    type="number"
                    required
                    value={productForm.stock}
                    onChange={(e) => setProductForm({ ...productForm, stock: e.target.value })}
                    className="w-full bg-[#1C1C1C] border border-[#333] rounded-xl px-3 py-2 text-white focus:outline-none focus:border-[#E5B93F]"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-[#BBB] font-semibold mb-1">Image URLs (comma separated)</label>
                  <input
                    type="text"
                    value={productForm.images}
                    onChange={(e) => setProductForm({ ...productForm, images: e.target.value })}
                    className="w-full bg-[#1C1C1C] border border-[#333] rounded-xl px-3 py-2 text-white focus:outline-none focus:border-[#E5B93F]"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-[#BBB] font-semibold mb-1">Product Description</label>
                  <textarea
                    rows={3}
                    value={productForm.description}
                    onChange={(e) => setProductForm({ ...productForm, description: e.target.value })}
                    className="w-full bg-[#1C1C1C] border border-[#333] rounded-xl px-3 py-2 text-white focus:outline-none focus:border-[#E5B93F]"
                  />
                </div>

                <div className="sm:col-span-2 flex flex-wrap gap-4 pt-2">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={productForm.isBestseller}
                      onChange={(e) => setProductForm({ ...productForm, isBestseller: e.target.checked })}
                      className="accent-[#E5B93F]"
                    />
                    <span className="text-white font-medium">Bestseller Section</span>
                  </label>

                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={productForm.isBlackFridayPick}
                      onChange={(e) => setProductForm({ ...productForm, isBlackFridayPick: e.target.checked })}
                      className="accent-[#E5B93F]"
                    />
                    <span className="text-white font-medium">Deal District Special Pick</span>
                  </label>

                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={productForm.isChristmasGift}
                      onChange={(e) => setProductForm({ ...productForm, isChristmasGift: e.target.checked })}
                      className="accent-[#E5B93F]"
                    />
                    <span className="text-white font-medium">Christmas Collection Feature</span>
                  </label>
                </div>
              </div>

              <div className="pt-4 border-t border-[#222] flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setShowProductModal(false)}
                  className="px-5 py-2.5 bg-[#222] hover:bg-[#333] text-white rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 bg-[#E5B93F] text-black font-extrabold rounded-xl hover:bg-[#F5CE62]"
                >
                  Save Product
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Add Coupon Modal */}
      {showCouponModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
          <div className="w-full max-w-md bg-[#141414] border border-[#333] rounded-3xl p-6 space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-[#222]">
              <h3 className="font-bold text-base text-white">Create New Discount Coupon</h3>
              <button onClick={() => setShowCouponModal(false)} className="text-[#888] hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateCoupon} className="space-y-3.5 text-xs">
              <div>
                <label className="block text-[#BBB] font-semibold mb-1">Coupon Code *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. FLASH25"
                  value={couponForm.code}
                  onChange={(e) => setCouponForm({ ...couponForm, code: e.target.value.toUpperCase() })}
                  className="w-full bg-[#1C1C1C] border border-[#333] rounded-xl px-3 py-2 text-white font-mono uppercase focus:outline-none focus:border-[#E5B93F]"
                />
              </div>

              <div>
                <label className="block text-[#BBB] font-semibold mb-1">Discount Percentage (%)</label>
                <input
                  type="number"
                  min="0"
                  max="100"
                  value={couponForm.discountPercent}
                  onChange={(e) => setCouponForm({ ...couponForm, discountPercent: Number(e.target.value) })}
                  className="w-full bg-[#1C1C1C] border border-[#333] rounded-xl px-3 py-2 text-white focus:outline-none focus:border-[#E5B93F]"
                />
              </div>

              <div>
                <label className="block text-[#BBB] font-semibold mb-1">Minimum Order Amount (PKR)</label>
                <input
                  type="number"
                  value={couponForm.minOrderPKR}
                  onChange={(e) => setCouponForm({ ...couponForm, minOrderPKR: Number(e.target.value) })}
                  className="w-full bg-[#1C1C1C] border border-[#333] rounded-xl px-3 py-2 text-white focus:outline-none focus:border-[#E5B93F]"
                />
              </div>

              <div>
                <label className="block text-[#BBB] font-semibold mb-1">Description</label>
                <input
                  type="text"
                  placeholder="e.g. 25% discount on flash deal items"
                  value={couponForm.description}
                  onChange={(e) => setCouponForm({ ...couponForm, description: e.target.value })}
                  className="w-full bg-[#1C1C1C] border border-[#333] rounded-xl px-3 py-2 text-white focus:outline-none focus:border-[#E5B93F]"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-[#E5B93F] text-black font-extrabold rounded-xl hover:bg-[#F5CE62] mt-2 uppercase tracking-wider"
              >
                Create Promo Code
              </button>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
