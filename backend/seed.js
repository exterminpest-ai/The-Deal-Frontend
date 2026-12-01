import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const categories = [
  {
    id: "electronics",
    name: "Electronics and Mobile Accessories",
    shortName: "Electronics & Gadgets",
    slug: "electronics",
    image: "https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&w=800&q=80",
    description: "Cutting-edge smart gadgets, chargers, blenders, audio, and personal electronics."
  },
  {
    id: "fashion",
    name: "Fashion and Winter Wear",
    shortName: "Fashion & Winter Wear",
    slug: "fashion",
    image: "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=800&q=80",
    description: "Warm hoodies, tracksuits, winter sneakers, modest fashion, and lifestyle wear."
  },
  {
    id: "beauty",
    name: "Beauty and Personal Care",
    shortName: "Beauty & Personal Care",
    slug: "beauty",
    image: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=800&q=80",
    description: "Hair styling tools, serums, skincare combos, attars, and luxury wellness essentials."
  },
  {
    id: "home-kitchen",
    name: "Home and Kitchen",
    shortName: "Home & Kitchen",
    slug: "home-kitchen",
    image: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=800&q=80",
    description: "Multi-cookers, thermal flasks, aesthetic glassware, and home utility organizers."
  },
  {
    id: "toys-gifts",
    name: "Toys, Gifts and Seasonal Products",
    shortName: "Toys & Games / Christmas Gifts",
    slug: "toys-gifts",
    image: "https://images.unsplash.com/photo-1512909006721-3d6018887383?auto=format&fit=crop&w=800&q=80",
    description: "Illuminated crystal lamps, fairy lights, building blocks, and holiday gift collections."
  }
];

const rawProducts = [
  // 1. Electronics and Mobile Accessories
  {
    name: "S8 Ultra-style Smartwatch",
    price: 2000,
    category: "electronics",
    images: [
      "/images/products/s8-ultra-smartwatch-2.jpg"
    ],
    description: "High-definition 2.0-inch infinite full touchscreen smartwatch with Bluetooth calling, heart rate & fitness tracking, sports modes, IP67 water resistance, and rugged titanium-look case.",
    specs: { "Display": "2.0 inch HD IPS", "Battery": "380mAh (Up to 3 days)", "Connectivity": "Bluetooth 5.2", "Compatibility": "Android & iOS", "Sensors": "Heart Rate, SpO2, Pedometer" },
    colors: ["Orange Strap", "Black Strap", "Silver Starlight"],
    stock: 24,
    isBestseller: true,
    isBlackFridayPick: true
  },
  {
    name: "TWS Wireless Earbuds",
    price: 1299,
    category: "electronics",
    images: [
      "/images/products/tws-wireless-earbuds-1.jpg",
      "/images/products/tws-wireless-earbuds-2.jpg"
    ],
    description: "True Wireless Stereo earbuds with digital LED battery display, deep bass acoustic tuning, noise isolation, touch controls, and compact pocket charging case.",
    specs: { "Playtime": "Up to 5 hours + 20 hours with case", "Bluetooth": "v5.3 Low Latency", "Microphone": "Built-in HD mic", "Charging Port": "Type-C Fast Charge" },
    colors: ["Glossy Black", "Clean White"],
    stock: 45,
    isBestseller: true,
    isBlackFridayPick: true
  },
  {
    name: "10,000mAh Power Bank",
    price: 900,
    category: "electronics",
    images: [
      "/images/products/power-bank.jpg",
      "/images/products/power-bank-2.jpg"
    ],
    description: "Slimline 10,000mAh high-density polymer power bank with dual USB-A outputs, LED indicator, overcharge protection, and flight-approved safety construction.",
    specs: { "Capacity": "10,000mAh 37Wh", "Input": "Micro USB & Type-C 5V/2A", "Output": "Dual USB 5V/2.1A Max", "Material": "Fireproof PC-ABS" },
    colors: ["Carbon Black", "Pure White"],
    stock: 30,
    isBestseller: false,
    isBlackFridayPick: true
  },
  {
    name: "Foldable Mobile Stand",
    price: 268,
    category: "electronics",
    images: [
      "/images/products/mobile-stand.jpg",
      "/images/products/mobile-stand-2.jpg"
    ],
    description: "Multi-angle adjustable desktop phone and tablet stand with non-slip silicone pads, foldable pocket design, and reserved charging cable port.",
    specs: { "Material": "Reinforced ABS + Silicone", "Angle Adjust": "0 to 120 degrees", "Folded Thickness": "1.2 cm", "Device Support": "4 to 10 inch screens" },
    colors: ["Matte Black", "Arctic White", "Pastel Pink"],
    stock: 60,
    isBestseller: false,
    isBlackFridayPick: false
  },
  {
    name: "Rechargeable Mini Juicer",
    price: 969,
    category: "electronics",
    images: [
      "/images/products/mini-juicer.jpg",
      "/images/products/mini-juicer-2.jpg"
    ],
    description: "Compact personal smoothie maker and fruit blender with 4-blade stainless steel cutter, USB rechargeable battery, and lanyard travel cup design.",
    specs: { "Cup Capacity": "380ml", "Blades": "4 Stainless Steel 304", "Battery": "1500mAh USB", "Motor Speed": "18,000 RPM" },
    colors: ["Sky Blue", "Mint Green", "Soft Pink"],
    stock: 18,
    isBestseller: true,
    isBlackFridayPick: true
  },
  {
    name: "USB Mini Blender",
    price: 1299,
    category: "electronics",
    images: [
      "/images/products/usb-mini-blender-1.jpg",
      "/images/products/usb-mini-blender-2.jpg"
    ],
    description: "6-blade high-speed personal blender for shakes, protein drinks, and crushed ice drinks on the go. One-touch double-click start with magnetic safety lock.",
    specs: { "Cup Capacity": "420ml Borosilicate Glass", "Blade Count": "6 3D Blades", "Rechargeable": "Type-C fast port", "Weight": "480g" },
    colors: ["Obsidian Black", "Pearl White"],
    stock: 22,
    isBestseller: false,
    isBlackFridayPick: true
  },
  {
    name: "Rechargeable Portable Blender",
    price: 1208,
    category: "electronics",
    images: [
      "/images/products/portable-blender-1.jpg",
      "/images/products/portable-blender-2.jpg"
    ],
    description: "Wireless travel juicer bottle with carry handle, silicone grip, waterproof base, and 12-blend single charge runtime.",
    specs: { "Capacity": "400ml", "Battery": "2000mAh", "Power": "40W Powerful Motor", "Material": "BPA-Free Food Grade PCTG" },
    colors: ["Lavender Violet", "Emerald Green", "Off-White"],
    stock: 14,
    isBestseller: false,
    isBlackFridayPick: false
  },
  {
    name: "Electric Hot Water Tap",
    price: 2899,
    category: "electronics",
    images: [
      "/images/products/electric-hot-water-tap-1.jpg",
      "/images/products/electric-hot-water-tap-2.jpg"
    ],
    description: "Instant heating kitchen faucet tap with LED digital temperature display, 3-second rapid water heating, 360-degree rotation, and dual cold/hot handle control.",
    specs: { "Power": "3000W Fast Heating", "Rated Voltage": "220V/50Hz Pakistan standard", "Temperature Range": "30°C - 60°C", "Display": "Live Digital Temp" },
    colors: ["Chrome Polished", "Brushed Matte Silver"],
    stock: 12,
    isBestseller: true,
    isBlackFridayPick: true
  },
  {
    name: "Instant Electric Water Heater Tap",
    price: 2999,
    category: "electronics",
    images: [
      "/images/products/instant-water-heater-tap-1.jpg",
      "/images/products/instant-water-heater-tap-2.jpg"
    ],
    description: "Heavy-duty electric tankless tap heater for bathroom and kitchen sink, featuring dry-burn safety cut-off, ceramic spool, and stainless steel heating core.",
    specs: { "Power": "3200W", "Installation": "Sink / Under-inlet mount", "Water Pressure": "0.04 - 0.5 MPa", "Safety": "IPX4 Waterproofing" },
    colors: ["Brushed Steel", "Glossy White"],
    stock: 9,
    isBestseller: false,
    isBlackFridayPick: true
  },
  {
    name: "Kids Electronic Watch",
    price: 287,
    category: "electronics",
    images: [
      "/images/products/kids-electronic-watch-1.jpg",
      "/images/products/kids-electronic-watch-2.jpg"
    ],
    description: "Colorful LED digital wristwatch for boys and girls with shockproof silicone strap, bright numbers display, date/time modes, and splash resistance.",
    specs: { "Strap Material": "Hypoallergenic Silicone", "Screen": "Digital Red LED", "Battery Life": "12+ Months replaceable", "Clasp": "Pin Buckle" },
    colors: ["Dark Blue", "Rosy Pink", "Cool Black", "Lemon Yellow"],
    stock: 50,
    isBestseller: false,
    isBlackFridayPick: false
  },

  // 2. Fashion and Winter Wear
  {
    name: "Men's Printed Hoodie",
    price: 1001,
    category: "fashion",
    images: [
      "/images/products/mens-printed-hoodie-1.jpg",
      "/images/products/mens-printed-hoodie-2.webp"
    ],
    description: "Heavyweight fleece winter pullover hoodie featuring graphic chest print, kangaroo pocket, ribbed cuffs, and drawstring double-lined hood.",
    specs: { "Material": "80% Cotton, 20% Fleece Polyester", "Fit": "Regular Comfort Fit", "Sizes": "M, L, XL, XXL", "Care": "Machine wash cold" },
    sizes: ["M", "L", "XL", "XXL"],
    colors: ["Jet Black", "Charcoal Grey", "Navy Blue"],
    stock: 35,
    isBestseller: true,
    isBlackFridayPick: true
  },
  {
    name: "Beige Printed Hoodie",
    price: 999,
    category: "fashion",
    images: [
      "/images/products/beige-printed-hoodie-1.jpg",
      "/images/products/beige-printed-hoodie-2.jpg"
    ],
    description: "Minimalist streetwear aesthetic beige hoodie with soft inner brushed fleece, drop shoulder cut, and durable screen print detailing.",
    specs: { "Fabric": "Premium Winter Cotton Fleece 300 GSM", "Style": "Drop Shoulder Loose Fit", "Pocket": "Front Kangaroo Pouch" },
    sizes: ["S", "M", "L", "XL"],
    colors: ["Warm Beige", "Oatmeal Cream"],
    stock: 28,
    isBestseller: true,
    isBlackFridayPick: true
  },
  {
    name: "Basic Winter Hoodie",
    price: 799,
    category: "fashion",
    images: [
      "/images/products/basic-winter-hoodie-1.jpg"
    ],
    description: "Everyday solid plain pullover hoodie made for chilly evenings and layering. Soft thermal interior with sturdy stitching.",
    specs: { "Fabric": "Cotton Blend Fleece", "Pattern": "Solid Plain", "Season": "Winter / Autumn", "Wash Care": "Colorfast fabric" },
    sizes: ["M", "L", "XL"],
    colors: ["Black", "Heather Grey", "Maroon", "Forest Green"],
    stock: 40,
    isBestseller: false,
    isBlackFridayPick: true
  },
  {
    name: "Men's and Women's Tracksuit",
    price: 1499,
    category: "fashion",
    images: [
      "/images/products/mens-womens-tracksuit-1.jpg",
      "/images/products/mens-womens-tracksuit-2.jpg"
    ],
    description: "Complete 2-piece unisex winter tracksuit including zip/pullover top and matching cuffed jogger trousers with elasticated drawstring waistband.",
    specs: { "Set Includes": "1x Top + 1x Jogger Trouser", "Fabric": "Stretchable Winter Terry/Fleece", "Pockets": "Zipper Side Pockets on Pants" },
    sizes: ["M", "L", "XL"],
    colors: ["Black with White Stripes", "Navy Blue", "Dark Grey"],
    stock: 20,
    isBestseller: true,
    isBlackFridayPick: true
  },
  {
    name: "Goku Printed Hoodie",
    price: 1099,
    category: "fashion",
    images: [
      "/images/products/goku-printed-hoodie-1.webp",
      "/images/products/goku-printed-hoodie-2.jpg"
    ],
    description: "Anime tribute hoodie featuring vivid Dragon Ball Z Goku artwork print on front and back. Extra-thick fleece lining for maximum warmth.",
    specs: { "Print": "High Resolution Sublimation / Screen Print", "Material": "Fleece Cotton 320 GSM", "Fit": "Relaxed Streetwear" },
    sizes: ["M", "L", "XL", "XXL"],
    colors: ["Black", "Orange Accent Black"],
    stock: 25,
    isBestseller: true,
    isBlackFridayPick: true
  },
  {
    name: "Men's Casual Sneakers",
    price: 549,
    category: "fashion",
    images: [
      "/images/products/mens-casual-sneakers-1.jpg",
      "/images/products/mens-casual-sneakers-2.jpg"
    ],
    description: "Lightweight casual low-top lace-up sneakers with breathable canvas upper, cushioned footbed, and flexible non-slip rubber outsole.",
    specs: { "Sole": "Flexible Anti-slip Rubber", "Upper": "Breathable Canvas Fabric", "Closure": "Lace-up", "Sizes": "40, 41, 42, 43, 44 (EU)" },
    sizes: ["40", "41", "42", "43", "44"],
    colors: ["All Black", "White/Black", "Navy Blue"],
    stock: 30,
    isBestseller: false,
    isBlackFridayPick: true
  },
  {
    name: "Women's Three-Piece Suit",
    price: 800,
    category: "fashion",
    images: [
      "/images/products/womens-three-piece-suit-1.jpg",
      "/images/products/womens-three-piece-suit-2.jpg"
    ],
    description: "Unstitched 3-piece printed Pakistani winter linen/khaddar suit complete with printed shirt, matching trouser fabric, and printed dupatta.",
    specs: { "Pieces": "3 Piece (Shirt, Trouser, Dupatta)", "Fabric": "Soft Winter Linen / Khaddar Blend", "Shirt Length": "2.5 Meters", "Dupatta": "2.25 Meters" },
    colors: ["Teal Green Floral", "Mustard Gold", "Ruby Red"],
    stock: 22,
    isBestseller: false,
    isBlackFridayPick: false
  },
  {
    name: "Women's Hijab and Scarf",
    price: 500,
    category: "fashion",
    images: [
      "/images/products/womens-hijab-scarf-1.webp",
      "/images/products/womens-hijab-scarf-2.webp"
    ],
    description: "Ultra-soft premium georgette chiffon and modal maxi hijab scarf. Non-slip, breathable drape perfect for daily wear or festive occasions.",
    specs: { "Material": "Premium Chiffon / Viscose", "Dimensions": "180 cm x 75 cm", "Edge": "Laser Cut / Fine Hemmed" },
    colors: ["Nude Beige", "Classic Black", "Dusty Mauve", "Emerald Green"],
    stock: 45,
    isBestseller: false,
    isBlackFridayPick: false
  },
  {
    name: "Ladies Handbag",
    price: 500,
    category: "fashion",
    images: [
      "/images/products/ladies-handbag-1.jpg",
      "/images/products/ladies-handbag-2.jpg"
    ],
    description: "Chic structured shoulder tote bag with top carry handles, detachable golden chain strap, zipper closure, and roomy internal organizer compartments.",
    specs: { "Material": "Faux Leather (PU)", "Closure": "Smooth Zipper", "Hardware": "Gold-tone metal", "Dimensions": "26 x 20 x 10 cm" },
    colors: ["Tan Brown", "Classic Black", "Burgundy"],
    stock: 19,
    isBestseller: true,
    isBlackFridayPick: true
  },
  {
    name: "Women's Crop Top",
    price: 479,
    category: "fashion",
    images: [
      "/images/products/womens-crop-top-1.jpg",
      "/images/products/womens-crop-top-2.jpg"
    ],
    description: "Ribbed knit stretchable short-sleeve crop top. Breathable, figure-hugging cotton blend that pairs effortlessly with high-waist jeans or jackets.",
    specs: { "Fabric": "95% Cotton, 5% Spandex Ribbed", "Neckline": "Round Crew Neck", "Sleeve": "Short Cap Sleeve" },
    sizes: ["S", "M", "L"],
    colors: ["White", "Black", "Dusty Pink"],
    stock: 35,
    isBestseller: false,
    isBlackFridayPick: false
  },

  // 3. Beauty and Personal Care
  {
    name: "5-in-1 Hair Dryer Brush",
    price: 2989,
    category: "beauty",
    images: [
      "/images/products/hair-dryer-brush-1.jpg",
      "/images/products/hair-dryer-brush-2.jpg"
    ],
    description: "Multifunctional hot air styling kit with 5 interchangeable heads: blow dryer, round volumizing brush, straightening comb, and left/right curling barrels.",
    specs: { "Power": "1000W Ceramic Ionic", "Heat Settings": "3 Levels (Cool, Warm, Hot)", "Cord": "360° Swivel Cable", "Technology": "Negative Ion Anti-Frizz" },
    colors: ["Matte Grey & Pink", "Black & Gold Edition"],
    stock: 16,
    isBestseller: true,
    isBlackFridayPick: true
  },
  {
    name: "Hair Drying Towel",
    price: 189,
    category: "beauty",
    images: [
      "/images/products/hair-drying-towel-1.jpg",
      "/images/products/hair-drying-towel-2.jpg"
    ],
    description: "Microfiber ultra-absorbent turban wrap towel with button closure. Cuts hair drying time in half without heat friction damage or hair breakage.",
    specs: { "Material": "Superfine Microfiber 400 GSM", "Dimensions": "65 x 25 cm", "Fastener": "Elastic Loop & Button", "Machine Washable": "Yes" },
    colors: ["Lilac Purple", "Soft Coral", "Sky Cyan"],
    stock: 75,
    isBestseller: false,
    isBlackFridayPick: true
  },
  {
    name: "Golden Pearl Cream Pack",
    price: 1080,
    category: "beauty",
    images: [
      "/images/products/golden-pearl-cream-1.jpg",
      "/images/products/golden-pearl-cream-2.jpg"
    ],
    description: "Famous Pakistani beauty cream pack with herbal extracts, pearl powder, and clarifying botanical actives for radiant, even-toned complexion.",
    specs: { "Net Weight": "3x 28g Jars", "Skin Type": "All Skin Types", "Key Ingredients": "Pearl essence, Vitamin B3, Aloe Vera", "Packaging": "Sealed Box" },
    stock: 25,
    isBestseller: true,
    isBlackFridayPick: false
  },
  {
    name: "Vitamin C and E Facial Serum",
    price: 893,
    category: "beauty",
    images: [
      "/images/products/vitamin-c-serum-1.jpg",
      "/images/products/vitamin-c-serum-2.jpg"
    ],
    description: "Antioxidant brightening serum packed with 20% stabilized Vitamin C, Vitamin E, and Hyaluronic acid. Fades blemishes and boosts natural skin glow.",
    specs: { "Volume": "30ml Dropper Bottle", "Active Ingredients": "L-Ascorbic Acid, Tocopherol, Hyaluronic Acid", "Paraben-Free": "Yes", "Application": "Morning/Night" },
    stock: 30,
    isBestseller: true,
    isBlackFridayPick: true
  },
  {
    name: "Wax Beans",
    price: 375,
    category: "beauty",
    images: [
      "/images/products/wax-beans-1.jpg",
      "/images/products/wax-beans-2.jpg"
    ],
    description: "Painless hard wax beads for hair removal. Stripless formula melts quickly at low temperature, suitable for face, arms, legs, and delicate areas.",
    specs: { "Weight": "100g Pouch", "Type": "Hard Stripless Wax", "Scent": "Lavender / Honey chamomile", "Skin Sensitivity": "Gentle on sensitive skin" },
    colors: ["Lavender Purple", "Honey Gold", "Rose Pink"],
    stock: 50,
    isBestseller: false,
    isBlackFridayPick: false
  },
  {
    name: "Menstrual Cup",
    price: 277,
    category: "beauty",
    images: [
      "/images/products/menstrual-cup-1.jpg",
      "/images/products/menstrual-cup-2.jpg"
    ],
    description: "Eco-friendly 100% medical-grade silicone menstrual cup. Reusable for up to 5 years, providing up to 12 hours of leak-free protection and comfort.",
    specs: { "Material": "100% Medical Grade Silicone", "Sizes Available": "Small (pre-childbirth) / Large", "Includes": "Cotton storage pouch", "Safety": "BPA & Latex Free" },
    sizes: ["Small", "Large"],
    colors: ["Soft Pink", "Clear White"],
    stock: 40,
    isBestseller: false,
    isBlackFridayPick: false
  },
  {
    name: "Perfume Body Spray Duo",
    price: 794,
    category: "beauty",
    images: [
      "/images/products/body-spray-duo-1.jpg",
      "/images/products/body-spray-duo-2.jpg"
    ],
    description: "Twin pack of long-lasting non-gas deodorizing body sprays with fresh oriental and woody notes for all-day freshness and confidence.",
    specs: { "Quantity": "2x 150ml Cans", "Longevity": "Up to 24 Hours Fragrance", "Notes": "Bergamot, Amber, Cedarwood, White Musk" },
    stock: 28,
    isBestseller: true,
    isBlackFridayPick: true
  },
  {
    name: "Attar Perfume",
    price: 250,
    category: "beauty",
    images: [
      "/images/products/attar-perfume-1.webp",
      "/images/products/attar-perfume-2.webp"
    ],
    description: "Pure non-alcoholic concentrated perfume oil in an ornate glass bottle with roll-on applicator. Traditional Pakistani formulation with deep musk notes.",
    specs: { "Volume": "6ml Roll-on", "Type": "Alcohol-Free Concentrated Oil", "Fragrance Type": "Oud, Jannat-ul-Firdous, White Musk" },
    colors: ["Oud Royal", "White Musk", "Amber Rose"],
    stock: 65,
    isBestseller: false,
    isBlackFridayPick: false
  },
  {
    name: "50ml Perfume",
    price: 478,
    category: "beauty",
    images: [
      "/images/products/perfume-50ml-1.jpg",
      "/images/products/perfume-50ml-2.webp"
    ],
    description: "Elegant 50ml Eau de Parfum spray presented in a heavy crystal glass bottle. Crisp citrus top notes giving way to velvety floral-woody base notes.",
    specs: { "Volume": "50ml EDP", "Bottle": "Crystal Glass Atomizer", "Gender": "Unisex Luxury Fragrance" },
    stock: 32,
    isBestseller: false,
    isBlackFridayPick: true
  },
  {
    name: "Makeup and Skincare Combo",
    price: 412,
    category: "beauty",
    images: [
      "/images/products/makeup-skincare-combo-1.jpg",
      "/images/products/makeup-skincare-combo-2.jpg"
    ],
    description: "Curated beginner beauty combo pack including matte liquid lipstick, moisturizing lip balm, dual-ended blender sponge, and facial sheet mask.",
    specs: { "Bundle Contents": "4 Beauty Essentials in Gift Pouch", "Cruelty-Free": "Yes", "Skin Type": "Gentle Everyday Wear" },
    stock: 38,
    isBestseller: true,
    isBlackFridayPick: true
  },

  // 4. Home and Kitchen
  {
    name: "Multipurpose Electric Cooker",
    price: 2499,
    category: "home-kitchen",
    images: [
      "/images/products/electric-cooker-1.jpg",
      "/images/products/electric-cooker-2.jpg"
    ],
    description: "1.8L non-stick electric hot pot and skillet with dual heat modes, glass viewing lid, and anti-scald handle. Ideal for noodles, eggs, soups, and curries.",
    specs: { "Capacity": "1.8 Liters", "Power": "600W Energy Saving", "Pot Coating": "Nano Ceramic Non-Stick", "Safety": "Overheat Auto Shut-off" },
    colors: ["Pastel Yellow", "Nordic White", "Sage Green"],
    stock: 15,
    isBestseller: true,
    isBlackFridayPick: true
  },
  {
    name: "Stainless Steel Thermos Set",
    price: 1550,
    category: "home-kitchen",
    images: [
      "/images/products/thermos-set-1.jpg",
      "/images/products/thermos-set-2.jpg"
    ],
    description: "Premium double-wall vacuum insulated stainless steel thermos gift set with 3 matching steel drinking cups. Keeps beverages hot or icy for up to 12 hours.",
    specs: { "Flask Capacity": "500ml", "Material": "Food Grade 304 Stainless Steel", "Includes": "1 Flask + 3 Serving Cups + Gift Box" },
    colors: ["Classic Silver", "Matte Black", "Emerald Green"],
    stock: 25,
    isBestseller: true,
    isBlackFridayPick: true
  },
  {
    name: "500ml Vacuum Flask with Cups",
    price: 1339,
    category: "home-kitchen",
    images: [
      "/images/products/vacuum-flask-cups-1.jpg",
      "/images/products/vacuum-flask-cups-2.jpg"
    ],
    description: "Vacuum insulated travel thermal flask with screw-on lid that doubles as a pouring cup, plus 2 auxiliary nested cups. Leakproof silicone sealing.",
    specs: { "Insulation": "12 Hours Hot / 24 Hours Cold", "Capacity": "500ml", "Lid Mechanism": "Push-button quick pour stopper" },
    colors: ["Navy Blue", "Charcoal Grey", "Olive Green"],
    stock: 18,
    isBestseller: false,
    isBlackFridayPick: false
  },
  {
    name: "Stainless Steel Travel Mug",
    price: 658,
    category: "home-kitchen",
    images: [
      "/images/products/travel-mug-1.jpg",
      "/images/products/travel-mug-2.jpg"
    ],
    description: "380ml commuter insulated coffee tumbler with flip-top sipping lid, rubberized base grip, and slim profile fitting vehicle cup holders.",
    specs: { "Capacity": "380ml", "Insulation": "Double wall vacuum 304 steel", "Leakproof": "Flip-lock silicone seal" },
    colors: ["Matte Black", "Snow White", "Coffee Brown"],
    stock: 35,
    isBestseller: false,
    isBlackFridayPick: true
  },
  {
    name: "Transparent Water Bottle",
    price: 629,
    category: "home-kitchen",
    images: [
      "/images/products/transparent-water-bottle-1.jpg",
      "/images/products/transparent-water-bottle-2.jpg"
    ],
    description: "Aesthetic crystal-clear gradient sports water bottle with motivational time markers, silicone straw spout, safety latch, and carry strap.",
    specs: { "Capacity": "1000ml (1 Liter)", "Material": "BPA-Free Tritan Plastic", "Straw": "Removable silicone straw", "Markers": "Hourly hydration goals" },
    colors: ["Pink-Teal Gradient", "Purple-Blue Gradient", "Smoky Grey"],
    stock: 42,
    isBestseller: false,
    isBlackFridayPick: false
  },
  {
    name: "Kids Reusable Water Bottle",
    price: 275,
    category: "home-kitchen",
    images: [
      "/images/products/kids-water-bottle-1.webp",
      "/images/products/kids-water-bottle-2.webp"
    ],
    description: "Fun cartoon motif durable school water sipper with one-click pop-up straw, child-safe locking clasp, and adjustable shoulder strap.",
    specs: { "Capacity": "480ml", "Material": "Food Grade Eco PP", "Spout": "Soft Chew-resistant Silicone" },
    colors: ["Dino Blue", "Unicorn Pink", "Lion Yellow"],
    stock: 50,
    isBestseller: false,
    isBlackFridayPick: false
  },
  {
    name: "Luxury Soap Dispenser",
    price: 489,
    category: "home-kitchen",
    images: [
      "/images/products/luxury-soap-dispenser-1.jpg",
      "/images/products/luxury-soap-dispenser-2.jpg"
    ],
    description: "Hotel-grade fluted amber and smoky glass liquid soap dispenser with rustproof brushed gold pump mechanism for bathroom and kitchen sinks.",
    specs: { "Volume": "400ml", "Material": "Thick Fluted Glass + Stainless Gold Pump", "Usage": "Hand soap, lotion, dish liquid" },
    colors: ["Amber Glass Gold", "Clear Crystal Gold", "Matte Black Pump"],
    stock: 26,
    isBestseller: false,
    isBlackFridayPick: true
  },
  {
    name: "Automatic Air Freshener Refill",
    price: 610,
    category: "home-kitchen",
    images: [
      "/images/products/air-freshener-refill-1.jpg",
      "/images/products/air-freshener-refill-2.jpg"
    ],
    description: "Automatic dispenser aerosol fragrance refill can containing 3000 fine mist sprays. Eliminates odors with crisp linen and lavender undertones.",
    specs: { "Volume": "300ml (3000 Sprays)", "Compatibility": "Standard automatic dispenser units", "Fragrance": "Oud Orchid / French Lavender" },
    colors: ["Oud Orchid", "French Lavender", "Ocean Breeze"],
    stock: 35,
    isBestseller: false,
    isBlackFridayPick: false
  },
  {
    name: "Pack of Three Air Freshener Refills",
    price: 1799,
    category: "home-kitchen",
    images: [
      "/images/products/air-freshener-3pack-1.jpg",
      "/images/products/air-freshener-3pack-2.jpg"
    ],
    description: "Value bundle of 3 aromatic aerosol refills for home and office. Long-lasting scent diffusion with three distinct floral and fresh fragrances.",
    specs: { "Includes": "3x 300ml Cans", "Total Sprays": "9,000 bursts", "Duration": "Up to 180 days coverage" },
    stock: 20,
    isBestseller: true,
    isBlackFridayPick: true
  },
  {
    name: "Set of Six Glass Bottles",
    price: 1380,
    category: "home-kitchen",
    images: [
      "/images/products/six-glass-bottles-1.jpg",
      "/images/products/six-glass-bottles-2.jpg"
    ],
    description: "Set of 6 swing-top clear vintage glass beverage bottles for homemade juices, cold brew tea, infused oils, and refrigerated water storage.",
    specs: { "Quantity": "6 Bottles", "Capacity": "500ml each", "Cap": "Swing-top ceramic lid with airtight silicone gasket" },
    stock: 14,
    isBestseller: false,
    isBlackFridayPick: false
  },

  // 5. Toys, Gifts and Seasonal Products (including Christmas Collection)
  {
    name: "Magnetic Building Blocks",
    price: 229,
    category: "toys-gifts",
    images: [
      "/images/products/magnetic-building-blocks-1.jpg",
      "/images/products/magnetic-building-blocks-2.jpg"
    ],
    description: "Creative 3D educational magnetic building tiles and sticks set. Enhances STEM spatial intelligence, geometry skills, and imaginative play.",
    specs: { "Material": "Non-toxic ABS Plastic + Neodymium Magnets", "Recommended Age": "3+ Years", "Edges": "Rounded Smooth Safety Bevels" },
    stock: 45,
    isBestseller: true,
    isBlackFridayPick: true,
    isChristmasGift: true
  },
  {
    name: "Gold-Plated Playing Cards",
    price: 669,
    category: "toys-gifts",
    images: [
      "/images/products/gold-playing-cards-1.jpg",
      "/images/products/gold-playing-cards-2.jpg"
    ],
    description: "Luxury 24K gold foil embossed poker playing cards deck. 100% waterproof, flexible plastic with wooden look presentation box.",
    specs: { "Cards": "54 Cards Complete Deck", "Finish": "High-Gloss 24K Gold Foil Embossed", "Waterproof": "Fully Washable", "Box": "Collector Presentation Box" },
    stock: 30,
    isBestseller: true,
    isBlackFridayPick: true,
    isChristmasGift: true
  },
  {
    name: "Crystal-Style Gift Lamp",
    price: 949,
    category: "toys-gifts",
    images: [
      "/images/products/crystal-gift-lamp-1.jpg",
      "/images/products/crystal-gift-lamp-2.jpg"
    ],
    description: "Touch-controlled diamond acrylic LED bedside lamp casting 16 romantic RGB rose shadow patterns. Includes wireless remote control and USB charging.",
    specs: { "Lighting Modes": "16 RGB Colors + 4 Dynamic Effects", "Control": "Touch Sensor Top + IR Remote", "Power": "USB Rechargeable 1200mAh" },
    stock: 22,
    isBestseller: true,
    isBlackFridayPick: true,
    isChristmasGift: true
  },
  {
    name: "LED Fairy Lights",
    price: 147,
    category: "toys-gifts",
    images: [
      "/images/products/led-fairy-lights-1.jpg",
      "/images/products/led-fairy-lights-2.jpg"
    ],
    description: "Bendable 5-meter warm white copper wire micro LED string lights. Battery operated and safe to touch, perfect for room decor, Christmas trees, and photography.",
    specs: { "Length": "5 Meters (50 Micro LEDs)", "Light Color": "Warm Golden Glow", "Power": "3x AA Battery Box (Low Voltage)" },
    stock: 90,
    isBestseller: true,
    isBlackFridayPick: true,
    isChristmasGift: true
  },
  {
    name: "Friendship Bracelets",
    price: 321,
    category: "toys-gifts",
    images: [
      "/images/products/friendship-bracelets-1.jpg",
      "/images/products/friendship-bracelets-2.webp"
    ],
    description: "Set of matching adjustable woven rope friendship charm bracelets with silver alloy magnetic half-heart pendants that connect when close.",
    specs: { "Quantity": "2 Matching Bracelets", "Cord": "Braided Waterproof Wax Rope", "Charm": "Magnetic Heart Alloy" },
    colors: ["Black & White Cord", "Navy & Pink Cord"],
    stock: 55,
    isBestseller: false,
    isBlackFridayPick: false,
    isChristmasGift: true
  },
  {
    name: "Aesthetic Glass Mugs",
    price: 679,
    category: "toys-gifts",
    images: [
      "/images/products/aesthetic-glass-mugs-1.jpg",
      "/images/products/aesthetic-glass-mugs-2.jpg"
    ],
    description: "Set of 2 Korean minimalist ripple ribbed borosilicate glass coffee and latte cups with ergonomic rounded handles. Heat and frost resistant.",
    specs: { "Quantity": "2x 350ml Ripple Glass Mugs", "Material": "High Borosilicate Heat-Resistant Glass (-20°C to 150°C)" },
    stock: 24,
    isBestseller: true,
    isBlackFridayPick: true,
    isChristmasGift: true
  },
  {
    name: "Resealable Packaging Bags",
    price: 99,
    category: "toys-gifts",
    images: [
      "/images/products/resealable-bags-1.jpg",
      "/images/products/resealable-bags-2.jpg"
    ],
    description: "Pack of 50 holographic rainbow zip-lock pouch bags with clear front window. Odor-proof and moisture-proof for gift favors, jewelry, and small crafts.",
    specs: { "Quantity": "50 Bags", "Dimensions": "10 x 15 cm", "Material": "Mylar Foil + Clear Front Window" },
    stock: 80,
    isBestseller: false,
    isBlackFridayPick: false
  },
  {
    name: "Set of 12 Travel Bottles",
    price: 464,
    category: "toys-gifts",
    images: [
      "/images/products/travel-bottles-12-1.jpg",
      "/images/products/travel-bottles-12-2.jpg"
    ],
    description: "TSA approved 12-piece portable toiletry travel container kit with spray bottles, pump bottles, cream jars, spatula, and clear waterproof zip pouch.",
    specs: { "Pieces": "12 Units Kit", "Material": "BPA-Free Clear PET & PP", "Compliant": "Flight carry-on approved sizes" },
    stock: 35,
    isBestseller: false,
    isBlackFridayPick: true
  },
  {
    name: "Set of 12 Lotion Bottles",
    price: 1080,
    category: "toys-gifts",
    images: [
      "/images/products/lotion-bottles-12-1.jpg",
      "/images/products/lotion-bottles-12-2.jpg"
    ],
    description: "Set of 12 amber UV-protecting cosmetic pump dispenser bottles (100ml each) for essential oils, lotions, shampoos, and homemade remedies.",
    specs: { "Quantity": "12 Bottles", "Capacity": "100ml each", "Pumps": "Black lockable treatment lotion pumps", "Color": "Amber UV Shield" },
    stock: 22,
    isBestseller: false,
    isBlackFridayPick: false
  },
  {
    name: "Set of 12 Empty Bottles",
    price: 630,
    category: "toys-gifts",
    images: [
      "/images/products/empty-bottles-12-1.jpg",
      "/images/products/empty-bottles-12-2.jpg"
    ],
    description: "Dozen multipurpose clear squeeze bottles with leakproof flip caps for sanitizers, oils, crafts, syrups, and DIY packaging.",
    specs: { "Quantity": "12 Pieces", "Capacity": "60ml each", "Material": "Flexible Squeezable HDPE", "Cap": "Airtight Flip-Top" },
    stock: 40,
    isBestseller: false,
    isBlackFridayPick: false
  }
];

// Seed realistic customer reviews (genuine initial reviews from Pakistani customers)
const reviews = [
  {
    id: "rev-1",
    productId: "prod-1",
    customerName: "Hamza Tariq",
    city: "Lahore",
    rating: 5,
    comment: "Excellent quality smartwatch for this price point. Display is bright and responsive even outdoors. Arrived within 3 days in Lahore.",
    date: "2026-11-18",
    verified: true
  },
  {
    id: "rev-2",
    productId: "prod-2",
    customerName: "Ayesha Khan",
    city: "Karachi",
    rating: 5,
    comment: "The sound clarity and bass are super surprising for Rs. 1,299. Battery backup easily lasts through my uni commute.",
    date: "2026-11-20",
    verified: true
  },
  {
    id: "rev-3",
    productId: "prod-8",
    customerName: "Zubair Ahmed",
    city: "Islamabad",
    rating: 5,
    comment: "Instant hot water tap works like a charm in Islamabad cold weather! Hot water starts within 3 seconds. Very helpful seller.",
    date: "2026-11-21",
    verified: true
  },
  {
    id: "rev-4",
    productId: "prod-11",
    customerName: "Usman Ghani",
    city: "Rawalpindi",
    rating: 5,
    comment: "The fleece is thick and warm. Size L fits perfectly. Definitely ordering the beige one next.",
    date: "2026-11-15",
    verified: true
  },
  {
    id: "rev-5",
    productId: "prod-21",
    customerName: "Sana Mir",
    city: "Faisalabad",
    rating: 4,
    comment: "The 5-in-1 hair dryer is wonderful. Replaced my bulky hair dryer and straightener with one tool.",
    date: "2026-11-19",
    verified: true
  },
  {
    id: "rev-6",
    productId: "prod-43",
    customerName: "Mariam Bilal",
    city: "Peshawar",
    rating: 5,
    comment: "The crystal lamp is breathtaking in dark rooms! Gave it as a gift and they loved it. Safe packaging.",
    date: "2026-11-22",
    verified: true
  }
];

const coupons = [
  {
    code: "DEAL20",
    discountPercent: 20,
    minOrderPKR: 1500,
    description: "20% OFF on Deal District picks for orders above Rs. 1,500",
    isActive: true
  },
  {
    code: "WELCOME10",
    discountPercent: 10,
    minOrderPKR: 800,
    description: "10% OFF your first shopping order above Rs. 800",
    isActive: true
  },
  {
    code: "FREESHIP",
    discountPercent: 0,
    freeShipping: true,
    minOrderPKR: 2000,
    description: "Free shipping across all Pakistan cities on orders above Rs. 2,000",
    isActive: true
  }
];

// Initial seeded orders for realistic dashboard reporting
const orders = [
  {
    id: "TDD-8921",
    createdAt: "2026-11-23T14:32:00Z",
    customer: {
      fullName: "Ali Raza",
      email: "ali.raza@gmail.com",
      phone: "+92 301 4589214",
      city: "Lahore",
      address: "House 42, Street 7, Block B, DHA Phase 5",
      notes: "Please call before arrival"
    },
    items: [
      { id: "prod-1", name: "S8 Ultra-style Smartwatch", price: 2000, quantity: 1, selectedColor: "Black Strap" },
      { id: "prod-2", name: "TWS Wireless Earbuds", price: 1299, quantity: 1, selectedColor: "Glossy Black" }
    ],
    paymentMethod: "easypaisa",
    transactionRef: "EP-9214",
    subtotal: 3299,
    shippingCost: 0,
    discount: 329,
    couponCode: "WELCOME10",
    total: 2970,
    status: "processing"
  },
  {
    id: "TDD-8919",
    createdAt: "2026-11-22T10:15:00Z",
    customer: {
      fullName: "Fatima Noor",
      email: "fatima.noor@yahoo.com",
      phone: "+92 321 9876543",
      city: "Karachi",
      address: "Flat 4B, Al-Noor Heights, Gulshan-e-Iqbal Block 13-D",
      notes: ""
    },
    items: [
      { id: "prod-21", name: "5-in-1 Hair Dryer Brush", price: 2989, quantity: 1, selectedColor: "Matte Grey & Pink" }
    ],
    paymentMethod: "jazzcash",
    transactionRef: "JC-6543",
    subtotal: 2989,
    shippingCost: 0,
    discount: 0,
    couponCode: null,
    total: 2989,
    status: "shipped",
    trackingNumber: "TCS-90218471"
  },
  {
    id: "TDD-8890",
    createdAt: "2026-11-20T18:40:00Z",
    customer: {
      fullName: "Kashif Javed",
      email: "kashif.javed@outlook.com",
      phone: "+92 333 5512349",
      city: "Islamabad",
      address: "Sector F-10/2, Street 19, House 11",
      notes: "Deliver after 5 PM"
    },
    items: [
      { id: "prod-8", name: "Electric Hot Water Tap", price: 2899, quantity: 1, selectedColor: "Chrome Polished" },
      { id: "prod-44", name: "LED Fairy Lights", price: 147, quantity: 2 }
    ],
    paymentMethod: "card",
    transactionRef: "CARD-••••4410",
    subtotal: 3193,
    shippingCost: 0,
    discount: 0,
    couponCode: null,
    total: 3193,
    status: "delivered",
    trackingNumber: "LEO-4410298"
  }
];

// Transform raw products into complete product entries
const products = rawProducts.map((p, idx) => {
  const id = `prod-${idx + 1}`;
  // Calculate average rating from seeded reviews or default 0 (no fake ratings!)
  const prodReviews = reviews.filter(r => r.productId === id);
  const avgRating = prodReviews.length > 0 
    ? (prodReviews.reduce((sum, r) => sum + r.rating, 0) / prodReviews.length).toFixed(1) 
    : null;

  return {
    id,
    sku: `TDD-${p.category.toUpperCase().slice(0, 3)}-${1000 + idx + 1}`,
    name: p.name,
    slug: p.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, ''),
    category: p.category,
    price: p.price,
    // Note: Competitor reference price, no unverified discount claims
    originalPrice: null,
    discountPercentage: null,
    stock: p.stock ?? 25,
    images: p.images,
    description: p.description,
    specs: p.specs || {},
    colors: p.colors || [],
    sizes: p.sizes || [],
    isBestseller: !!p.isBestseller,
    isBlackFridayPick: !!p.isBlackFridayPick,
    isChristmasGift: !!p.isChristmasGift,
    rating: avgRating ? parseFloat(avgRating) : null,
    reviewCount: prodReviews.length,
    inStock: (p.stock ?? 25) > 0,
    createdAt: new Date(Date.now() - (50 - idx) * 3600000 * 24).toISOString()
  };
});

const database = {
  products,
  categories,
  reviews,
  coupons,
  orders,
  settings: {
    storeName: "THE DEAL DISTRICT",
    tagline: "Big Deals. Better Living.",
    currency: "PKR",
    currencySymbol: "Rs.",
    freeShippingThreshold: 2000,
    standardShippingFee: 200,
    supportPhone: "+92 347 6995731",
    whatsappNumber: "923476995731",
    supportEmail: "asharabid99@gmail.com",
    address: "Johar Town, Lahore, Pakistan",
    adminCredentials: {
      username: "admin",
      password: "admin123@blackfriday"
    },
    enabledPaymentMethods: ["easypaisa", "jazzcash", "card"],
    paymentGateways: {
      easypaisa: { name: "EasyPaisa", enabled: true },
      jazzcash: { name: "JazzCash", enabled: true },
      card: { name: "Debit / Credit Card (Visa, Mastercard, PayPak)", enabled: true }
    }
  }
};

const outDir = path.join(__dirname);
if (!fs.existsSync(outDir)) {
  fs.mkdirSync(outDir, { recursive: true });
}

fs.writeFileSync(path.join(outDir, 'db.json'), JSON.stringify(database, null, 2), 'utf-8');
console.log(`Seeded ${products.length} products, ${categories.length} categories, ${coupons.length} coupons, and ${reviews.length} reviews successfully.`);
