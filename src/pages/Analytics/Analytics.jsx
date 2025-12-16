import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import CountUp from 'react-countup';
import {
  BarChart3,
  TrendingUp,
  TrendingDown,
  IndianRupee,
  ShoppingCart,
  Users,
  Package,
  ArrowUpRight,
  ArrowDownRight,
  Calendar,
  Download,
  Filter,
} from 'lucide-react';
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from 'recharts';
import useStore from '../../store/store';
import Card from '../../components/UI/Card';
import Button from '../../components/UI/Button';

const revenueData = [
  { month: 'Jan', revenue: 45000, orders: 120, profit: 12000 },
  { month: 'Feb', revenue: 52000, orders: 145, profit: 15000 },
  { month: 'Mar', revenue: 48000, orders: 130, profit: 13500 },
  { month: 'Apr', revenue: 61000, orders: 168, profit: 18000 },
  { month: 'May', revenue: 55000, orders: 155, profit: 16000 },
  { month: 'Jun', revenue: 67000, orders: 182, profit: 21000 },
  { month: 'Jul', revenue: 72000, orders: 198, profit: 24000 },
  { month: 'Aug', revenue: 69000, orders: 190, profit: 22500 },
  { month: 'Sep', revenue: 78000, orders: 215, profit: 26000 },
  { month: 'Oct', revenue: 85000, orders: 235, profit: 29000 },
  { month: 'Nov', revenue: 92000, orders: 258, profit: 32000 },
  { month: 'Dec', revenue: 125000, orders: 350, profit: 45000 },
];

const categoryData = [
  { name: 'Groceries', value: 35, revenue: 43750, color: '#f97316' },
  { name: 'Beverages', value: 25, revenue: 31250, color: '#ec4899' },
  { name: 'Dairy', value: 20, revenue: 25000, color: '#8b5cf6' },
  { name: 'Snacks', value: 12, revenue: 15000, color: '#06b6d4' },
  { name: 'Others', value: 8, revenue: 10000, color: '#22c55e' },
];

const topProducts = [
  { name: 'Tata Tea Premium', sales: 450, revenue: 128250, growth: 12.5 },
  { name: 'Amul Butter 500g', sales: 380, revenue: 104500, growth: 8.3 },
  { name: 'Fortune Oil 5L', sales: 290, revenue: 217500, growth: 15.2 },
  { name: 'Parle-G Biscuits', sales: 620, revenue: 52700, growth: -2.1 },
  { name: 'Maggi Noodles', sales: 510, revenue: 61200, growth: 6.8 },
];

const hourlyData = [
  { hour: '6AM', orders: 5 },
  { hour: '8AM', orders: 15 },
  { hour: '10AM', orders: 25 },
  { hour: '12PM', orders: 35 },
  { hour: '2PM', orders: 28 },
  { hour: '4PM', orders: 32 },
  { hour: '6PM', orders: 45 },
  { hour: '8PM', orders: 38 },
  { hour: '10PM', orders: 20 },
];

export default function Analytics() {
  const { inventory } = useStore();
  const [dateRange, setDateRange] = useState('year');
  
  const stats = useMemo(() => {
    const totalRevenue = revenueData.reduce((sum, d) => sum + d.revenue, 0);
    const totalOrders = revenueData.reduce((sum, d) => sum + d.orders, 0);
    const totalProfit = revenueData.reduce((sum, d) => sum + d.profit, 0);
    const avgOrderValue = totalRevenue / totalOrders;
    return { totalRevenue, totalOrders, totalProfit, avgOrderValue };
  }, []);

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

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-gray-900/95 border border-white/10 rounded-xl p-3 shadow-xl">
          <p className="text-white font-medium mb-1">{label}</p>
          {payload.map((entry, index) => (
            <p key={index} className="text-sm" style={{ color: entry.color }}>
              {entry.name}: {entry.name.includes('revenue') || entry.name.includes('profit') ? '₹' : ''}{entry.value.toLocaleString()}
            </p>
          ))}
        </div>
      );
    }
    return null;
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
            Business <span className="text-gradient">Analytics</span>
          </h1>
          <p className="text-gray-400">Track your store performance and growth metrics</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center bg-white/5 border border-white/10 rounded-xl p-1">
            {['week', 'month', 'year'].map((range) => (
              <motion.button
                key={range}
                onClick={() => setDateRange(range)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={[
                  'px-4 py-2 rounded-lg text-sm font-medium transition-all capitalize',
                  dateRange === range
                    ? 'bg-gradient-to-r from-orange-500 to-pink-500 text-white'
                    : 'text-gray-400 hover:text-white',
                ].join(' ')}
              >
                {range}
              </motion.button>
            ))}
          </div>
          <Button variant="secondary" icon={Download}>
            Export
          </Button>
        </div>
      </motion.div>

      {/* Stats Grid */}
      <motion.div variants={itemVariants} className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Total Revenue', value: stats.totalRevenue, prefix: '₹', change: 23.5, icon: IndianRupee, color: 'from-green-500 to-emerald-500' },
          { label: 'Total Orders', value: stats.totalOrders, change: 18.2, icon: ShoppingCart, color: 'from-blue-500 to-cyan-500' },
          { label: 'Net Profit', value: stats.totalProfit, prefix: '₹', change: 15.8, icon: TrendingUp, color: 'from-purple-500 to-pink-500' },
          { label: 'Avg Order Value', value: Math.round(stats.avgOrderValue), prefix: '₹', change: 4.3, icon: BarChart3, color: 'from-orange-500 to-amber-500' },
        ].map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ y: -5, scale: 1.02 }}
            className="relative overflow-hidden rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 p-5"
          >
            <div className={`absolute inset-0 bg-gradient-to-br ${stat.color} opacity-5`} />
            <div className="flex items-start justify-between mb-3">
              <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center`}>
                <stat.icon className="w-5 h-5 text-white" />
              </div>
              <div className={`flex items-center gap-1 px-2 py-0.5 rounded-lg text-xs font-medium ${
                stat.change >= 0 ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'
              }`}>
                {stat.change >= 0 ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                {Math.abs(stat.change)}%
              </div>
            </div>
            <p className="text-gray-400 text-sm mb-1">{stat.label}</p>
            <p className="text-2xl font-bold text-white">
              {stat.prefix}<CountUp end={stat.value} duration={2} separator="," />
            </p>
          </motion.div>
        ))}
      </motion.div>

      {/* Charts Row 1 */}
      <motion.div variants={itemVariants} className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Revenue Chart */}
        <Card className="lg:col-span-2" animate={false}>
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-xl font-bold text-white">Revenue Overview</h3>
              <p className="text-gray-400 text-sm">Monthly revenue and profit trends</p>
            </div>
            <div className="flex items-center gap-4 text-sm">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-gradient-to-r from-orange-500 to-pink-500" />
                <span className="text-gray-400">Revenue</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-gradient-to-r from-green-500 to-emerald-500" />
                <span className="text-gray-400">Profit</span>
              </div>
            </div>
          </div>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={revenueData}>
                <defs>
                  <linearGradient id="revenueGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#f97316" stopOpacity={0.5} />
                    <stop offset="100%" stopColor="#f97316" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="profitGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#22c55e" stopOpacity={0.5} />
                    <stop offset="100%" stopColor="#22c55e" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: '#9ca3af', fontSize: 12 }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#9ca3af', fontSize: 12 }} tickFormatter={(v) => `₹${v/1000}k`} />
                <Tooltip content={<CustomTooltip />} />
                <Area type="monotone" dataKey="revenue" stroke="#f97316" strokeWidth={2} fill="url(#revenueGradient)" name="revenue" />
                <Area type="monotone" dataKey="profit" stroke="#22c55e" strokeWidth={2} fill="url(#profitGradient)" name="profit" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Category Distribution */}
        <Card animate={false}>
          <h3 className="text-xl font-bold text-white mb-6">Sales by Category</h3>
          <div className="h-52">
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
                <Tooltip content={<CustomTooltip />} />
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
                <div className="text-right">
                  <span className="text-white font-medium text-sm">{item.value}%</span>
                  <span className="text-gray-500 text-xs ml-2">₹{(item.revenue/1000).toFixed(1)}k</span>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </motion.div>

      {/* Charts Row 2 */}
      <motion.div variants={itemVariants} className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Orders by Hour */}
        <Card animate={false}>
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-xl font-bold text-white">Peak Hours</h3>
              <p className="text-gray-400 text-sm">Best times for sales</p>
            </div>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={hourlyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="hour" axisLine={false} tickLine={false} tick={{ fill: '#9ca3af', fontSize: 12 }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#9ca3af', fontSize: 12 }} />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="orders" fill="url(#barGradient)" radius={[4, 4, 0, 0]} name="orders">
                  <defs>
                    <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#ec4899" />
                      <stop offset="100%" stopColor="#8b5cf6" />
                    </linearGradient>
                  </defs>
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Top Products */}
        <Card animate={false}>
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-xl font-bold text-white">Top Products</h3>
              <p className="text-gray-400 text-sm">Best performing items</p>
            </div>
          </div>
          <div className="space-y-4">
            {topProducts.map((product, index) => (
              <motion.div
                key={product.name}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + index * 0.1 }}
                className="flex items-center gap-4 p-3 rounded-xl hover:bg-white/5 transition-colors"
              >
                <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-orange-500 to-pink-500 flex items-center justify-center text-white font-bold text-sm">
                  {index + 1}
                </span>
                <div className="flex-1 min-w-0">
                  <p className="text-white font-medium truncate">{product.name}</p>
                  <p className="text-gray-500 text-sm">{product.sales} units sold</p>
                </div>
                <div className="text-right">
                  <p className="text-white font-semibold">₹{product.revenue.toLocaleString()}</p>
                  <p className={`text-sm flex items-center justify-end gap-1 ${
                    product.growth >= 0 ? 'text-green-400' : 'text-red-400'
                  }`}>
                    {product.growth >= 0 ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                    {Math.abs(product.growth)}%
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </Card>
      </motion.div>

      {/* Insights Banner */}
      <motion.div
        variants={itemVariants}
        whileHover={{ scale: 1.01 }}
        className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-purple-600 via-pink-600 to-orange-600 p-8"
      >
        <div className="absolute inset-0 bg-black/20" />
        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
              <TrendingUp className="w-8 h-8 text-white" />
            </div>
            <div>
              <h3 className="text-2xl font-bold text-white mb-1">
                Your sales grew 23.5% this month! 🎉
              </h3>
              <p className="text-white/80">
                Keep it up! Consider restocking your top-selling products.
              </p>
            </div>
          </div>
          <Button variant="secondary" icon={ArrowUpRight} iconPosition="right">
            View Details
          </Button>
        </div>
      </motion.div>
    </motion.div>
  );
}
