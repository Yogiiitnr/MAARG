import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import CountUp from 'react-countup';
import {
  TrendingUp,
  TrendingDown,
  Package,
  ShoppingCart,
  Users,
  IndianRupee,
  ArrowUpRight,
  ArrowDownRight,
  Sparkles,
  BarChart3,
  Clock,
  Target,
  Zap,
  Gift,
  Bell,
} from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import useStore from '../store/store';
import Card from '../components/UI/Card';
import Button from '../components/UI/Button';

const salesData = [
  { name: 'Mon', sales: 4000, orders: 24 },
  { name: 'Tue', sales: 3000, orders: 18 },
  { name: 'Wed', sales: 5000, orders: 32 },
  { name: 'Thu', sales: 2780, orders: 15 },
  { name: 'Fri', sales: 6890, orders: 45 },
  { name: 'Sat', sales: 8390, orders: 56 },
  { name: 'Sun', sales: 7490, orders: 48 },
];

const categoryData = [
  { name: 'Groceries', value: 35, color: '#f97316' },
  { name: 'Beverages', value: 25, color: '#ec4899' },
  { name: 'Dairy', value: 20, color: '#8b5cf6' },
  { name: 'Snacks', value: 20, color: '#06b6d4' },
];

const recentActivities = [
  { id: 1, type: 'order', message: 'New order #1234 received', time: '2 min ago', icon: ShoppingCart },
  { id: 2, type: 'stock', message: 'Tata Tea stock updated', time: '15 min ago', icon: Package },
  { id: 3, type: 'customer', message: 'New customer registered', time: '1 hour ago', icon: Users },
  { id: 4, type: 'payment', message: 'Payment of Rs.2,500 received', time: '2 hours ago', icon: IndianRupee },
];

const quickActions = [
  { label: 'Add Product', icon: Package, color: 'from-blue-500 to-cyan-500', path: '/inventory' },
  { label: 'New Order', icon: ShoppingCart, color: 'from-green-500 to-emerald-500', path: '/marketplace' },
  { label: 'Create Poster', icon: Sparkles, color: 'from-orange-500 to-pink-500', path: '/marketing' },
  { label: 'View Reports', icon: BarChart3, color: 'from-purple-500 to-violet-500', path: '/analytics' },
];

export default function Home() {
  const { profile, inventory } = useStore();
  const [greeting, setGreeting] = useState('');

  useEffect(() => {
    const hour = new Date().getHours();
    if (hour < 12) setGreeting('Good Morning');
    else if (hour < 17) setGreeting('Good Afternoon');
    else setGreeting('Good Evening');
  }, []);

  const stats = [
    {
      title: 'Total Revenue',
      value: 125400,
      prefix: '₹',
      change: 12.5,
      trend: 'up',
      icon: IndianRupee,
      color: 'from-green-500 to-emerald-500',
    },
    {
      title: 'Total Orders',
      value: 238,
      change: 8.2,
      trend: 'up',
      icon: ShoppingCart,
      color: 'from-blue-500 to-cyan-500',
    },
    {
      title: 'Products',
      value: inventory.length,
      change: 5.1,
      trend: 'up',
      icon: Package,
      color: 'from-orange-500 to-amber-500',
    },
    {
      title: 'Customers',
      value: 1247,
      change: -2.4,
      trend: 'down',
      icon: Users,
      color: 'from-purple-500 to-pink-500',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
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
            {greeting}, <span className="text-gradient">{profile?.ownerName || 'Raj'}!</span>
          </h1>
          <p className="text-gray-400">
            Here's what's happening with your store today
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="secondary" icon={Bell}>
            Alerts
          </Button>
          <Button icon={Zap}>
            Quick Sale
          </Button>
        </div>
      </motion.div>

      {/* Stats Grid */}
      <motion.div variants={itemVariants} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ y: -5, scale: 1.02 }}
            className="relative overflow-hidden rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 p-6 group"
          >
            {/* Background gradient */}
            <div className={`absolute inset-0 bg-gradient-to-br ${stat.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500`} />
            
            <div className="flex items-start justify-between mb-4">
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center shadow-lg`}>
                <stat.icon className="w-6 h-6 text-white" />
              </div>
              <div className={`flex items-center gap-1 px-2 py-1 rounded-lg text-sm font-medium ${
                stat.trend === 'up' 
                  ? 'bg-green-500/20 text-green-400' 
                  : 'bg-red-500/20 text-red-400'
              }`}>
                {stat.trend === 'up' ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
                {Math.abs(stat.change)}%
              </div>
            </div>
            
            <p className="text-gray-400 text-sm mb-1">{stat.title}</p>
            <p className="text-3xl font-bold text-white">
              {stat.prefix}
              <CountUp end={stat.value} duration={2} separator="," />
            </p>
          </motion.div>
        ))}
      </motion.div>

      {/* Quick Actions */}
      <motion.div variants={itemVariants}>
        <h2 className="text-xl font-bold text-white mb-4">Quick Actions</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {quickActions.map((action, index) => (
            <Link key={action.label} to={action.path}>
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3 + index * 0.1 }}
                whileHover={{ y: -5, scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`relative overflow-hidden rounded-2xl bg-gradient-to-br ${action.color} p-6 cursor-pointer group`}
              >
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity" />
                <action.icon className="w-8 h-8 text-white mb-3" />
                <p className="text-white font-semibold">{action.label}</p>
                <ArrowUpRight className="absolute top-4 right-4 w-5 h-5 text-white/50 group-hover:text-white transition-colors" />
              </motion.div>
            </Link>
          ))}
        </div>
      </motion.div>

      {/* Charts Row */}
      <motion.div variants={itemVariants} className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Sales Chart */}
        <Card className="lg:col-span-2" animate={false}>
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-xl font-bold text-white">Sales Overview</h3>
              <p className="text-gray-400 text-sm">Weekly revenue trends</p>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-gradient-to-r from-orange-500 to-pink-500" />
              <span className="text-gray-400 text-sm">Revenue</span>
            </div>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={salesData}>
                <defs>
                  <linearGradient id="salesGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#f97316" stopOpacity={0.5} />
                    <stop offset="100%" stopColor="#f97316" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#9ca3af' }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#9ca3af' }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'rgba(17, 24, 39, 0.9)',
                    border: '1px solid rgba(255,255,255,0.1)',
                    borderRadius: '12px',
                    color: '#fff',
                  }}
                  formatter={(value) => [`₹${value.toLocaleString()}`, 'Revenue']}
                />
                <Area
                  type="monotone"
                  dataKey="sales"
                  stroke="#f97316"
                  strokeWidth={3}
                  fill="url(#salesGradient)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Category Distribution */}
        <Card animate={false}>
          <h3 className="text-xl font-bold text-white mb-6">Sales by Category</h3>
          <div className="h-48">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={index} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'rgba(17, 24, 39, 0.9)',
                    border: '1px solid rgba(255,255,255,0.1)',
                    borderRadius: '12px',
                    color: '#fff',
                  }}
                  formatter={(value) => [`${value}%`, 'Share']}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="space-y-2 mt-4">
            {categoryData.map((item) => (
              <div key={item.name} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                  <span className="text-gray-300 text-sm">{item.name}</span>
                </div>
                <span className="text-white font-medium">{item.value}%</span>
              </div>
            ))}
          </div>
        </Card>
      </motion.div>

      {/* Recent Activity & Low Stock */}
      <motion.div variants={itemVariants} className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Activity */}
        <Card animate={false}>
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-bold text-white">Recent Activity</h3>
            <button className="text-orange-400 hover:text-orange-300 text-sm font-medium">
              View All
            </button>
          </div>
          <div className="space-y-4">
            {recentActivities.map((activity, index) => (
              <motion.div
                key={activity.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 + index * 0.1 }}
                className="flex items-center gap-4 p-3 rounded-xl hover:bg-white/5 transition-colors"
              >
                <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center">
                  <activity.icon className="w-5 h-5 text-orange-400" />
                </div>
                <div className="flex-1">
                  <p className="text-white font-medium">{activity.message}</p>
                  <p className="text-gray-500 text-sm flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {activity.time}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </Card>

        {/* Low Stock Alert */}
        <Card animate={false}>
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-bold text-white">Low Stock Alert</h3>
            <Link to="/inventory" className="text-orange-400 hover:text-orange-300 text-sm font-medium">
              Manage Stock
            </Link>
          </div>
          <div className="space-y-4">
            {inventory.filter(item => item.quantity <= item.lowStockAlert).slice(0, 4).map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 + index * 0.1 }}
                className="flex items-center gap-4 p-3 rounded-xl bg-red-500/10 border border-red-500/20"
              >
                <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center text-2xl">
                  {item.image || '📦'}
                </div>
                <div className="flex-1">
                  <p className="text-white font-medium">{item.name}</p>
                  <p className="text-red-400 text-sm">Only {item.quantity} left</p>
                </div>
                <Button variant="danger" size="sm">
                  Restock
                </Button>
              </motion.div>
            ))}
            {inventory.filter(item => item.quantity <= item.lowStockAlert).length === 0 && (
              <div className="text-center py-8">
                <div className="w-16 h-16 rounded-full bg-green-500/20 flex items-center justify-center mx-auto mb-4">
                  <Target className="w-8 h-8 text-green-400" />
                </div>
                <p className="text-gray-300">All items are well stocked!</p>
              </div>
            )}
          </div>
        </Card>
      </motion.div>

      {/* Promotional Banner */}
      <motion.div
        variants={itemVariants}
        whileHover={{ scale: 1.01 }}
        className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-orange-600 via-pink-600 to-purple-600 p-8"
      >
        <div className="absolute inset-0 bg-black/20" />
        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
              <Gift className="w-8 h-8 text-white" />
            </div>
            <div>
              <h3 className="text-2xl font-bold text-white mb-1">
                Diwali Sale is Coming!
              </h3>
              <p className="text-white/80">
                Get your store ready for the biggest shopping season
              </p>
            </div>
          </div>
          <Button variant="secondary" icon={ArrowUpRight} iconPosition="right">
            Prepare Now
          </Button>
        </div>
        
        {/* Decorative elements */}
        <div className="absolute -right-10 -top-10 w-40 h-40 bg-white/10 rounded-full blur-3xl" />
        <div className="absolute -left-10 -bottom-10 w-32 h-32 bg-white/10 rounded-full blur-3xl" />
      </motion.div>
    </motion.div>
  );
}
