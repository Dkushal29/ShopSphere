import dotenv from "dotenv";
import mongoose from "mongoose";
import { connectDB } from "../config/db.js";
import User from "../models/User.js";
import Category from "../models/Category.js";
import Product from "../models/Product.js";

import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.join(__dirname, "../.env") });
dotenv.config();

export const categories = [
  {
    name: "Electronics",
    slug: "electronics",
    description: "Smart devices, audio gear, and modern accessories.",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80"
  },
  {
    name: "Fashion",
    slug: "fashion",
    description: "Contemporary everyday apparel, outerwear, and essentials.",
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=800&q=80"
  },
  {
    name: "Home & Living",
    slug: "home-living",
    description: "Curated decor, ambient lighting, and modern home essentials.",
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=800&q=80"
  },
  {
    name: "Fitness",
    slug: "fitness",
    description: "Performance workout gear, bottles, and training essentials.",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80"
  },
  {
    name: "Accessories",
    slug: "accessories",
    description: "Leather goods, minimal timepieces, and travel companions.",
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=80"
  },
  {
    name: "Footwear",
    slug: "footwear",
    description: "Engineered sneakers, formal leather shoes, and daily comfort.",
    image: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=800&q=80"
  },
  {
    name: "Personal Care",
    slug: "personal-care",
    description: "Clean skincare, grooming essentials, and wellness tools.",
    image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=800&q=80"
  }
];

export const products = [
  // 1. Electronics (10 items)
  {
    name: "Nova Wireless ANC Headphones",
    description: "Comfortable over-ear Bluetooth headphones with hybrid active noise cancellation, deep acoustic drivers, and 40-hour battery life.",
    price: 4999,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=80",
    categorySlug: "electronics",
    stock: 35,
    rating: 4.8,
    numReviews: 184,
    featured: true
  },
  {
    name: "Pulse Horizon Smart Watch",
    description: "AMOLED curved display smartwatch with continuous heart-rate monitoring, SpO2 sensor, sleep analytics, and 7-day battery life.",
    price: 3499,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=80",
    categorySlug: "electronics",
    stock: 28,
    rating: 4.6,
    numReviews: 142,
    featured: true
  },
  {
    name: "Studio Tactile Mechanical Keyboard",
    description: "Compact 75% hot-swappable mechanical keyboard with custom pre-lubed switches, dampening foam, and per-key RGB backlighting.",
    price: 4299,
    image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=900&q=80",
    categorySlug: "electronics",
    stock: 18,
    rating: 4.7,
    numReviews: 96,
    featured: true
  },
  {
    name: "SonicFlow 360 Bluetooth Speaker",
    description: "Room-filling 360-degree portable acoustic speaker with punchy bass, IP67 waterproof certification, and 16 hours of continuous playtime.",
    price: 2199,
    image: "https://images.unsplash.com/photo-1545454675-3531b543be5d?auto=format&fit=crop&w=900&q=80",
    categorySlug: "electronics",
    stock: 40,
    rating: 4.5,
    numReviews: 78,
    featured: false
  },
  {
    name: "Aero Fast Wireless Charging Pad",
    description: "Sleek 15W Qi-certified aluminum wireless charging dock with thermal management for smartphones and wireless earbuds.",
    price: 1299,
    image: "https://images.unsplash.com/photo-1586816879360-004f5b0c51e5?auto=format&fit=crop&w=900&q=80",
    categorySlug: "electronics",
    stock: 55,
    rating: 4.4,
    numReviews: 63,
    featured: false
  },
  {
    name: "Clarity 4K Streaming Pro Webcam",
    description: "Ultra HD autofocus video webcam with dual stereo noise-reducing microphones and physical privacy sliding shutter.",
    price: 3799,
    image: "https://images.unsplash.com/photo-1587826080692-f439cd0b70da?auto=format&fit=crop&w=900&q=80",
    categorySlug: "electronics",
    stock: 22,
    rating: 4.6,
    numReviews: 51,
    featured: false
  },
  {
    name: "Apex Precision Ergonomic Mouse",
    description: "Multi-device wireless mouse with thumb rest, hyper-fast scroll wheel, and high-precision 4000 DPI optical sensor.",
    price: 1899,
    image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&w=900&q=80",
    categorySlug: "electronics",
    stock: 30,
    rating: 4.7,
    numReviews: 89,
    featured: false
  },
  {
    name: "Horizon True Wireless Earbuds",
    description: "Featherlight in-ear true wireless buds with environmental noise cancellation, touch controls, and rapid USB-C charging case.",
    price: 2799,
    image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=900&q=80",
    categorySlug: "electronics",
    stock: 45,
    rating: 4.5,
    numReviews: 110,
    featured: false
  },
  {
    name: "Aura ScreenBar RGB Monitor Lamp",
    description: "Asymmetric optical monitor light bar designed to eliminate screen glare with customizable ambient rear backlighting.",
    price: 1999,
    image: "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&w=900&q=80",
    categorySlug: "electronics",
    stock: 20,
    rating: 4.6,
    numReviews: 44,
    featured: false
  },
  {
    name: "Velocity 8-in-1 USB-C Dock",
    description: "Heavy-duty aluminum multiport hub with 4K 60Hz HDMI, 100W Power Delivery, SD/TF readers, and 3x USB 3.0 ports.",
    price: 2499,
    image: "https://images.unsplash.com/photo-1544652478-6653e09f18a2?auto=format&fit=crop&w=900&q=80",
    categorySlug: "electronics",
    stock: 25,
    rating: 4.4,
    numReviews: 38,
    featured: false
  },

  // 2. Fashion (8 items)
  {
    name: "Urban Heavyweight Oversized Tee",
    description: "Premium 240 GSM combed cotton drop-shoulder t-shirt with a relaxed boxy fit and durable ribbed crewneck.",
    price: 899,
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=80",
    categorySlug: "fashion",
    stock: 60,
    rating: 4.7,
    numReviews: 132,
    featured: true
  },
  {
    name: "Classic Tailored Oxford Shirt",
    description: "100% fine cotton long-sleeve oxford button-down shirt tailored for effortless work and weekend sophistication.",
    price: 1699,
    image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=900&q=80",
    categorySlug: "fashion",
    stock: 35,
    rating: 4.5,
    numReviews: 87,
    featured: false
  },
  {
    name: "Minimalist Cotton Bomber Jacket",
    description: "Lightweight structured zip-up transitional jacket featuring water-resistant outer fabric and ribbed collar trim.",
    price: 3299,
    image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=900&q=80",
    categorySlug: "fashion",
    stock: 20,
    rating: 4.8,
    numReviews: 59,
    featured: true
  },
  {
    name: "Tapered Everyday Chino Trousers",
    description: "Comfort-stretch cotton twill chinos designed with a slim-tapered cut and clean reinforced pockets.",
    price: 1899,
    image: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?auto=format&fit=crop&w=900&q=80",
    categorySlug: "fashion",
    stock: 40,
    rating: 4.4,
    numReviews: 64,
    featured: false
  },
  {
    name: "French Terry Essential Hoodie",
    description: "Heavyweight organic French terry cotton pullover hoodie with double-layer hood and relaxed kangaroo pouch.",
    price: 2199,
    image: "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=900&q=80",
    categorySlug: "fashion",
    stock: 32,
    rating: 4.6,
    numReviews: 95,
    featured: false
  },
  {
    name: "Vintage Washed Denim Jacket",
    description: "Authentic ring-spun indigo denim trucker jacket detailed with contrast copper stitching and metal shank buttons.",
    price: 2799,
    image: "https://images.unsplash.com/photo-1576995853123-5a10305d93c0?auto=format&fit=crop&w=900&q=80",
    categorySlug: "fashion",
    stock: 24,
    rating: 4.7,
    numReviews: 71,
    featured: false
  },
  {
    name: "Breezy Linen Casual Shirt",
    description: "Pre-washed pure linen shirt designed for warm sunny days with a natural relaxed drape and breathable weave.",
    price: 1499,
    image: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=900&q=80",
    categorySlug: "fashion",
    stock: 28,
    rating: 4.5,
    numReviews: 48,
    featured: false
  },
  {
    name: "Merino Wool Blend Knit Pullover",
    description: "Ultra-fine merino blend crewneck knit sweater providing lightweight warmth and understated luxury.",
    price: 2499,
    image: "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&w=900&q=80",
    categorySlug: "fashion",
    stock: 18,
    rating: 4.8,
    numReviews: 53,
    featured: false
  },

  // 3. Home & Living (7 items)
  {
    name: "Obus Terracotta Ceramic Desk Lamp",
    description: "Handcrafted ceramic vessel lamp casting a warm diffused ambient glow for desks, reading nooks, and bedside tables.",
    price: 1799,
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=900&q=80",
    categorySlug: "home-living",
    stock: 15,
    rating: 4.6,
    numReviews: 52,
    featured: true
  },
  {
    name: "Minimalist Brushed Quartz Clock",
    description: "Silent sweep non-ticking minimalist wall clock framed in anodized brushed matte aluminum with bold wooden hands.",
    price: 1199,
    image: "https://images.unsplash.com/photo-1563861826100-9cb868fdbe1c?auto=format&fit=crop&w=900&q=80",
    categorySlug: "home-living",
    stock: 30,
    rating: 4.5,
    numReviews: 41,
    featured: false
  },
  {
    name: "Smoked Cedar Soy Scented Candle",
    description: "Eco-friendly hand-poured soy wax candle blending rich notes of smoked cedar, amber, vanilla, and dried fir needles.",
    price: 649,
    image: "https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=900&q=80",
    categorySlug: "home-living",
    stock: 75,
    rating: 4.7,
    numReviews: 120,
    featured: false
  },
  {
    name: "Nordic Solid Oak Serving Tray",
    description: "Natural organic oak wood catchall tray featuring rounded edges and a food-safe matte wax protective finish.",
    price: 899,
    image: "https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&w=900&q=80",
    categorySlug: "home-living",
    stock: 26,
    rating: 4.4,
    numReviews: 35,
    featured: false
  },
  {
    name: "Woven Slub Linen Cushion Cover",
    description: "Textured natural linen blend accent pillow cover with concealed brass zipper and rustic artisanal slub weave.",
    price: 499,
    image: "https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?auto=format&fit=crop&w=900&q=80",
    categorySlug: "home-living",
    stock: 50,
    rating: 4.6,
    numReviews: 68,
    featured: false
  },
  {
    name: "Barista Precision Gooseneck Kettle",
    description: "Matte black stainless steel pour-over kettle engineered with ergonomic heat-resistant handle and counterbalanced spout.",
    price: 2199,
    image: "https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?auto=format&fit=crop&w=900&q=80",
    categorySlug: "home-living",
    stock: 19,
    rating: 4.8,
    numReviews: 83,
    featured: false
  },
  {
    name: "Sculptural Matte Stoneware Vase",
    description: "Architectural ceramic statement vase with coarse matte sand finish ideal for dry botanical arrangements.",
    price: 1399,
    image: "https://images.unsplash.com/photo-1612196808214-b8e1d6145a8c?auto=format&fit=crop&w=900&q=80",
    categorySlug: "home-living",
    stock: 22,
    rating: 4.5,
    numReviews: 39,
    featured: false
  },

  // 4. Fitness (6 items)
  {
    name: "HydroCore Vacuum Insulated Bottle",
    description: "Double-wall 18/8 food-grade stainless steel 750ml flask keeping ice cold for 24h and hot coffee piping for 12h.",
    price: 849,
    image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=900&q=80",
    categorySlug: "fitness",
    stock: 70,
    rating: 4.9,
    numReviews: 240,
    featured: true
  },
  {
    name: "ProGrip High-Density Yoga Mat",
    description: "6mm non-slip dual-texture eco-TPE exercise mat featuring laser alignment guidelines and quick-carry strap.",
    price: 1499,
    image: "https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?auto=format&fit=crop&w=900&q=80",
    categorySlug: "fitness",
    stock: 35,
    rating: 4.7,
    numReviews: 98,
    featured: false
  },
  {
    name: "SpeedRope Precision Jump Rope",
    description: "360-degree ball bearing speed jump rope with anti-tangle coated steel wire and ergonomic knurled alloy handles.",
    price: 599,
    image: "https://images.unsplash.com/photo-1544033527-b192daee1f5b?auto=format&fit=crop&w=900&q=80",
    categorySlug: "fitness",
    stock: 80,
    rating: 4.5,
    numReviews: 67,
    featured: false
  },
  {
    name: "Deep Tissue Trigger Foam Roller",
    description: "High-density grid foam roller designed for myofascial release, post-workout soreness relief, and core workouts.",
    price: 799,
    image: "https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=900&q=80",
    categorySlug: "fitness",
    stock: 45,
    rating: 4.6,
    numReviews: 81,
    featured: false
  },
  {
    name: "PowerFlex 5-Piece Resistance Set",
    description: "Heavy-duty stackable natural latex resistance bands complete with cushioned ankle straps, handles, and door anchor.",
    price: 999,
    image: "https://images.unsplash.com/photo-1598289431512-b97b0917affc?auto=format&fit=crop&w=900&q=80",
    categorySlug: "fitness",
    stock: 50,
    rating: 4.4,
    numReviews: 73,
    featured: false
  },
  {
    name: "Element Gym & Travel Duffle",
    description: "Water-repellent durable nylon training bag with separated ventilated shoe pocket and waterproof wet pouch.",
    price: 1999,
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=900&q=80",
    categorySlug: "fitness",
    stock: 28,
    rating: 4.7,
    numReviews: 62,
    featured: false
  },

  // 5. Accessories (6 items)
  {
    name: "Nomad RFID Leather Cardholder",
    description: "Slim minimalist top-grain leather card wallet equipped with RFID blocking foil and quick-draw thumb access.",
    price: 799,
    image: "https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=900&q=80",
    categorySlug: "accessories",
    stock: 65,
    rating: 4.8,
    numReviews: 145,
    featured: true
  },
  {
    name: "Vanguard Polarized Acetate Sunglasses",
    description: "Classic handcrafted black acetate frame sunglasses with glare-reducing UV400 polarized emerald tint lenses.",
    price: 1699,
    image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=900&q=80",
    categorySlug: "accessories",
    stock: 30,
    rating: 4.6,
    numReviews: 88,
    featured: false
  },
  {
    name: "Chrono Heritage Classic Watch",
    description: "Sleek stainless steel case analog timepiece with Japanese quartz movement, sapphire glass, and Italian leather strap.",
    price: 3999,
    image: "https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=900&q=80",
    categorySlug: "accessories",
    stock: 14,
    rating: 4.9,
    numReviews: 92,
    featured: true
  },
  {
    name: "Axis Waxed Canvas Travel Pack",
    description: "Rugged waterproof waxed canvas backpack equipped with padded 15.6-inch laptop compartment and brass hardware.",
    price: 2899,
    image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=900&q=80",
    categorySlug: "accessories",
    stock: 20,
    rating: 4.7,
    numReviews: 76,
    featured: false
  },
  {
    name: "Artisan Vegetable-Tanned Belt",
    description: "Full-grain natural leather belt handcrafted with beveled edges and a solid brushed nickel pin buckle.",
    price: 1199,
    image: "https://images.unsplash.com/photo-1624222247344-550fb60583dc?auto=format&fit=crop&w=900&q=80",
    categorySlug: "accessories",
    stock: 40,
    rating: 4.5,
    numReviews: 54,
    featured: false
  },
  {
    name: "Commuter Shockproof Laptop Sleeve",
    description: "Plush fleece-lined water-repellent neoprene sleeve with extra accessory zip pocket for 14-inch laptops.",
    price: 899,
    image: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?auto=format&fit=crop&w=900&q=80",
    categorySlug: "accessories",
    stock: 45,
    rating: 4.6,
    numReviews: 61,
    featured: false
  },

  // 6. Footwear (6 items)
  {
    name: "Nimbus Responsive Daily Runners",
    description: "Engineered breathable knit running shoes with energy-returning cushioned midsole and durable rubber tread.",
    price: 2899,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80",
    categorySlug: "footwear",
    stock: 35,
    rating: 4.7,
    numReviews: 165,
    featured: true
  },
  {
    name: "Classic White Leather Low Sneakers",
    description: "Minimalist low-top sneakers crafted from full-grain white leather with stitched durable rubber cupsole.",
    price: 3199,
    image: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=900&q=80",
    categorySlug: "footwear",
    stock: 28,
    rating: 4.8,
    numReviews: 122,
    featured: true
  },
  {
    name: "Chelsea Waxed Suede Ankle Boots",
    description: "Hand-finished water-repellent suede ankle boots with dual elastic gore side panels and cushioned memory insole.",
    price: 4499,
    image: "https://images.unsplash.com/photo-1638247025967-b4e38f787b76?auto=format&fit=crop&w=900&q=80",
    categorySlug: "footwear",
    stock: 16,
    rating: 4.6,
    numReviews: 74,
    featured: false
  },
  {
    name: "TerraGrip Outdoor Trail Walking Shoes",
    description: "All-terrain waterproof trail walking shoes with deep lugged traction outsole and reinforced protective toe cap.",
    price: 3499,
    image: "https://images.unsplash.com/photo-1584735935682-2f2b69dff9d2?auto=format&fit=crop&w=900&q=80",
    categorySlug: "footwear",
    stock: 22,
    rating: 4.5,
    numReviews: 58,
    featured: false
  },
  {
    name: "Heritage Polished Leather Penny Loafers",
    description: "Refined genuine calfskin slip-on loafers handcrafted with traditional apron stitch and durable leather sole.",
    price: 3799,
    image: "https://images.unsplash.com/photo-1614252369475-531eba835eb1?auto=format&fit=crop&w=900&q=80",
    categorySlug: "footwear",
    stock: 15,
    rating: 4.7,
    numReviews: 49,
    featured: false
  },
  {
    name: "CloudSlide Ergonomic Recovery Slides",
    description: "Ultra-thick cushioned EVA recovery sandals with textured non-slip arch support for soothing post-activity comfort.",
    price: 1099,
    image: "https://images.unsplash.com/photo-1603808033192-082d6919d3e1?auto=format&fit=crop&w=900&q=80",
    categorySlug: "footwear",
    stock: 55,
    rating: 4.6,
    numReviews: 83,
    featured: false
  },

  // 7. Personal Care (5 items)
  {
    name: "Botanical C+ Radiance Face Serum",
    description: "Fast-absorbing hydrating facial serum with 10% Vitamin C, Hyaluronic Acid, and botanical green tea extracts.",
    price: 899,
    image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=900&q=80",
    categorySlug: "personal-care",
    stock: 45,
    rating: 4.8,
    numReviews: 112,
    featured: true
  },
  {
    name: "Cedar & Sandalwood Invigorating Wash",
    description: "Sulfate-free nourishing body cleanser enriched with organic aloe vera, panthenol, and natural woodsy essential oils.",
    price: 599,
    image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=900&q=80",
    categorySlug: "personal-care",
    stock: 60,
    rating: 4.7,
    numReviews: 89,
    featured: false
  },
  {
    name: "Precision Matte Cordless Trimmer",
    description: "Titanium blade cordless beard & hair trimmer with 20 lock-in precision lengths and fast USB-C 90-min runtime.",
    price: 1999,
    image: "https://images.unsplash.com/photo-1621607512214-68297480165e?auto=format&fit=crop&w=900&q=80",
    categorySlug: "personal-care",
    stock: 25,
    rating: 4.6,
    numReviews: 94,
    featured: false
  },
  {
    name: "Texturizing Natural Matte Hair Clay",
    description: "Strong pliable hold hair styling clay with zero shine, infused with nourishing bentonite clay and organic beeswax.",
    price: 699,
    image: "https://images.unsplash.com/photo-1535585209827-a15fcdbc4c2d?auto=format&fit=crop&w=900&q=80",
    categorySlug: "personal-care",
    stock: 50,
    rating: 4.5,
    numReviews: 67,
    featured: false
  },
  {
    name: "Mineral Kaolin Purifying Clay Mask",
    description: "Deep pore-cleansing mineral face mask with French kaolin clay and spirulina extract for fresh revitalized skin.",
    price: 749,
    image: "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?auto=format&fit=crop&w=900&q=80",
    categorySlug: "personal-care",
    stock: 40,
    rating: 4.7,
    numReviews: 58,
    featured: false
  }
];

export async function seedCatalog(options = { resetUsers: false }) {
  await connectDB();

  console.log("Seeding ShopSphere catalog...");

  // 1. Ensure admin account exists without deleting other users
  if (options.resetUsers) {
    await User.deleteMany({});
  }

  const existingAdmin = await User.findOne({ email: "admin@shopsphere.dev" });
  if (!existingAdmin) {
    await User.create({
      name: "ShopSphere Admin",
      email: "admin@shopsphere.dev",
      password: "Admin@12345",
      role: "admin"
    });
    console.log("Created demo admin: admin@shopsphere.dev / Admin@12345");
  } else {
    console.log("Admin account already present.");
  }

  // 2. Upsert categories
  await Category.deleteMany({});
  const createdCategories = await Category.insertMany(categories);
  const categoryMap = Object.fromEntries(
    createdCategories.map((c) => [c.slug, c._id])
  );
  console.log(`Seeded ${createdCategories.length} categories.`);

  // 3. Upsert products
  await Product.deleteMany({});
  const createdProducts = await Product.insertMany(
    products.map(({ categorySlug, ...prod }) => ({
      ...prod,
      category: categoryMap[categorySlug]
    }))
  );
  console.log(`Seeded ${createdProducts.length} products.`);

  console.log("Catalog seed completed successfully.");
}

// Direct execution guard
if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  seedCatalog()
    .then(async () => {
      await mongoose.disconnect();
      process.exit(0);
    })
    .catch(async (err) => {
      console.error("Seed failed:", err);
      await mongoose.disconnect();
      process.exit(1);
    });
}
