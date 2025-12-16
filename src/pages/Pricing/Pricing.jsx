import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Check,
  X,
  Sparkles,
  Package,
  Megaphone,
  BarChart3,
  ShoppingBag,
  Crown,
  Zap,
  Gift,
  Clock,
  Shield,
  Star,
  ArrowRight,
  IndianRupee,
  Calendar,
  Percent,
  CheckCircle,
  Info,
} from 'lucide-react';
import Button from '../../components/UI/Button';

const modules = [
  {
    id: 'marketplace',
    name: 'Marketplace Access',
    icon: ShoppingBag,
    price: 0,
    period: 'Forever Free',
    color: 'from-green-500 to-emerald-500',
    bgColor: 'bg-green-500/10',
    borderColor: 'border-green-500/30',
    textColor: 'text-green-400',
    description: 'Buy & sell second-hand business equipment',
    features: [
      'Browse all equipment categories',
      'Add items to wishlist',
      'Request custom products',
      'Secure checkout',
      'Order tracking',
      'Seller ratings & reviews',
    ],
    notIncluded: [],
    popular: false,
    isFree: true,
  },
  {
    id: 'inventory',
    name: 'Inventory Management',
    icon: Package,
    price: 199,
    period: '/month',
    color: 'from-blue-500 to-cyan-500',
    bgColor: 'bg-blue-500/10',
    borderColor: 'border-blue-500/30',
    textColor: 'text-blue-400',
    description: 'Track and manage your stock efficiently',
    features: [
      'Unlimited inventory items',
      'Low stock alerts',
      'Barcode/SKU support',
      'Stock movement history',
      'Category organization',
      'Bulk import/export (CSV)',
      'Multi-location support',
      'Expiry date tracking',
    ],
    notIncluded: [],
    popular: true,
    isFree: false,
  },
  {
    id: 'marketing',
    name: 'Marketing Tools',
    icon: Megaphone,
    price: 149,
    period: '/month',
    color: 'from-pink-500 to-rose-500',
    bgColor: 'bg-pink-500/10',
    borderColor: 'border-pink-500/30',
    textColor: 'text-pink-400',
    description: 'Create stunning promotional content',
    features: [
      'AI Poster Generator',
      '50+ poster templates',
      'Custom brand colors',
      'Festival & offer templates',
      'Social media formats',
      'WhatsApp status creator',
      'QR code generator',
      'Download in HD',
    ],
    notIncluded: [],
    popular: false,
    isFree: false,
  },
  {
    id: 'analytics',
    name: 'Analytics Dashboard',
    icon: BarChart3,
    price: 99,
    period: '/month',
    color: 'from-purple-500 to-violet-500',
    bgColor: 'bg-purple-500/10',
    borderColor: 'border-purple-500/30',
    textColor: 'text-purple-400',
    description: 'Insights to grow your business',
    features: [
      'Sales analytics',
      'Revenue reports',
      'Inventory insights',
      'Trend analysis',
      'Profit margins',
      'Export reports (PDF)',
      'Weekly email summaries',
      'Growth recommendations',
    ],
    notIncluded: [],
    popular: false,
    isFree: false,
  },
];

const bundlePlan = {
  id: 'bundle',
  name: 'Complete Business Suite',
  icon: Crown,
  originalPrice: 447,
  price: 399,
  period: '/month',
  color: 'from-orange-500 to-amber-500',
  bgColor: 'bg-orange-500/10',
  borderColor: 'border-orange-500/30',
  textColor: 'text-orange-400',
  description: 'Everything you need to run your business',
  savings: 48,
  savingsPercent: 11,
  features: [
    'All Marketplace features',
    'Full Inventory Management',
    'Complete Marketing Tools',
    'Advanced Analytics Dashboard',
    'Priority customer support',
    'Early access to new features',
    'Dedicated account manager',
    'Custom integrations',
  ],
};

const faqs = [
  {
    q: 'How does the 3-month free trial work?',
    a: 'All new users get complete access to all paid modules absolutely free for the first 3 months. No credit card required. After 3 months, you can choose to subscribe to individual modules or the bundle.',
  },
  {
    q: 'Can I switch between plans?',
    a: 'Yes! You can upgrade, downgrade, or switch modules anytime. Changes take effect from your next billing cycle.',
  },
  {
    q: 'Is there a long-term commitment?',
    a: 'No. All our plans are month-to-month. You can cancel anytime without any penalties.',
  },
  {
    q: 'Do you offer annual discounts?',
    a: 'Yes! Pay annually and get 2 months free (16% savings). The bundle becomes just ₹3,990/year instead of ₹4,788.',
  },
  {
    q: 'What payment methods do you accept?',
    a: 'We accept UPI, credit/debit cards, net banking, and wallets like Paytm and PhonePe. GST invoice provided.',
  },
  {
    q: 'Can I get a refund?',
    a: 'Yes, we offer a 7-day money-back guarantee on all paid plans. No questions asked.',
  },
];

export default function Pricing() {
  const [billingCycle, setBillingCycle] = useState('monthly');
  const [selectedModules, setSelectedModules] = useState([]);
  const [expandedFaq, setExpandedFaq] = useState(null);
  const [showTrialModal, setShowTrialModal] = useState(false);

  const toggleModule = (moduleId) => {
    if (moduleId === 'marketplace') return; // Free, always included
    setSelectedModules((prev) =>
      prev.includes(moduleId)
        ? prev.filter((id) => id !== moduleId)
        : [...prev, moduleId]
    );
  };

  const calculateTotal = () => {
    const total = selectedModules.reduce((sum, id) => {
      const module = modules.find((m) => m.id === id);
      return sum + (module?.price || 0);
    }, 0);
    return billingCycle === 'annual' ? Math.round(total * 10) : total;
  };

  const getAnnualPrice = (price) => {
    return Math.round(price * 10); // 2 months free
  };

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
      className="space-y-12 pb-12"
    >
      {/* Header */}
      <motion.div variants={itemVariants} className="text-center max-w-3xl mx-auto">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', delay: 0.2 }}
          className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-green-500/20 to-emerald-500/20 border border-green-500/30 rounded-full text-green-400 text-sm font-medium mb-6"
        >
          <Gift className="w-4 h-4" />
          First 3 Months Completely FREE!
        </motion.div>
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
          Choose Your <span className="text-gradient">Perfect Plan</span>
        </h1>
        <p className="text-gray-400 text-lg">
          Pay only for what you need. Mix and match modules or get the complete bundle and save!
        </p>
      </motion.div>

      {/* Free Trial Banner */}
      <motion.div
        variants={itemVariants}
        className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-green-500/10 via-emerald-500/10 to-teal-500/10 border border-green-500/20 p-6 md:p-8"
      >
        <div className="absolute top-0 right-0 w-64 h-64 bg-green-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
        <div className="relative flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center shadow-lg shadow-green-500/30">
              <Clock className="w-8 h-8 text-white" />
            </div>
            <div>
              <h3 className="text-2xl font-bold text-white">3 Months Free Trial</h3>
              <p className="text-gray-400">Get full access to all premium features. No credit card required.</p>
            </div>
          </div>
          <Button
            onClick={() => setShowTrialModal(true)}
            icon={Zap}
            className="whitespace-nowrap"
          >
            Start Free Trial
          </Button>
        </div>
      </motion.div>

      {/* Billing Toggle */}
      <motion.div variants={itemVariants} className="flex justify-center">
        <div className="inline-flex items-center gap-4 p-2 bg-white/5 rounded-xl border border-white/10">
          <button
            onClick={() => setBillingCycle('monthly')}
            className={`px-6 py-3 rounded-lg font-medium transition-all ${
              billingCycle === 'monthly'
                ? 'bg-gradient-to-r from-orange-500 to-pink-500 text-white shadow-lg'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            Monthly
          </button>
          <button
            onClick={() => setBillingCycle('annual')}
            className={`px-6 py-3 rounded-lg font-medium transition-all flex items-center gap-2 ${
              billingCycle === 'annual'
                ? 'bg-gradient-to-r from-orange-500 to-pink-500 text-white shadow-lg'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            Annual
            <span className="px-2 py-0.5 bg-green-500/20 text-green-400 text-xs rounded-full">
              Save 16%
            </span>
          </button>
        </div>
      </motion.div>

      {/* Individual Modules */}
      <motion.div variants={itemVariants}>
        <h2 className="text-2xl font-bold text-white mb-6 text-center">Individual Modules</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {modules.map((module, index) => (
            <motion.div
              key={module.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -8 }}
              onClick={() => toggleModule(module.id)}
              className={`relative overflow-hidden rounded-2xl border transition-all cursor-pointer ${
                selectedModules.includes(module.id) || module.isFree
                  ? `${module.borderColor} ${module.bgColor}`
                  : 'border-white/10 bg-white/5 hover:border-white/20'
              }`}
            >
              {/* Popular Badge */}
              {module.popular && (
                <div className="absolute top-4 right-4 px-2 py-1 bg-gradient-to-r from-orange-500 to-pink-500 rounded-full text-white text-xs font-bold">
                  Popular
                </div>
              )}

              {/* Free Badge */}
              {module.isFree && (
                <div className="absolute top-4 right-4 px-2 py-1 bg-green-500/20 border border-green-500/30 rounded-full text-green-400 text-xs font-bold">
                  Free Forever
                </div>
              )}

              <div className="p-6">
                {/* Icon */}
                <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${module.color} flex items-center justify-center mb-4 shadow-lg`}>
                  <module.icon className="w-7 h-7 text-white" />
                </div>

                {/* Name & Description */}
                <h3 className="text-xl font-bold text-white mb-2">{module.name}</h3>
                <p className="text-gray-400 text-sm mb-4">{module.description}</p>

                {/* Price */}
                <div className="mb-6">
                  {module.isFree ? (
                    <div className="flex items-baseline gap-1">
                      <span className="text-3xl font-bold text-green-400">FREE</span>
                    </div>
                  ) : (
                    <div className="flex items-baseline gap-1">
                      <span className="text-gray-400">₹</span>
                      <span className="text-3xl font-bold text-white">
                        {billingCycle === 'annual' ? getAnnualPrice(module.price) : module.price}
                      </span>
                      <span className="text-gray-400">
                        {billingCycle === 'annual' ? '/year' : module.period}
                      </span>
                    </div>
                  )}
                  {billingCycle === 'annual' && !module.isFree && (
                    <p className="text-green-400 text-sm mt-1">
                      Save ₹{module.price * 2}/year
                    </p>
                  )}
                </div>

                {/* Features */}
                <ul className="space-y-3 mb-6">
                  {module.features.slice(0, 5).map((feature, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm">
                      <Check className={`w-4 h-4 ${module.textColor} mt-0.5 flex-shrink-0`} />
                      <span className="text-gray-300">{feature}</span>
                    </li>
                  ))}
                  {module.features.length > 5 && (
                    <li className="text-gray-500 text-sm pl-6">
                      +{module.features.length - 5} more features
                    </li>
                  )}
                </ul>

                {/* Select Button */}
                {!module.isFree && (
                  <button
                    className={`w-full py-3 rounded-xl font-semibold transition-all ${
                      selectedModules.includes(module.id)
                        ? `bg-gradient-to-r ${module.color} text-white`
                        : 'bg-white/10 text-white hover:bg-white/20'
                    }`}
                  >
                    {selectedModules.includes(module.id) ? (
                      <span className="flex items-center justify-center gap-2">
                        <CheckCircle className="w-5 h-5" /> Selected
                      </span>
                    ) : (
                      'Add to Plan'
                    )}
                  </button>
                )}
                {module.isFree && (
                  <div className="w-full py-3 rounded-xl bg-green-500/20 text-green-400 font-semibold text-center">
                    Included by Default
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Selected Modules Summary */}
      <AnimatePresence>
        {selectedModules.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 w-full max-w-2xl px-4"
          >
            <div className="bg-gray-900/95 backdrop-blur-xl border border-white/10 rounded-2xl p-4 shadow-2xl">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-gray-400 text-sm">
                    {selectedModules.length} module{selectedModules.length > 1 ? 's' : ''} selected
                  </p>
                  <p className="text-white text-xl font-bold">
                    ₹{calculateTotal()}<span className="text-gray-400 text-sm font-normal">/{billingCycle === 'annual' ? 'year' : 'month'}</span>
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setSelectedModules([])}
                    className="px-4 py-2 text-gray-400 hover:text-white transition-colors"
                  >
                    Clear
                  </button>
                  <Button icon={ArrowRight}>
                    Subscribe Now
                  </Button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bundle Plan */}
      <motion.div variants={itemVariants}>
        <h2 className="text-2xl font-bold text-white mb-6 text-center">Or Get Everything</h2>
        <div className="max-w-3xl mx-auto">
          <motion.div
            whileHover={{ y: -8 }}
            className={`relative overflow-hidden rounded-2xl border-2 ${bundlePlan.borderColor} ${bundlePlan.bgColor}`}
          >
            {/* Best Value Badge */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 px-6 py-2 bg-gradient-to-r from-orange-500 to-amber-500 rounded-full text-white font-bold shadow-lg shadow-orange-500/30">
              Best Value - Save {bundlePlan.savingsPercent}%
            </div>

            <div className="p-8 pt-10">
              <div className="flex flex-col lg:flex-row gap-8">
                {/* Left Side */}
                <div className="flex-1">
                  <div className="flex items-center gap-4 mb-4">
                    <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${bundlePlan.color} flex items-center justify-center shadow-lg shadow-orange-500/30`}>
                      <bundlePlan.icon className="w-8 h-8 text-white" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-white">{bundlePlan.name}</h3>
                      <p className="text-gray-400">{bundlePlan.description}</p>
                    </div>
                  </div>

                  {/* Price */}
                  <div className="mb-6">
                    <div className="flex items-baseline gap-2">
                      <span className="text-gray-500 line-through">₹{bundlePlan.originalPrice}</span>
                      <span className="text-4xl font-bold text-white">
                        ₹{billingCycle === 'annual' ? getAnnualPrice(bundlePlan.price) : bundlePlan.price}
                      </span>
                      <span className="text-gray-400">
                        {billingCycle === 'annual' ? '/year' : bundlePlan.period}
                      </span>
                    </div>
                    <p className="text-green-400 text-sm mt-1">
                      {billingCycle === 'annual' 
                        ? `Save ₹${bundlePlan.originalPrice * 12 - getAnnualPrice(bundlePlan.price)}/year`
                        : `Save ₹${bundlePlan.savings}/month`
                      }
                    </p>
                  </div>

                  <Button icon={Crown} className="w-full lg:w-auto">
                    Get Complete Bundle
                  </Button>
                </div>

                {/* Right Side - Features */}
                <div className="flex-1">
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {bundlePlan.features.map((feature, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm">
                        <Check className={`w-4 h-4 ${bundlePlan.textColor} mt-0.5 flex-shrink-0`} />
                        <span className="text-gray-300">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* Feature Comparison */}
      <motion.div variants={itemVariants} className="overflow-x-auto">
        <h2 className="text-2xl font-bold text-white mb-6 text-center">Compare Features</h2>
        <div className="min-w-[800px] bg-white/5 border border-white/10 rounded-2xl overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/10">
                <th className="text-left p-4 text-gray-400 font-medium">Feature</th>
                {modules.map((m) => (
                  <th key={m.id} className="p-4 text-center">
                    <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full ${m.bgColor} ${m.textColor} text-sm font-medium`}>
                      <m.icon className="w-4 h-4" />
                      {m.name.split(' ')[0]}
                    </div>
                  </th>
                ))}
                <th className="p-4 text-center">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-500/20 text-orange-400 text-sm font-medium">
                    <Crown className="w-4 h-4" />
                    Bundle
                  </div>
                </th>
              </tr>
            </thead>
            <tbody>
              {[
                { feature: 'Browse Marketplace', marketplace: true, inventory: true, marketing: true, analytics: true, bundle: true },
                { feature: 'Purchase Equipment', marketplace: true, inventory: true, marketing: true, analytics: true, bundle: true },
                { feature: 'Inventory Tracking', marketplace: false, inventory: true, marketing: false, analytics: false, bundle: true },
                { feature: 'Low Stock Alerts', marketplace: false, inventory: true, marketing: false, analytics: false, bundle: true },
                { feature: 'Poster Generator', marketplace: false, inventory: false, marketing: true, analytics: false, bundle: true },
                { feature: 'Marketing Templates', marketplace: false, inventory: false, marketing: true, analytics: false, bundle: true },
                { feature: 'Sales Analytics', marketplace: false, inventory: false, marketing: false, analytics: true, bundle: true },
                { feature: 'Revenue Reports', marketplace: false, inventory: false, marketing: false, analytics: true, bundle: true },
                { feature: 'Priority Support', marketplace: false, inventory: false, marketing: false, analytics: false, bundle: true },
              ].map((row, i) => (
                <tr key={i} className="border-b border-white/5 hover:bg-white/5">
                  <td className="p-4 text-gray-300">{row.feature}</td>
                  <td className="p-4 text-center">
                    {row.marketplace ? (
                      <Check className="w-5 h-5 text-green-400 mx-auto" />
                    ) : (
                      <X className="w-5 h-5 text-gray-600 mx-auto" />
                    )}
                  </td>
                  <td className="p-4 text-center">
                    {row.inventory ? (
                      <Check className="w-5 h-5 text-blue-400 mx-auto" />
                    ) : (
                      <X className="w-5 h-5 text-gray-600 mx-auto" />
                    )}
                  </td>
                  <td className="p-4 text-center">
                    {row.marketing ? (
                      <Check className="w-5 h-5 text-pink-400 mx-auto" />
                    ) : (
                      <X className="w-5 h-5 text-gray-600 mx-auto" />
                    )}
                  </td>
                  <td className="p-4 text-center">
                    {row.analytics ? (
                      <Check className="w-5 h-5 text-purple-400 mx-auto" />
                    ) : (
                      <X className="w-5 h-5 text-gray-600 mx-auto" />
                    )}
                  </td>
                  <td className="p-4 text-center">
                    {row.bundle ? (
                      <Check className="w-5 h-5 text-orange-400 mx-auto" />
                    ) : (
                      <X className="w-5 h-5 text-gray-600 mx-auto" />
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>

      {/* FAQs */}
      <motion.div variants={itemVariants}>
        <h2 className="text-2xl font-bold text-white mb-6 text-center">Frequently Asked Questions</h2>
        <div className="max-w-3xl mx-auto space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={false}
              className="bg-white/5 border border-white/10 rounded-xl overflow-hidden"
            >
              <button
                onClick={() => setExpandedFaq(expandedFaq === index ? null : index)}
                className="w-full flex items-center justify-between p-4 text-left"
              >
                <span className="text-white font-medium">{faq.q}</span>
                <motion.div
                  animate={{ rotate: expandedFaq === index ? 180 : 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <ChevronDown className="w-5 h-5 text-gray-400" />
                </motion.div>
              </button>
              <AnimatePresence>
                {expandedFaq === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <p className="px-4 pb-4 text-gray-400">{faq.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Trust Badges */}
      <motion.div variants={itemVariants} className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { icon: Shield, label: '7-Day Money Back', desc: 'No questions asked' },
          { icon: Clock, label: '3 Months Free', desc: 'For new users' },
          { icon: Star, label: '4.8/5 Rating', desc: '10,000+ businesses' },
          { icon: IndianRupee, label: 'GST Invoice', desc: 'Claim tax benefits' },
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

      {/* Trial Modal */}
      <AnimatePresence>
        {showTrialModal && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowTrialModal(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-md bg-gray-900/95 border border-white/10 rounded-2xl z-50 overflow-hidden"
            >
              <div className="p-6 text-center">
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center mx-auto mb-6 shadow-lg shadow-green-500/30">
                  <Gift className="w-10 h-10 text-white" />
                </div>
                <h2 className="text-2xl font-bold text-white mb-2">Start Your Free Trial</h2>
                <p className="text-gray-400 mb-6">
                  Get complete access to all premium features for 3 months. No credit card required!
                </p>
                
                <div className="space-y-3 mb-6 text-left">
                  {['Inventory Management', 'Marketing Tools', 'Analytics Dashboard', 'Priority Support'].map((feature) => (
                    <div key={feature} className="flex items-center gap-3 p-3 bg-white/5 rounded-lg">
                      <Check className="w-5 h-5 text-green-400" />
                      <span className="text-white">{feature}</span>
                      <span className="ml-auto px-2 py-0.5 bg-green-500/20 text-green-400 text-xs rounded">FREE</span>
                    </div>
                  ))}
                </div>

                <div className="flex gap-3">
                  <button
                    onClick={() => setShowTrialModal(false)}
                    className="flex-1 py-3 bg-white/10 hover:bg-white/20 rounded-xl text-white font-medium transition-colors"
                  >
                    Maybe Later
                  </button>
                  <Button onClick={() => setShowTrialModal(false)} icon={Zap} className="flex-1">
                    Activate Now
                  </Button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

// Missing import
const ChevronDown = ({ className }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
  </svg>
);
