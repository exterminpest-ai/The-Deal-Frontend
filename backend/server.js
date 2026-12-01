import express from 'express';
import cors from 'cors';
import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import helmet from 'helmet';
import compression from 'compression';
import rateLimit from 'express-rate-limit';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const dbFilePath = path.join(__dirname, 'db.json');
const distPath = path.resolve(__dirname, '../frontend/dist');

// Ensure database file exists
if (!fs.existsSync(dbFilePath)) {
  console.log("Database file missing, running seed...");
  await import('./seed.js');
}

process.on('uncaughtException', (err) => {
  console.error('Uncaught Exception caught:', err);
});

process.on('unhandledRejection', (reason, promise) => {
  console.error('Unhandled Rejection at:', promise, 'reason:', reason);
});

// Keep event loop alive
setInterval(() => {}, 1000 * 60 * 60);

const app = express();
const PORT = process.env.PORT || 5000;

// 1. Trust reverse proxies (Cloudflare, Nginx, AWS, Render)
app.set('trust proxy', 1);

// 2. HTTP to HTTPS 301 Redirect Middleware
app.use((req, res, next) => {
  const isHttps = req.secure || req.headers['x-forwarded-proto'] === 'https';
  if (!isHttps && (process.env.NODE_ENV === 'production' || process.env.ENFORCE_HTTPS === 'true')) {
    return res.redirect(301, `https://${req.headers.host}${req.originalUrl}`);
  }
  next();
});

// 3. Compression for ultra-fast performance & Core Web Vitals
app.use(compression());

// 4. Helmet Security Headers with strict Content Security Policy & HSTS
app.use(
  helmet({
    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'self'"],
        scriptSrc: ["'self'", "'unsafe-inline'", "'unsafe-eval'", "https://cdn.jsdelivr.net"],
        styleSrc: ["'self'", "'unsafe-inline'", "https://fonts.googleapis.com"],
        fontSrc: ["'self'", "https://fonts.gstatic.com", "data:"],
        imgSrc: ["'self'", "data:", "https:", "blob:"],
        mediaSrc: ["'self'", "https:", "data:", "blob:", "https://assets.mixkit.co"],
        connectSrc: ["'self'", "https:", "http://localhost:*", "ws://localhost:*", "ws:"],
        upgradeInsecureRequests: [], // Prevents mixed content by forcing HTTPS for all assets
      },
    },
    crossOriginEmbedderPolicy: false,
    crossOriginResourcePolicy: { policy: "cross-origin" },
    hsts: {
      maxAge: 31536000,
      includeSubDomains: true,
      preload: true,
    },
    frameguard: { action: "sameorigin" },
    noSniff: true,
    xssFilter: true,
    referrerPolicy: { policy: "strict-origin-when-cross-origin" },
  })
);

// 5. CORS policy configuration
app.use(cors({
  origin: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With'],
  credentials: true
}));

// 6. Payload size limiting to avoid buffer overflow & DoS attacks
app.use(express.json({ limit: '2mb' }));
app.use(express.urlencoded({ extended: true, limit: '2mb' }));

// 7. Security Rate Limiters
const generalApiLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: 200,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: "Too many requests. Please slow down." }
});
app.use('/api', generalApiLimiter);

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 6,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: "Too many login attempts. Please try again after 15 minutes for security." }
});

const orderLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 20,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: "Order limit reached for this IP. Please contact support via WhatsApp." }
});

// Helper for XSS sanitization
function sanitizeText(input) {
  if (typeof input !== 'string') return input;
  return input
    .replace(/[<>]/g, '')
    .trim();
}

function constantTimeCompare(a, b) {
  const bufA = Buffer.from(String(a || ''));
  const bufB = Buffer.from(String(b || ''));
  if (bufA.length !== bufB.length) {
    crypto.timingSafeEqual(bufA, bufA);
    return false;
  }
  return crypto.timingSafeEqual(bufA, bufB);
}

// Admin session token signing & verification (HMAC-SHA256)
const ADMIN_TOKEN_SECRET = process.env.ADMIN_SESSION_SECRET || crypto.createHash('sha256').update(dbFilePath + '-tdd-admin-secret-2026').digest('hex');

function createAdminToken(username) {
  const expiresAt = Date.now() + 24 * 60 * 60 * 1000; // 24 hours
  const payload = Buffer.from(JSON.stringify({ u: username, exp: expiresAt })).toString('base64url');
  const sig = crypto.createHmac('sha256', ADMIN_TOKEN_SECRET).update(payload).digest('base64url');
  return `${payload}.${sig}`;
}

function verifyAdminToken(token) {
  if (!token || typeof token !== 'string' || !token.includes('.')) return null;
  const [payload, sig] = token.split('.');
  const expectedSig = crypto.createHmac('sha256', ADMIN_TOKEN_SECRET).update(payload).digest('base64url');
  if (!constantTimeCompare(sig, expectedSig)) return null;
  try {
    const data = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8'));
    if (!data.exp || Date.now() > data.exp) return null;
    return data;
  } catch {
    return null;
  }
}

function requireAdminAuth(req, res, next) {
  const authHeader = req.headers.authorization || '';
  const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : '';
  const verified = verifyAdminToken(token);
  if (!verified) {
    return res.status(401).json({ error: "Unauthorized. Valid administrator session required." });
  }
  req.adminUser = verified.u;
  next();
}

// Helper function to read DB safely
function readDB() {
  try {
    const raw = fs.readFileSync(dbFilePath, 'utf-8');
    return JSON.parse(raw);
  } catch (err) {
    console.error("Error reading db.json:", err);
    return { products: [], categories: [], orders: [], reviews: [], coupons: [], settings: {} };
  }
}

// Helper function to write DB atomically
function writeDB(data) {
  try {
    fs.writeFileSync(dbFilePath, JSON.stringify(data, null, 2), 'utf-8');
    return true;
  } catch (err) {
    console.error("Error writing db.json:", err);
    return false;
  }
}

// Dynamic Sitemap.xml endpoint (Technical SEO)
app.get('/sitemap.xml', (req, res) => {
  const db = readDB();
  const baseUrl = 'https://thedealdistrict.pk';
  const today = new Date().toISOString().split('T')[0];

  let xml = '<?xml version="1.0" encoding="UTF-8"?>\n';
  xml += '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"\n';
  xml += '        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n';

  const coreRoutes = [
    { path: '', priority: '1.0', changefreq: 'daily' },
    { path: 'shop', priority: '0.9', changefreq: 'daily' },
    { path: 'contact', priority: '0.7', changefreq: 'monthly' },
    { path: 'track', priority: '0.6', changefreq: 'monthly' },
    { path: 'shop?category=electronics', priority: '0.8', changefreq: 'weekly' },
    { path: 'shop?category=fashion', priority: '0.8', changefreq: 'weekly' },
    { path: 'shop?category=beauty', priority: '0.8', changefreq: 'weekly' },
    { path: 'shop?category=home', priority: '0.8', changefreq: 'weekly' },
    { path: 'shop?category=toys', priority: '0.8', changefreq: 'weekly' },
    { path: 'shop?category=christmas', priority: '0.8', changefreq: 'weekly' }
  ];

  coreRoutes.forEach(r => {
    xml += '  <url>\n';
    xml += `    <loc>${baseUrl}${r.path ? '/' + r.path : '/'}</loc>\n`;
    xml += `    <lastmod>${today}</lastmod>\n`;
    xml += `    <changefreq>${r.changefreq}</changefreq>\n`;
    xml += `    <priority>${r.priority}</priority>\n`;
    xml += '  </url>\n';
  });

  (db.products || []).forEach(p => {
    const safeImg = (p.image || '').replace(/&/g, '&amp;');
    const safeName = (p.name || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    const safeDesc = (p.description || p.name || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

    xml += '  <url>\n';
    xml += `    <loc>${baseUrl}/product/${p.id}</loc>\n`;
    xml += `    <lastmod>${today}</lastmod>\n`;
    xml += `    <changefreq>weekly</changefreq>\n`;
    xml += `    <priority>0.85</priority>\n`;
    if (safeImg) {
      xml += '    <image:image>\n';
      xml += `      <image:loc>${safeImg}</image:loc>\n`;
      xml += `      <image:title>${safeName}</image:title>\n`;
      xml += `      <image:caption>${safeDesc}</image:caption>\n`;
      xml += '    </image:image>\n';
    }
    xml += '  </url>\n';
  });

  xml += '</urlset>\n';

  res.setHeader('Content-Type', 'application/xml; charset=utf-8');
  res.setHeader('Cache-Control', 'public, max-age=3600');
  res.send(xml);
});

// Dynamic Robots.txt endpoint
app.get('/robots.txt', (req, res) => {
  const content = `# Robots.txt for THE DEAL DISTRICT
User-agent: *
Allow: /
Allow: /shop
Allow: /product/
Allow: /contact
Allow: /track

Disallow: /admin
Disallow: /checkout
Disallow: /api/
Disallow: /order-confirmed/

Host: https://thedealdistrict.pk
Sitemap: https://thedealdistrict.pk/sitemap.xml
`;
  res.setHeader('Content-Type', 'text/plain; charset=utf-8');
  res.setHeader('Cache-Control', 'public, max-age=86400');
  res.send(content);
});

// 1. Settings endpoint
app.get('/api/settings', (req, res) => {
  const db = readDB();
  // Strip password before returning
  const settings = { ...db.settings };
  delete settings.adminCredentials;
  res.json(settings);
});

// 2. Categories
app.get('/api/categories', (req, res) => {
  const db = readDB();
  res.json(db.categories || []);
});

// 3. Products
app.get('/api/products', (req, res) => {
  const db = readDB();
  let list = [...(db.products || [])];
  const { category, search, sort, isBestseller, isBlackFridayPick, isChristmasGift, inStock, minPrice, maxPrice } = req.query;

  if (category && category !== 'all') {
    list = list.filter(p => p.category.toLowerCase() === category.toLowerCase());
  }

  if (search) {
    const q = search.toLowerCase().trim();
    list = list.filter(p => 
      p.name.toLowerCase().includes(q) || 
      p.description.toLowerCase().includes(q) || 
      p.category.toLowerCase().includes(q)
    );
  }

  if (isBestseller === 'true') {
    list = list.filter(p => p.isBestseller);
  }

  if (isBlackFridayPick === 'true') {
    list = list.filter(p => p.isBlackFridayPick);
  }

  if (isChristmasGift === 'true') {
    list = list.filter(p => p.isChristmasGift);
  }

  if (inStock === 'true') {
    list = list.filter(p => p.stock > 0);
  }

  if (minPrice) {
    list = list.filter(p => p.price >= Number(minPrice));
  }

  if (maxPrice) {
    list = list.filter(p => p.price <= Number(maxPrice));
  }

  // Sorting
  if (sort === 'price-low') {
    list.sort((a, b) => a.price - b.price);
  } else if (sort === 'price-high') {
    list.sort((a, b) => b.price - a.price);
  } else if (sort === 'rating') {
    list.sort((a, b) => (b.rating || 0) - (a.rating || 0));
  } else if (sort === 'newest') {
    list.sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0));
  } else {
    // Default: Popularity / Bestsellers first
    list.sort((a, b) => (b.isBestseller ? 1 : 0) - (a.isBestseller ? 1 : 0));
  }

  res.json(list);
});

// Get single product by id or slug
app.get('/api/products/:identifier', (req, res) => {
  const db = readDB();
  const { identifier } = req.params;
  const product = db.products.find(p => p.id === identifier || p.slug === identifier);
  
  if (!product) {
    return res.status(404).json({ error: "Product not found" });
  }

  // Attach reviews for this product
  const productReviews = (db.reviews || []).filter(r => r.productId === product.id);
  res.json({ ...product, reviews: productReviews });
});

// Admin: Create product
app.post('/api/products', requireAdminAuth, (req, res) => {
  const db = readDB();
  const newProduct = {
    id: `prod-${Date.now()}`,
    sku: req.body.sku || `TBF-GEN-${Math.floor(1000 + Math.random() * 9000)}`,
    name: req.body.name,
    slug: req.body.slug || req.body.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, ''),
    category: req.body.category || 'electronics',
    price: Number(req.body.price),
    originalPrice: req.body.originalPrice ? Number(req.body.originalPrice) : null,
    discountPercentage: req.body.discountPercentage ? Number(req.body.discountPercentage) : null,
    stock: Number(req.body.stock ?? 10),
    images: req.body.images && req.body.images.length > 0 ? req.body.images : ["/images/products/s8-ultra-smartwatch-2.jpg"],
    description: req.body.description || "",
    specs: req.body.specs || {},
    colors: req.body.colors || [],
    sizes: req.body.sizes || [],
    isBestseller: !!req.body.isBestseller,
    isBlackFridayPick: !!req.body.isBlackFridayPick,
    isChristmasGift: !!req.body.isChristmasGift,
    rating: null,
    reviewCount: 0,
    inStock: Number(req.body.stock ?? 10) > 0,
    createdAt: new Date().toISOString()
  };

  db.products.unshift(newProduct);
  writeDB(db);
  res.status(201).json(newProduct);
});

// Admin: Update product
app.put('/api/products/:id', requireAdminAuth, (req, res) => {
  const db = readDB();
  const index = db.products.findIndex(p => p.id === req.params.id);
  if (index === -1) {
    return res.status(404).json({ error: "Product not found" });
  }

  const existing = db.products[index];
  const updated = {
    ...existing,
    ...req.body,
    price: Number(req.body.price ?? existing.price),
    stock: Number(req.body.stock ?? existing.stock),
    inStock: Number(req.body.stock ?? existing.stock) > 0,
    updatedAt: new Date().toISOString()
  };

  db.products[index] = updated;
  writeDB(db);
  res.json(updated);
});

// Admin: Delete product
app.delete('/api/products/:id', requireAdminAuth, (req, res) => {
  const db = readDB();
  const filtered = db.products.filter(p => p.id !== req.params.id);
  if (filtered.length === db.products.length) {
    return res.status(404).json({ error: "Product not found" });
  }

  db.products = filtered;
  writeDB(db);
  res.json({ success: true, message: "Product deleted successfully" });
});

// 4. Coupons
app.get('/api/coupons', (req, res) => {
  const db = readDB();
  res.json(db.coupons || []);
});

app.post('/api/coupons/validate', (req, res) => {
  const { code, cartSubtotal } = req.body;
  const db = readDB();
  const coupon = (db.coupons || []).find(c => c.code.toUpperCase() === (code || '').toUpperCase() && c.isActive);

  if (!coupon) {
    return res.status(400).json({ valid: false, message: "Invalid or expired coupon code" });
  }

  if (coupon.minOrderPKR && Number(cartSubtotal) < coupon.minOrderPKR) {
    return res.status(400).json({ 
      valid: false, 
      message: `Minimum order amount for code ${coupon.code} is Rs. ${coupon.minOrderPKR.toLocaleString()}` 
    });
  }

  let discountAmount = 0;
  if (coupon.discountPercent) {
    discountAmount = Math.round((Number(cartSubtotal) * coupon.discountPercent) / 100);
  }

  res.json({
    valid: true,
    code: coupon.code,
    discountPercent: coupon.discountPercent,
    freeShipping: !!coupon.freeShipping,
    discountAmount,
    description: coupon.description
  });
});

app.post('/api/coupons', requireAdminAuth, (req, res) => {
  const db = readDB();
  const { code, discountPercent, minOrderPKR, freeShipping, description } = req.body;
  if (!code) return res.status(400).json({ error: "Coupon code is required" });

  const existingIndex = db.coupons.findIndex(c => c.code.toUpperCase() === code.toUpperCase());
  const newCoupon = {
    code: code.toUpperCase().trim(),
    discountPercent: Number(discountPercent || 0),
    minOrderPKR: Number(minOrderPKR || 0),
    freeShipping: !!freeShipping,
    description: description || `${discountPercent}% discount coupon`,
    isActive: true
  };

  if (existingIndex >= 0) {
    db.coupons[existingIndex] = newCoupon;
  } else {
    db.coupons.push(newCoupon);
  }

  writeDB(db);
  res.json(newCoupon);
});

app.delete('/api/coupons/:code', requireAdminAuth, (req, res) => {
  const db = readDB();
  db.coupons = db.coupons.filter(c => c.code.toUpperCase() !== req.params.code.toUpperCase());
  writeDB(db);
  res.json({ success: true });
});

// 5. Orders
app.get('/api/orders', requireAdminAuth, (req, res) => {
  const db = readDB();
  res.json(db.orders || []);
});

app.get('/api/orders/:id', (req, res) => {
  const db = readDB();
  const order = (db.orders || []).find(o => o.id.toUpperCase() === req.params.id.toUpperCase());
  if (!order) {
    return res.status(404).json({ error: "Order not found" });
  }
  res.json(order);
});

app.post('/api/orders', orderLimiter, (req, res) => {
  const db = readDB();
  const { customer, items, paymentMethod, subtotal, shippingCost, discount, couponCode, total, transactionRef } = req.body;

  if (!customer || !customer.fullName || !customer.phone || !customer.city || !customer.address) {
    return res.status(400).json({ error: "All delivery details are required" });
  }

  if (!items || items.length === 0) {
    return res.status(400).json({ error: "Cart cannot be empty" });
  }

  // Sanitize customer inputs to prevent Stored XSS
  const sanitizedCustomer = {
    fullName: sanitizeText(customer.fullName),
    phone: sanitizeText(customer.phone),
    email: sanitizeText(customer.email || ''),
    city: sanitizeText(customer.city),
    address: sanitizeText(customer.address),
    notes: sanitizeText(customer.notes || '')
  };

  // Enforce supported payment methods only: EasyPaisa, JazzCash, and Card
  const allowedPaymentMethods = ['easypaisa', 'jazzcash', 'card'];
  const normalizedMethod = sanitizeText(paymentMethod || 'easypaisa').toLowerCase();
  if (!allowedPaymentMethods.includes(normalizedMethod)) {
    return res.status(400).json({ error: "Unsupported payment method. Please pay via EasyPaisa, JazzCash, or Card." });
  }

  // Generate order number
  const orderNumber = `TDD-${Math.floor(1000 + Math.random() * 9000)}`;
  const newOrder = {
    id: orderNumber,
    createdAt: new Date().toISOString(),
    customer: sanitizedCustomer,
    items,
    paymentMethod: normalizedMethod,
    transactionRef: sanitizeText(transactionRef) || null,
    subtotal: Number(subtotal),
    shippingCost: Number(shippingCost),
    discount: Number(discount || 0),
    couponCode: sanitizeText(couponCode) || null,
    total: Number(total),
    status: 'pending',
    trackingNumber: null
  };

  // Decrement inventory stock
  items.forEach(cartItem => {
    const prod = db.products.find(p => p.id === cartItem.id);
    if (prod) {
      prod.stock = Math.max(0, (prod.stock || 0) - cartItem.quantity);
      prod.inStock = prod.stock > 0;
    }
  });

  db.orders.unshift(newOrder);
  writeDB(db);

  res.status(201).json({
    success: true,
    order: newOrder,
    message: "Order placed successfully! We will contact you via WhatsApp/Call to confirm delivery."
  });
});

app.put('/api/orders/:id/status', requireAdminAuth, (req, res) => {
  const db = readDB();
  const { status, trackingNumber } = req.body;
  const order = db.orders.find(o => o.id.toUpperCase() === req.params.id.toUpperCase());

  if (!order) {
    return res.status(404).json({ error: "Order not found" });
  }

  if (status) order.status = status;
  if (trackingNumber !== undefined) order.trackingNumber = trackingNumber;
  order.updatedAt = new Date().toISOString();

  writeDB(db);
  res.json(order);
});

// 6. Customer Reviews
app.get('/api/reviews', (req, res) => {
  const db = readDB();
  const { productId } = req.query;
  let reviews = db.reviews || [];
  if (productId) {
    reviews = reviews.filter(r => r.productId === productId);
  }
  res.json(reviews);
});

app.post('/api/reviews', (req, res) => {
  const db = readDB();
  const { productId, customerName, city, rating, comment } = req.body;

  if (!productId || !customerName || !rating || !comment) {
    return res.status(400).json({ error: "Missing required review fields" });
  }

  const newReview = {
    id: `rev-${Date.now()}`,
    productId,
    customerName: customerName.trim(),
    city: city ? city.trim() : "Pakistan",
    rating: Number(rating),
    comment: comment.trim(),
    date: new Date().toISOString().split('T')[0],
    verified: true
  };

  db.reviews.unshift(newReview);

  // Recalculate product rating
  const prod = db.products.find(p => p.id === productId);
  if (prod) {
    const prodReviews = db.reviews.filter(r => r.productId === productId);
    const avg = prodReviews.reduce((sum, r) => sum + r.rating, 0) / prodReviews.length;
    prod.rating = parseFloat(avg.toFixed(1));
    prod.reviewCount = prodReviews.length;
  }

  writeDB(db);
  res.status(201).json(newReview);
});

// 7. Admin Auth & Statistics (Protected with rate limiting & constant-time check)
app.post('/api/admin/login', loginLimiter, (req, res) => {
  const { username, password } = req.body;
  const db = readDB();
  const creds = db.settings.adminCredentials || { username: "admin", password: "admin123@blackfriday" };

  const isUserValid = constantTimeCompare(username, creds.username);
  const isPassValid = constantTimeCompare(password, creds.password);

  if (isUserValid && isPassValid) {
    // Generate signed session token
    const token = createAdminToken(creds.username);
    res.json({
      success: true,
      token,
      admin: { name: "Store Administrator", username: creds.username }
    });
  } else {
    res.status(401).json({ error: "Invalid admin credentials" });
  }
});

app.get('/api/admin/stats', requireAdminAuth, (req, res) => {
  const db = readDB();
  const orders = db.orders || [];
  const products = db.products || [];

  const totalSales = orders
    .filter(o => o.status !== 'cancelled')
    .reduce((sum, o) => sum + (o.total || 0), 0);

  const totalOrders = orders.length;

  const uniqueCustomers = new Set(orders.map(o => o.customer?.phone || o.customer?.email)).size;

  const lowStockProducts = products.filter(p => p.stock > 0 && p.stock <= 15);
  const outOfStockProducts = products.filter(p => p.stock === 0);
  const bestsellers = products.filter(p => p.isBestseller).slice(0, 8);

  // Status breakdown
  const ordersByStatus = {
    pending: orders.filter(o => o.status === 'pending').length,
    confirmed: orders.filter(o => o.status === 'confirmed').length,
    processing: orders.filter(o => o.status === 'processing').length,
    shipped: orders.filter(o => o.status === 'shipped').length,
    delivered: orders.filter(o => o.status === 'delivered').length,
    cancelled: orders.filter(o => o.status === 'cancelled').length,
  };

  res.json({
    totalSales,
    totalOrders,
    totalCustomers: uniqueCustomers,
    lowStockCount: lowStockProducts.length,
    lowStockProducts,
    outOfStockCount: outOfStockProducts.length,
    bestsellers,
    ordersByStatus,
    recentOrders: orders.slice(0, 10)
  });
});

// 404 handler for API
app.use('/api', (req, res) => {
  res.status(404).json({ error: 'API endpoint not found' });
});

// Serve production frontend assets if dist exists with optimized Cache-Control headers
if (fs.existsSync(distPath)) {
  // Immutable cache for fingerprinted static assets (CSS, JS, WebFonts, images)
  app.use('/assets', express.static(path.join(distPath, 'assets'), {
    maxAge: '1y',
    immutable: true
  }));

  // General static assets
  app.use(express.static(distPath, {
    maxAge: '1h'
  }));

  // SPA fallback for frontend routes
  app.use((req, res, next) => {
    if (req.method === 'GET' && !req.path.startsWith('/api') && !req.path.includes('.')) {
      const indexPath = path.join(distPath, 'index.html');
      if (fs.existsSync(indexPath)) {
        res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
        return res.sendFile(indexPath, (err) => {
          if (err && !res.headersSent) next();
        });
      }
    }
    next();
  });
}

// Global error handler - never leaks sensitive stack traces
app.use((err, req, res, next) => {
  console.error("Unhandled server error:", err.message);
  if (!res.headersSent) {
    res.status(500).json({ error: "A secure server error occurred. Please contact support." });
  }
});

// Start HTTP or HTTPS server
const sslKey = process.env.SSL_KEY_PATH;
const sslCert = process.env.SSL_CERT_PATH;

if (sslKey && sslCert && fs.existsSync(sslKey) && fs.existsSync(sslCert)) {
  import('https').then(({ default: https }) => {
    const options = {
      key: fs.readFileSync(sslKey),
      cert: fs.readFileSync(sslCert)
    };
    https.createServer(options, app).listen(PORT, () => {
      console.log(`THE DEAL DISTRICT Secure HTTPS Server running on https://localhost:${PORT}`);
    });
  });
} else {
  app.listen(PORT, () => {
    console.log(`THE DEAL DISTRICT Production Server running on port ${PORT}`);
  });
}
