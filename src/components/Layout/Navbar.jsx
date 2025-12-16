import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  Bell,
  Search,
  Settings,
  Sparkles,
  Moon,
  Sun,
  Menu,
  X,
} from 'lucide-react';
import useStore from '../../store/store';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const { profile } = useStore();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const notifications = [
    { id: 1, title: 'New order received!', message: 'Order #1234 from Mumbai', time: '2 min ago', unread: true },
    { id: 2, title: 'Low stock alert', message: 'Tata Tea Premium is running low', time: '1 hour ago', unread: true },
    { id: 3, title: 'Payment received', message: 'Rs. 5,000 credited to account', time: '3 hours ago', unread: false },
  ];

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className={[
        'fixed top-0 right-0 left-0 md:left-[280px] z-30 transition-all duration-300',
        scrolled ? 'bg-gray-900/80 backdrop-blur-xl border-b border-white/10' : 'bg-transparent',
      ].join(' ')}
    >
      <div className="px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Search */}
          <div className="flex-1 max-w-md">
            <motion.div
              initial={false}
              animate={{ width: searchOpen ? '100%' : 'auto' }}
              className="relative"
            >
              <AnimatePresence mode="wait">
                {searchOpen ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="flex items-center gap-2"
                  >
                    <div className="relative flex-1">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <input
                        type="text"
                        placeholder="Search products, orders, customers..."
                        autoFocus
                        className="w-full pl-10 pr-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-orange-500/50 focus:ring-2 focus:ring-orange-500/20"
                      />
                    </div>
                    <motion.button
                      onClick={() => setSearchOpen(false)}
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      className="p-2 text-gray-400 hover:text-white"
                    >
                      <X className="w-5 h-5" />
                    </motion.button>
                  </motion.div>
                ) : (
                  <motion.button
                    onClick={() => setSearchOpen(true)}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex items-center gap-2 px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-gray-400 hover:text-white hover:border-white/20 transition-all"
                  >
                    <Search className="w-5 h-5" />
                    <span className="hidden sm:inline">Search...</span>
                    <kbd className="hidden md:inline px-2 py-0.5 bg-white/10 rounded text-xs">Ctrl+K</kbd>
                  </motion.button>
                )}
              </AnimatePresence>
            </motion.div>
          </div>

          {/* Right section */}
          <div className="flex items-center gap-3">
            {/* Notifications */}
            <div className="relative">
              <motion.button
                onClick={() => setNotificationsOpen(!notificationsOpen)}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="relative p-2.5 bg-white/5 border border-white/10 rounded-xl text-gray-400 hover:text-white hover:border-white/20 transition-all"
              >
                <Bell className="w-5 h-5" />
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-gradient-to-r from-orange-500 to-pink-500 rounded-full text-white text-xs flex items-center justify-center font-bold animate-pulse">
                  2
                </span>
              </motion.button>

              <AnimatePresence>
                {notificationsOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    className="absolute right-0 mt-2 w-80 bg-gray-900/95 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl overflow-hidden z-50"
                  >
                    <div className="p-4 border-b border-white/10">
                      <h3 className="text-white font-semibold">Notifications</h3>
                    </div>
                    <div className="max-h-80 overflow-y-auto">
                      {notifications.map((notif) => (
                        <motion.div
                          key={notif.id}
                          whileHover={{ backgroundColor: 'rgba(255,255,255,0.05)' }}
                          className="p-4 border-b border-white/5 cursor-pointer"
                        >
                          <div className="flex items-start gap-3">
                            {notif.unread && (
                              <span className="w-2 h-2 mt-2 rounded-full bg-orange-500 flex-shrink-0" />
                            )}
                            <div className="flex-1">
                              <p className="text-white font-medium">{notif.title}</p>
                              <p className="text-gray-400 text-sm">{notif.message}</p>
                              <p className="text-gray-500 text-xs mt-1">{notif.time}</p>
                            </div>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                    <div className="p-3 text-center border-t border-white/10">
                      <button className="text-orange-400 hover:text-orange-300 text-sm font-medium">
                        View all notifications
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Settings */}
            <motion.button
              whileHover={{ scale: 1.1, rotate: 90 }}
              whileTap={{ scale: 0.9 }}
              className="p-2.5 bg-white/5 border border-white/10 rounded-xl text-gray-400 hover:text-white hover:border-white/20 transition-all"
            >
              <Settings className="w-5 h-5" />
            </motion.button>

            {/* Profile */}
            <Link to="/profile">
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center gap-3 px-3 py-2 bg-white/5 border border-white/10 rounded-xl hover:border-white/20 transition-all"
              >
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-orange-500 to-pink-500 flex items-center justify-center text-white font-bold text-sm">
                  {profile?.ownerName?.charAt(0) || 'R'}
                </div>
                <div className="hidden sm:block">
                  <p className="text-white text-sm font-medium">{profile?.ownerName || 'Raj Kumar'}</p>
                  <p className="text-gray-400 text-xs">{profile?.businessName || 'Business Owner'}</p>
                </div>
              </motion.div>
            </Link>
          </div>
        </div>
      </div>
    </motion.nav>
  );
}
