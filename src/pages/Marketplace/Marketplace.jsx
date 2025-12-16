import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ShoppingBag,
  Search,
  Filter,
  Star,
  Heart,
  ShoppingCart,
  Truck,
  Shield,
  Tag,
  ChevronDown,
  X,
  Plus,
  Minus,
  IndianRupee,
  Package,
  CheckCircle,
  AlertCircle,
  Send,
  Sparkles,
  RefreshCw,
  Monitor,
  LayoutGrid,
  Box,
  Armchair,
  Keyboard,
  Info,
} from 'lucide-react';
import Card from '../../components/UI/Card';
import Button from '../../components/UI/Button';

// Second-hand business equipment products
const products = [
  // Racks
  {
    id: 1,
    name: 'Heavy Duty Storage Rack 5-Tier',
    category: 'Racks',
    price: 3500,
    originalPrice: 8500,
    rating: 4.6,
    reviews: 89,
    image: '🗄️',
    seller: 'Mumbai Warehouse Clearance',
    inStock: true,
    discount: 59,
    condition: 'Good',
    conditionDetails: 'Minor scratches, fully functional, load capacity 500kg',
    refurbished: false,
    age: '2 years',
    warranty: '3 months',
  },
  {
    id: 2,
    name: 'Adjustable Metal Rack 4-Tier',
    category: 'Racks',
    price: 2200,
    originalPrice: 5000,
    rating: 4.4,
    reviews: 56,
    image: '🗄️',
    seller: 'Delhi Industrial Surplus',
    inStock: true,
    discount: 56,
    condition: 'Excellent',
    conditionDetails: 'Like new, barely used, includes assembly kit',
    refurbished: true,
    age: '1 year',
    warranty: '6 months',
  },
  {
    id: 3,
    name: 'Wall Mounted Display Rack',
    category: 'Racks',
    price: 1800,
    originalPrice: 4200,
    rating: 4.2,
    reviews: 34,
    image: '🗄️',
    seller: 'Bangalore Retail Solutions',
    inStock: true,
    discount: 57,
    condition: 'Good',
    conditionDetails: 'Some wear marks, structurally sound',
    refurbished: false,
    age: '3 years',
    warranty: '1 month',
  },
  // Shelves
  {
    id: 4,
    name: 'Wooden Display Shelf Unit',
    category: 'Shelves',
    price: 4500,
    originalPrice: 12000,
    rating: 4.7,
    reviews: 123,
    image: '📚',
    seller: 'Pune Furniture Liquidators',
    inStock: true,
    discount: 63,
    condition: 'Excellent',
    conditionDetails: 'Solid teak wood, polished finish, minor edge wear',
    refurbished: true,
    age: '2 years',
    warranty: '6 months',
  },
  {
    id: 5,
    name: 'Glass Showcase Shelf 3-Tier',
    category: 'Shelves',
    price: 6500,
    originalPrice: 15000,
    rating: 4.5,
    reviews: 67,
    image: '📚',
    seller: 'Chennai Store Fixtures',
    inStock: true,
    discount: 57,
    condition: 'Good',
    conditionDetails: 'Tempered glass, LED lights working, chrome frame',
    refurbished: false,
    age: '18 months',
    warranty: '3 months',
  },
  {
    id: 6,
    name: 'Industrial Metal Shelving Unit',
    category: 'Shelves',
    price: 3200,
    originalPrice: 7500,
    rating: 4.3,
    reviews: 89,
    image: '📚',
    seller: 'Hyderabad Warehouse Sales',
    inStock: false,
    discount: 57,
    condition: 'Fair',
    conditionDetails: 'Surface rust treated, repainted, fully functional',
    refurbished: true,
    age: '4 years',
    warranty: '1 month',
  },
  // Tables
  {
    id: 7,
    name: 'Office Conference Table 8-Seater',
    category: 'Tables',
    price: 8500,
    originalPrice: 25000,
    rating: 4.8,
    reviews: 45,
    image: '🪑',
    seller: 'Corporate Liquidators India',
    inStock: true,
    discount: 66,
    condition: 'Excellent',
    conditionDetails: 'Laminated top, cable management, minor scratches',
    refurbished: true,
    age: '2 years',
    warranty: '6 months',
  },
  {
    id: 8,
    name: 'Cash Counter Table with Storage',
    category: 'Tables',
    price: 5500,
    originalPrice: 14000,
    rating: 4.4,
    reviews: 78,
    image: '🪑',
    seller: 'Retail Fixtures Mumbai',
    inStock: true,
    discount: 61,
    condition: 'Good',
    conditionDetails: 'Drawer locks working, surface refinished',
    refurbished: true,
    age: '3 years',
    warranty: '3 months',
  },
  {
    id: 9,
    name: 'Foldable Display Table',
    category: 'Tables',
    price: 1200,
    originalPrice: 3000,
    rating: 4.1,
    reviews: 156,
    image: '🪑',
    seller: 'Event Equipment Delhi',
    inStock: true,
    discount: 60,
    condition: 'Fair',
    conditionDetails: 'Folding mechanism works, top has wear marks',
    refurbished: false,
    age: '2 years',
    warranty: '1 month',
  },
  // Desktops/Computers
  {
    id: 10,
    name: 'HP ProDesk 400 G5 Desktop PC',
    category: 'Desktops',
    price: 18500,
    originalPrice: 45000,
    rating: 4.6,
    reviews: 234,
    image: '🖥️',
    seller: 'IT Asset Recovery Bangalore',
    inStock: true,
    discount: 59,
    condition: 'Excellent',
    conditionDetails: 'i5 8th Gen, 8GB RAM, 256GB SSD, Windows 10 Pro',
    refurbished: true,
    age: '2 years',
    warranty: '12 months',
  },
  {
    id: 11,
    name: 'Dell OptiPlex 3070 Mini Tower',
    category: 'Desktops',
    price: 22000,
    originalPrice: 52000,
    rating: 4.7,
    reviews: 189,
    image: '🖥️',
    seller: 'Corporate IT Solutions',
    inStock: true,
    discount: 58,
    condition: 'Excellent',
    conditionDetails: 'i7 9th Gen, 16GB RAM, 512GB SSD, fresh install',
    refurbished: true,
    age: '18 months',
    warranty: '12 months',
  },
  {
    id: 12,
    name: 'Lenovo ThinkCentre M720q Tiny',
    category: 'Desktops',
    price: 15500,
    originalPrice: 38000,
    rating: 4.5,
    reviews: 98,
    image: '🖥️',
    seller: 'Chennai Tech Traders',
    inStock: true,
    discount: 59,
    condition: 'Good',
    conditionDetails: 'i5 8th Gen, 8GB RAM, 128GB SSD + 500GB HDD',
    refurbished: true,
    age: '2 years',
    warranty: '6 months',
  },
  // Accessories
  {
    id: 13,
    name: 'Billing Printer Thermal 80mm',
    category: 'Accessories',
    price: 3500,
    originalPrice: 8000,
    rating: 4.3,
    reviews: 167,
    image: '🖨️',
    seller: 'POS Equipment India',
    inStock: true,
    discount: 56,
    condition: 'Good',
    conditionDetails: 'USB + Bluetooth, auto-cutter working, cleaned',
    refurbished: true,
    age: '1 year',
    warranty: '6 months',
  },
  {
    id: 14,
    name: 'Barcode Scanner USB Wired',
    category: 'Accessories',
    price: 1200,
    originalPrice: 2800,
    rating: 4.4,
    reviews: 245,
    image: '📱',
    seller: 'Retail Tech Solutions',
    inStock: true,
    discount: 57,
    condition: 'Excellent',
    conditionDetails: 'Reads all formats, plug & play, cable included',
    refurbished: false,
    age: '6 months',
    warranty: '3 months',
  },
  {
    id: 15,
    name: 'Cash Drawer with Lock',
    category: 'Accessories',
    price: 2200,
    originalPrice: 5500,
    rating: 4.2,
    reviews: 89,
    image: '💰',
    seller: 'Mumbai POS Systems',
    inStock: true,
    discount: 60,
    condition: 'Good',
    conditionDetails: '5 note + 8 coin slots, RJ11 interface, 2 keys',
    refurbished: true,
    age: '2 years',
    warranty: '3 months',
  },
  {
    id: 16,
    name: 'CCTV Camera Set 4-Channel DVR',
    category: 'Accessories',
    price: 8500,
    originalPrice: 18000,
    rating: 4.5,
    reviews: 134,
    image: '📹',
    seller: 'Security Systems Delhi',
    inStock: true,
    discount: 53,
    condition: 'Good',
    conditionDetails: '4 cameras + 500GB DVR, night vision, cables included',
    refurbished: true,
    age: '18 months',
    warranty: '6 months',
  },
  {
    id: 17,
    name: 'Digital Weighing Scale 30kg',
    category: 'Accessories',
    price: 2800,
    originalPrice: 6500,
    rating: 4.6,
    reviews: 178,
    image: '⚖️',
    seller: 'Ahmedabad Equipment Mart',
    inStock: true,
    discount: 57,
    condition: 'Excellent',
    conditionDetails: 'Calibrated, stainless steel platform, rechargeable',
    refurbished: true,
    age: '1 year',
    warranty: '6 months',
  },
  {
    id: 18,
    name: 'LED Sign Board 3ft x 1ft',
    category: 'Accessories',
    price: 1500,
    originalPrice: 4000,
    rating: 4.1,
    reviews: 56,
    image: '💡',
    seller: 'Signage World Kolkata',
    inStock: true,
    discount: 63,
    condition: 'Fair',
    conditionDetails: 'All LEDs working, comes with controller',
    refurbished: false,
    age: '3 years',
    warranty: '1 month',
  },
];

const categories = [
  { id: 'All', label: 'All Equipment', icon: LayoutGrid },
  { id: 'Racks', label: 'Storage Racks', icon: Box },
  { id: 'Shelves', label: 'Display Shelves', icon: Package },
  { id: 'Tables', label: 'Tables & Counters', icon: Armchair },
  { id: 'Desktops', label: 'Desktops & PCs', icon: Monitor },
  { id: 'Accessories', label: 'Accessories', icon: Keyboard },
];

const conditionColors = {
  Excellent: 'from-green-500 to-emerald-500',
  Good: 'from-blue-500 to-cyan-500',
  Fair: 'from-yellow-500 to-orange-500',
};

const conditionBadgeColors = {
  Excellent: 'bg-green-500/20 text-green-400 border-green-500/30',
  Good: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
  Fair: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
};

export default function Marketplace() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortBy, setSortBy] = useState('popular');
  const [priceRange, setPriceRange] = useState([0, 50000]);
  const [conditionFilter, setConditionFilter] = useState('All');
  const [showRefurbishedOnly, setShowRefurbishedOnly] = useState(false);
  const [cart, setCart] = useState([]);
  const [showCart, setShowCart] = useState(false);
  const [favorites, setFavorites] = useState([]);
  const [showRequestForm, setShowRequestForm] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [requestForm, setRequestForm] = useState({
    productType: '',
    description: '',
    budget: '',
    quantity: '',
    urgency: 'normal',
    contactName: '',
    contactPhone: '',
    city: '',
  });

  const filteredProducts = useMemo(() => {
    let result = products.filter((product) => {
      const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.conditionDetails.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
      const matchesPrice = product.price >= priceRange[0] && product.price <= priceRange[1];
      const matchesCondition = conditionFilter === 'All' || product.condition === conditionFilter;
      const matchesRefurbished = !showRefurbishedOnly || product.refurbished;
      return matchesSearch && matchesCategory && matchesPrice && matchesCondition && matchesRefurbished;
    });

    switch (sortBy) {
      case 'price-low':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        result.sort((a, b) => b.rating - a.rating);
        break;
      case 'discount':
        result.sort((a, b) => b.discount - a.discount);
        break;
      case 'newest':
        result.sort((a, b) => parseFloat(a.age) - parseFloat(b.age));
        break;
      default:
        result.sort((a, b) => b.reviews - a.reviews);
    }

    return result;
  }, [searchTerm, selectedCategory, sortBy, priceRange, conditionFilter, showRefurbishedOnly]);

  const addToCart = (product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (productId) => {
    setCart((prev) => prev.filter((item) => item.id !== productId));
  };

  const updateQuantity = (productId, delta) => {
    setCart((prev) =>
      prev.map((item) => {
        if (item.id === productId) {
          const newQuantity = item.quantity + delta;
          return newQuantity > 0 ? { ...item, quantity: newQuantity } : item;
        }
        return item;
      })
    );
  };

  const toggleFavorite = (productId) => {
    setFavorites((prev) =>
      prev.includes(productId) ? prev.filter((id) => id !== productId) : [...prev, productId]
    );
  };

  const handleRequestSubmit = (e) => {
    e.preventDefault();
    alert('Your product request has been submitted! We will contact you within 24 hours.');
    setShowRequestForm(false);
    setRequestForm({
      productType: '',
      description: '',
      budget: '',
      quantity: '',
      urgency: 'normal',
      contactName: '',
      contactPhone: '',
      city: '',
    });
  };

  const cartTotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-8"
    >
      {/* Header */}
      <motion.div variants={itemVariants} className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">
            Second-Hand <span className="text-gradient">Equipment</span>
          </h1>
          <p className="text-gray-400">Quality pre-owned business equipment at wholesale prices</p>
        </div>
        <div className="flex items-center gap-3">
          <motion.button
            onClick={() => setShowRequestForm(true)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-2 px-4 py-3 bg-white/10 hover:bg-white/20 border border-white/20 rounded-xl text-white font-medium transition-all"
          >
            <Send className="w-4 h-4" />
            <span>Request Product</span>
          </motion.button>
          <motion.button
            onClick={() => setShowCart(true)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="relative flex items-center gap-2 px-4 py-3 bg-gradient-to-r from-orange-500 to-pink-500 rounded-xl text-white font-semibold"
          >
            <ShoppingCart className="w-5 h-5" />
            <span>Cart</span>
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 w-6 h-6 bg-white text-orange-500 rounded-full text-sm font-bold flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </motion.button>
        </div>
      </motion.div>

      {/* Trust Badges */}
      <motion.div variants={itemVariants} className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { icon: Shield, label: 'Quality Verified', desc: 'All equipment inspected' },
          { icon: RefreshCw, label: 'Refurbished Options', desc: 'Professionally restored' },
          { icon: Truck, label: 'Pan India Delivery', desc: 'Safe & secure shipping' },
          { icon: Tag, label: 'Wholesale Prices', desc: 'Up to 70% off retail' },
        ].map((badge, index) => (
          <motion.div
            key={badge.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="flex items-center gap-3 p-4 bg-white/5 border border-white/10 rounded-xl"
          >
            <div className="w-10 h-10 rounded-lg bg-orange-500/20 flex items-center justify-center">
              <badge.icon className="w-5 h-5 text-orange-400" />
            </div>
            <div>
              <p className="text-white font-medium text-sm">{badge.label}</p>
              <p className="text-gray-500 text-xs">{badge.desc}</p>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Category Tabs */}
      <motion.div variants={itemVariants} className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-thin">
        {categories.map((category) => (
          <motion.button
            key={category.id}
            onClick={() => setSelectedCategory(category.id)}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className={`flex items-center gap-2 px-4 py-3 rounded-xl text-sm font-medium whitespace-nowrap transition-all ${
              selectedCategory === category.id
                ? 'bg-gradient-to-r from-orange-500 to-pink-500 text-white shadow-lg shadow-orange-500/25'
                : 'bg-white/5 text-gray-400 hover:text-white hover:bg-white/10 border border-white/10'
            }`}
          >
            <category.icon className="w-4 h-4" />
            {category.label}
          </motion.button>
        ))}
      </motion.div>

      {/* Filters Row */}
      <motion.div variants={itemVariants} className="flex flex-col lg:flex-row gap-4">
        {/* Search */}
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search equipment, specifications..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-12 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-orange-500/50"
          />
        </div>

        {/* Condition Filter */}
        <div className="relative">
          <select
            value={conditionFilter}
            onChange={(e) => setConditionFilter(e.target.value)}
            className="appearance-none w-full lg:w-40 px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-orange-500/50 cursor-pointer"
          >
            <option value="All" className="bg-gray-900">All Conditions</option>
            <option value="Excellent" className="bg-gray-900">Excellent</option>
            <option value="Good" className="bg-gray-900">Good</option>
            <option value="Fair" className="bg-gray-900">Fair</option>
          </select>
          <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
        </div>

        {/* Refurbished Toggle */}
        <motion.button
          onClick={() => setShowRefurbishedOnly(!showRefurbishedOnly)}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className={`flex items-center gap-2 px-4 py-3 rounded-xl font-medium transition-all ${
            showRefurbishedOnly
              ? 'bg-green-500/20 text-green-400 border border-green-500/30'
              : 'bg-white/5 text-gray-400 border border-white/10 hover:text-white'
          }`}
        >
          <RefreshCw className="w-4 h-4" />
          Refurbished Only
        </motion.button>

        {/* Sort */}
        <div className="relative">
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="appearance-none w-full lg:w-48 px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-orange-500/50 cursor-pointer"
          >
            <option value="popular" className="bg-gray-900">Most Popular</option>
            <option value="price-low" className="bg-gray-900">Price: Low to High</option>
            <option value="price-high" className="bg-gray-900">Price: High to Low</option>
            <option value="rating" className="bg-gray-900">Highest Rated</option>
            <option value="discount" className="bg-gray-900">Best Discount</option>
            <option value="newest" className="bg-gray-900">Newest Arrivals</option>
          </select>
          <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
        </div>
      </motion.div>

      {/* Results Count */}
      <motion.div variants={itemVariants} className="flex items-center justify-between">
        <p className="text-gray-400">
          Showing <span className="text-white font-semibold">{filteredProducts.length}</span> products
        </p>
      </motion.div>

      {/* Product Grid */}
      <motion.div variants={itemVariants} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        <AnimatePresence mode="popLayout">
          {filteredProducts.map((product) => (
            <motion.div
              key={product.id}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              whileHover={{ y: -8 }}
              className="group relative overflow-hidden rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 hover:border-orange-500/30 transition-all"
            >
              {/* Badges Row */}
              <div className="absolute top-3 left-3 right-3 flex items-start justify-between z-10">
                <div className="flex flex-col gap-2">
                  {/* Discount Badge */}
                  <div className="px-2 py-1 bg-green-500/90 rounded-lg text-white text-xs font-bold">
                    -{product.discount}% OFF
                  </div>
                  {/* Condition Badge */}
                  <div className={`px-2 py-1 rounded-lg text-xs font-medium border ${conditionBadgeColors[product.condition]}`}>
                    {product.condition}
                  </div>
                  {/* Refurbished Badge */}
                  {product.refurbished && (
                    <div className="px-2 py-1 bg-purple-500/20 text-purple-400 border border-purple-500/30 rounded-lg text-xs font-medium flex items-center gap-1">
                      <RefreshCw className="w-3 h-3" />
                      Refurbished
                    </div>
                  )}
                </div>
                {/* Favorite Button */}
                <motion.button
                  onClick={() => toggleFavorite(product.id)}
                  whileHover={{ scale: 1.2 }}
                  whileTap={{ scale: 0.9 }}
                  className="p-2 bg-black/30 backdrop-blur-sm rounded-full"
                >
                  <Heart
                    className={`w-4 h-4 transition-colors ${
                      favorites.includes(product.id) ? 'text-red-500 fill-red-500' : 'text-white'
                    }`}
                  />
                </motion.button>
              </div>

              {/* Product Image */}
              <div className="h-40 flex items-center justify-center text-7xl bg-gradient-to-br from-white/10 to-white/0 group-hover:scale-110 transition-transform duration-500 pt-8">
                {product.image}
              </div>

              {/* Content */}
              <div className="p-4">
                <p className="text-gray-500 text-xs mb-1">{product.seller}</p>
                <h3 className="text-white font-semibold mb-2 truncate">{product.name}</h3>

                {/* Condition Details */}
                <p className="text-gray-400 text-xs mb-3 line-clamp-2">{product.conditionDetails}</p>

                {/* Rating & Age */}
                <div className="flex items-center gap-3 mb-3">
                  <div className="flex items-center gap-1 px-2 py-0.5 bg-green-500/20 rounded text-green-400 text-xs font-medium">
                    <Star className="w-3 h-3 fill-current" />
                    {product.rating}
                  </div>
                  <span className="text-gray-500 text-xs">Age: {product.age}</span>
                  {product.warranty && (
                    <span className="text-gray-500 text-xs">• {product.warranty} warranty</span>
                  )}
                </div>

                {/* Price */}
                <div className="flex items-center gap-2 mb-4">
                  <span className="text-xl font-bold text-white">₹{product.price.toLocaleString()}</span>
                  <span className="text-gray-500 line-through text-sm">₹{product.originalPrice.toLocaleString()}</span>
                </div>

                {/* Actions */}
                <div className="flex gap-2">
                  <Button
                    onClick={() => addToCart(product)}
                    disabled={!product.inStock}
                    icon={ShoppingCart}
                    className="flex-1"
                    size="sm"
                  >
                    {product.inStock ? 'Add to Cart' : 'Out of Stock'}
                  </Button>
                  <motion.button
                    onClick={() => setSelectedProduct(product)}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="p-2 bg-white/10 hover:bg-white/20 rounded-lg text-gray-400 hover:text-white transition-colors"
                  >
                    <Info className="w-4 h-4" />
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Empty State */}
      {filteredProducts.length === 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-16"
        >
          <Package className="w-16 h-16 text-gray-600 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-white mb-2">No equipment found</h3>
          <p className="text-gray-400 mb-6">Try adjusting your filters or search terms</p>
          <Button onClick={() => setShowRequestForm(true)} icon={Send}>
            Request Custom Product
          </Button>
        </motion.div>
      )}

      {/* Product Detail Modal */}
      <AnimatePresence>
        {selectedProduct && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProduct(null)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-lg bg-gray-900/95 border border-white/10 rounded-2xl z-50 overflow-hidden"
            >
              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="w-20 h-20 rounded-xl bg-white/10 flex items-center justify-center text-5xl">
                    {selectedProduct.image}
                  </div>
                  <motion.button
                    onClick={() => setSelectedProduct(null)}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="p-2 hover:bg-white/10 rounded-lg text-gray-400 hover:text-white"
                  >
                    <X className="w-5 h-5" />
                  </motion.button>
                </div>

                <h2 className="text-xl font-bold text-white mb-2">{selectedProduct.name}</h2>
                <p className="text-gray-400 text-sm mb-4">{selectedProduct.seller}</p>

                <div className="space-y-3 mb-6">
                  <div className="flex items-center justify-between p-3 bg-white/5 rounded-lg">
                    <span className="text-gray-400">Condition</span>
                    <span className={`px-2 py-1 rounded text-sm font-medium ${conditionBadgeColors[selectedProduct.condition]}`}>
                      {selectedProduct.condition}
                    </span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-white/5 rounded-lg">
                    <span className="text-gray-400">Age</span>
                    <span className="text-white">{selectedProduct.age}</span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-white/5 rounded-lg">
                    <span className="text-gray-400">Warranty</span>
                    <span className="text-white">{selectedProduct.warranty}</span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-white/5 rounded-lg">
                    <span className="text-gray-400">Refurbished</span>
                    <span className="text-white">{selectedProduct.refurbished ? 'Yes' : 'No'}</span>
                  </div>
                </div>

                <div className="p-3 bg-white/5 rounded-lg mb-6">
                  <p className="text-gray-400 text-sm font-medium mb-1">Details</p>
                  <p className="text-white text-sm">{selectedProduct.conditionDetails}</p>
                </div>

                <div className="flex items-center justify-between mb-4">
                  <div>
                    <span className="text-3xl font-bold text-white">₹{selectedProduct.price.toLocaleString()}</span>
                    <span className="text-gray-500 line-through ml-2">₹{selectedProduct.originalPrice.toLocaleString()}</span>
                  </div>
                  <span className="px-3 py-1 bg-green-500/20 text-green-400 rounded-lg text-sm font-bold">
                    Save ₹{(selectedProduct.originalPrice - selectedProduct.price).toLocaleString()}
                  </span>
                </div>

                <Button
                  onClick={() => {
                    addToCart(selectedProduct);
                    setSelectedProduct(null);
                  }}
                  disabled={!selectedProduct.inStock}
                  icon={ShoppingCart}
                  className="w-full"
                >
                  {selectedProduct.inStock ? 'Add to Cart' : 'Out of Stock'}
                </Button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Request Product Modal */}
      <AnimatePresence>
        {showRequestForm && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowRequestForm(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-lg max-h-[90vh] overflow-y-auto bg-gray-900/95 border border-white/10 rounded-2xl z-50"
            >
              <div className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h2 className="text-xl font-bold text-white">Request a Product</h2>
                    <p className="text-gray-400 text-sm">Can't find what you need? Tell us!</p>
                  </div>
                  <motion.button
                    onClick={() => setShowRequestForm(false)}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="p-2 hover:bg-white/10 rounded-lg text-gray-400 hover:text-white"
                  >
                    <X className="w-5 h-5" />
                  </motion.button>
                </div>

                <form onSubmit={handleRequestSubmit} className="space-y-4">
                  <div>
                    <label className="block text-gray-400 text-sm mb-2">Product Type *</label>
                    <select
                      value={requestForm.productType}
                      onChange={(e) => setRequestForm({ ...requestForm, productType: e.target.value })}
                      required
                      className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-orange-500/50"
                    >
                      <option value="" className="bg-gray-900">Select category</option>
                      <option value="racks" className="bg-gray-900">Storage Racks</option>
                      <option value="shelves" className="bg-gray-900">Display Shelves</option>
                      <option value="tables" className="bg-gray-900">Tables & Counters</option>
                      <option value="desktops" className="bg-gray-900">Desktops & PCs</option>
                      <option value="accessories" className="bg-gray-900">Accessories</option>
                      <option value="other" className="bg-gray-900">Other</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-gray-400 text-sm mb-2">Describe what you need *</label>
                    <textarea
                      value={requestForm.description}
                      onChange={(e) => setRequestForm({ ...requestForm, description: e.target.value })}
                      required
                      rows={3}
                      placeholder="E.g., Heavy duty rack for warehouse, 6-tier, capacity 300kg per shelf..."
                      className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-orange-500/50 resize-none"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-gray-400 text-sm mb-2">Budget (₹) *</label>
                      <input
                        type="text"
                        value={requestForm.budget}
                        onChange={(e) => setRequestForm({ ...requestForm, budget: e.target.value })}
                        required
                        placeholder="e.g., 5000-10000"
                        className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-orange-500/50"
                      />
                    </div>
                    <div>
                      <label className="block text-gray-400 text-sm mb-2">Quantity *</label>
                      <input
                        type="number"
                        value={requestForm.quantity}
                        onChange={(e) => setRequestForm({ ...requestForm, quantity: e.target.value })}
                        required
                        min="1"
                        placeholder="1"
                        className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-orange-500/50"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-gray-400 text-sm mb-2">Urgency</label>
                    <div className="flex gap-2">
                      {['normal', 'urgent', 'very-urgent'].map((level) => (
                        <button
                          key={level}
                          type="button"
                          onClick={() => setRequestForm({ ...requestForm, urgency: level })}
                          className={`flex-1 px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                            requestForm.urgency === level
                              ? level === 'very-urgent'
                                ? 'bg-red-500/20 text-red-400 border border-red-500/30'
                                : level === 'urgent'
                                ? 'bg-orange-500/20 text-orange-400 border border-orange-500/30'
                                : 'bg-green-500/20 text-green-400 border border-green-500/30'
                              : 'bg-white/5 text-gray-400 border border-white/10'
                          }`}
                        >
                          {level === 'very-urgent' ? 'Very Urgent' : level === 'urgent' ? 'Urgent' : 'Normal'}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="border-t border-white/10 pt-4 mt-4">
                    <p className="text-gray-400 text-sm mb-3">Contact Information</p>
                    <div className="space-y-4">
                      <input
                        type="text"
                        value={requestForm.contactName}
                        onChange={(e) => setRequestForm({ ...requestForm, contactName: e.target.value })}
                        required
                        placeholder="Your Name *"
                        className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-orange-500/50"
                      />
                      <input
                        type="tel"
                        value={requestForm.contactPhone}
                        onChange={(e) => setRequestForm({ ...requestForm, contactPhone: e.target.value })}
                        required
                        placeholder="Phone Number *"
                        className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-orange-500/50"
                      />
                      <input
                        type="text"
                        value={requestForm.city}
                        onChange={(e) => setRequestForm({ ...requestForm, city: e.target.value })}
                        required
                        placeholder="City *"
                        className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-orange-500/50"
                      />
                    </div>
                  </div>

                  <Button type="submit" icon={Send} className="w-full mt-6">
                    Submit Request
                  </Button>
                </form>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Cart Drawer */}
      <AnimatePresence>
        {showCart && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowCart(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="fixed right-0 top-0 h-full w-full max-w-md bg-gray-900/95 border-l border-white/10 z-50 flex flex-col"
            >
              {/* Header */}
              <div className="flex items-center justify-between p-6 border-b border-white/10">
                <h2 className="text-xl font-bold text-white flex items-center gap-2">
                  <ShoppingCart className="w-5 h-5" />
                  Your Cart ({cartCount})
                </h2>
                <motion.button
                  onClick={() => setShowCart(false)}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  className="p-2 hover:bg-white/10 rounded-lg text-gray-400 hover:text-white"
                >
                  <X className="w-5 h-5" />
                </motion.button>
              </div>

              {/* Cart Items */}
              <div className="flex-1 overflow-y-auto p-6 space-y-4">
                {cart.length === 0 ? (
                  <div className="text-center py-12">
                    <ShoppingBag className="w-16 h-16 text-gray-600 mx-auto mb-4" />
                    <p className="text-gray-400">Your cart is empty</p>
                    <p className="text-gray-500 text-sm mt-1">Add some equipment to get started</p>
                  </div>
                ) : (
                  cart.map((item) => (
                    <motion.div
                      key={item.id}
                      layout
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="flex gap-4 p-4 bg-white/5 rounded-xl"
                    >
                      <div className="w-16 h-16 rounded-xl bg-white/10 flex items-center justify-center text-3xl">
                        {item.image}
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="text-white font-medium text-sm truncate">{item.name}</h3>
                        <p className="text-gray-400 text-xs">{item.condition} • {item.age}</p>
                        <p className="text-orange-400 font-semibold text-sm mt-1">₹{item.price.toLocaleString()}</p>
                        <div className="flex items-center gap-3 mt-2">
                          <motion.button
                            onClick={() => updateQuantity(item.id, -1)}
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            className="p-1 bg-white/10 rounded text-white"
                          >
                            <Minus className="w-3 h-3" />
                          </motion.button>
                          <span className="text-white font-medium">{item.quantity}</span>
                          <motion.button
                            onClick={() => updateQuantity(item.id, 1)}
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            className="p-1 bg-white/10 rounded text-white"
                          >
                            <Plus className="w-3 h-3" />
                          </motion.button>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-white font-semibold">₹{(item.price * item.quantity).toLocaleString()}</p>
                        <motion.button
                          onClick={() => removeFromCart(item.id)}
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          className="text-red-400 hover:text-red-300 text-sm mt-2"
                        >
                          Remove
                        </motion.button>
                      </div>
                    </motion.div>
                  ))
                )}
              </div>

              {/* Footer */}
              {cart.length > 0 && (
                <div className="p-6 border-t border-white/10 space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-400">Subtotal</span>
                      <span className="text-white">₹{cartTotal.toLocaleString()}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-400">Delivery</span>
                      <span className="text-green-400">Free</span>
                    </div>
                    <div className="flex items-center justify-between text-lg pt-2 border-t border-white/10">
                      <span className="text-gray-400">Total</span>
                      <span className="text-white font-bold">₹{cartTotal.toLocaleString()}</span>
                    </div>
                  </div>
                  <Button className="w-full py-3" icon={IndianRupee}>
                    Proceed to Checkout
                  </Button>
                  <p className="text-center text-gray-500 text-xs">
                    GST invoice available • EMI options available
                  </p>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
