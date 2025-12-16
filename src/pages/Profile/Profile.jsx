import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  User,
  Building2,
  MapPin,
  Mail,
  Phone,
  Save,
  Camera,
  Shield,
  Bell,
  Globe,
  CreditCard,
  Key,
  CheckCircle,
  Edit3,
} from 'lucide-react';
import useStore from '../../store/store';
import Card from '../../components/UI/Card';
import Button from '../../components/UI/Button';

const businessTypes = [
  'Kirana Store',
  'General Store',
  'Supermarket',
  'Medical Store',
  'Electronics',
  'Clothing',
  'Restaurant',
  'Other',
];

export default function Profile() {
  const { profile, updateProfile } = useStore();
  const [editing, setEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [formData, setFormData] = useState({
    ownerName: profile?.ownerName || '',
    businessName: profile?.businessName || '',
    businessType: profile?.businessType || 'General Store',
    phone: profile?.phone || '',
    email: profile?.email || '',
    address: profile?.address || '',
    city: profile?.city || '',
    gstNumber: profile?.gstNumber || '',
  });

  const handleSave = async () => {
    setSaving(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    updateProfile(formData);
    setEditing(false);
    setSaving(false);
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
      className="max-w-4xl mx-auto space-y-8"
    >
      {/* Header */}
      <motion.div variants={itemVariants}>
        <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">
          My <span className="text-gradient">Profile</span>
        </h1>
        <p className="text-gray-400">Manage your account and business information</p>
      </motion.div>

      {/* Profile Card */}
      <motion.div variants={itemVariants}>
        <Card className="relative overflow-hidden">
          {/* Background decoration */}
          <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-r from-orange-500 via-pink-500 to-purple-500 opacity-20" />
          
          <div className="relative pt-8">
            {/* Avatar Section */}
            <div className="flex flex-col md:flex-row items-center gap-6 mb-8">
              <div className="relative">
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="w-28 h-28 rounded-2xl bg-gradient-to-br from-orange-500 to-pink-500 flex items-center justify-center text-white text-4xl font-bold shadow-lg shadow-orange-500/30"
                >
                  {formData.businessName?.charAt(0) || 'M'}
                </motion.div>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  className="absolute -bottom-2 -right-2 w-10 h-10 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center text-white"
                >
                  <Camera className="w-5 h-5" />
                </motion.button>
              </div>
              
              <div className="text-center md:text-left flex-1">
                <h2 className="text-2xl font-bold text-white mb-1">{formData.businessName || 'Your Business'}</h2>
                <p className="text-gray-400 mb-2">{formData.ownerName || 'Owner Name'}</p>
                <div className="flex items-center justify-center md:justify-start gap-2">
                  <span className="px-3 py-1 bg-green-500/20 text-green-400 rounded-full text-sm font-medium flex items-center gap-1">
                    <CheckCircle className="w-4 h-4" />
                    Verified
                  </span>
                  <span className="px-3 py-1 bg-orange-500/20 text-orange-400 rounded-full text-sm font-medium">
                    {formData.businessType}
                  </span>
                </div>
              </div>

              <Button
                onClick={() => setEditing(!editing)}
                variant={editing ? 'secondary' : 'primary'}
                icon={editing ? null : Edit3}
              >
                {editing ? 'Cancel' : 'Edit Profile'}
              </Button>
            </div>

            {/* Form */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Owner Name */}
              <div>
                <label className="block text-gray-300 text-sm font-medium mb-2">
                  <User className="w-4 h-4 inline mr-2" />
                  Owner Name
                </label>
                <input
                  type="text"
                  value={formData.ownerName}
                  onChange={(e) => setFormData({ ...formData, ownerName: e.target.value })}
                  disabled={!editing}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-orange-500 disabled:opacity-60 disabled:cursor-not-allowed"
                  placeholder="Enter your name"
                />
              </div>

              {/* Business Name */}
              <div>
                <label className="block text-gray-300 text-sm font-medium mb-2">
                  <Building2 className="w-4 h-4 inline mr-2" />
                  Business Name
                </label>
                <input
                  type="text"
                  value={formData.businessName}
                  onChange={(e) => setFormData({ ...formData, businessName: e.target.value })}
                  disabled={!editing}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-orange-500 disabled:opacity-60 disabled:cursor-not-allowed"
                  placeholder="Enter business name"
                />
              </div>

              {/* Business Type */}
              <div>
                <label className="block text-gray-300 text-sm font-medium mb-2">
                  <Globe className="w-4 h-4 inline mr-2" />
                  Business Type
                </label>
                <select
                  value={formData.businessType}
                  onChange={(e) => setFormData({ ...formData, businessType: e.target.value })}
                  disabled={!editing}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-orange-500 disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {businessTypes.map((type) => (
                    <option key={type} value={type} className="bg-gray-900">{type}</option>
                  ))}
                </select>
              </div>

              {/* Phone */}
              <div>
                <label className="block text-gray-300 text-sm font-medium mb-2">
                  <Phone className="w-4 h-4 inline mr-2" />
                  Phone Number
                </label>
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  disabled={!editing}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-orange-500 disabled:opacity-60 disabled:cursor-not-allowed"
                  placeholder="+91 98765 43210"
                />
              </div>

              {/* Email */}
              <div>
                <label className="block text-gray-300 text-sm font-medium mb-2">
                  <Mail className="w-4 h-4 inline mr-2" />
                  Email Address
                </label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  disabled={!editing}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-orange-500 disabled:opacity-60 disabled:cursor-not-allowed"
                  placeholder="email@example.com"
                />
              </div>

              {/* City */}
              <div>
                <label className="block text-gray-300 text-sm font-medium mb-2">
                  <MapPin className="w-4 h-4 inline mr-2" />
                  City
                </label>
                <input
                  type="text"
                  value={formData.city}
                  onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                  disabled={!editing}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-orange-500 disabled:opacity-60 disabled:cursor-not-allowed"
                  placeholder="Mumbai"
                />
              </div>

              {/* Address */}
              <div className="md:col-span-2">
                <label className="block text-gray-300 text-sm font-medium mb-2">
                  <MapPin className="w-4 h-4 inline mr-2" />
                  Full Address
                </label>
                <textarea
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  disabled={!editing}
                  rows={2}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-orange-500 disabled:opacity-60 disabled:cursor-not-allowed resize-none"
                  placeholder="Enter your complete address"
                />
              </div>

              {/* GST Number */}
              <div className="md:col-span-2">
                <label className="block text-gray-300 text-sm font-medium mb-2">
                  <CreditCard className="w-4 h-4 inline mr-2" />
                  GST Number (Optional)
                </label>
                <input
                  type="text"
                  value={formData.gstNumber}
                  onChange={(e) => setFormData({ ...formData, gstNumber: e.target.value })}
                  disabled={!editing}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-orange-500 disabled:opacity-60 disabled:cursor-not-allowed"
                  placeholder="27XXXXX1234X1ZX"
                />
              </div>
            </div>

            {/* Save Button */}
            {editing && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-6 flex justify-end"
              >
                <Button onClick={handleSave} loading={saving} icon={Save}>
                  Save Changes
                </Button>
              </motion.div>
            )}
          </div>
        </Card>
      </motion.div>

      {/* Settings Cards */}
      <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Security */}
        <Card>
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-12 rounded-xl bg-blue-500/20 flex items-center justify-center">
              <Shield className="w-6 h-6 text-blue-400" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white">Security</h3>
              <p className="text-gray-400 text-sm">Manage your account security</p>
            </div>
          </div>
          <div className="space-y-3">
            <button className="w-full flex items-center justify-between p-3 bg-white/5 hover:bg-white/10 rounded-xl text-left transition-colors">
              <div className="flex items-center gap-3">
                <Key className="w-5 h-5 text-gray-400" />
                <span className="text-white">Change Password</span>
              </div>
              <span className="text-gray-500">→</span>
            </button>
            <button className="w-full flex items-center justify-between p-3 bg-white/5 hover:bg-white/10 rounded-xl text-left transition-colors">
              <div className="flex items-center gap-3">
                <Shield className="w-5 h-5 text-gray-400" />
                <span className="text-white">Two-Factor Auth</span>
              </div>
              <span className="text-green-400 text-sm">Enabled</span>
            </button>
          </div>
        </Card>

        {/* Notifications */}
        <Card>
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-12 rounded-xl bg-orange-500/20 flex items-center justify-center">
              <Bell className="w-6 h-6 text-orange-400" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white">Notifications</h3>
              <p className="text-gray-400 text-sm">Manage your preferences</p>
            </div>
          </div>
          <div className="space-y-3">
            {[
              { label: 'Order Updates', enabled: true },
              { label: 'Low Stock Alerts', enabled: true },
              { label: 'Marketing Emails', enabled: false },
            ].map((item) => (
              <div key={item.label} className="flex items-center justify-between p-3 bg-white/5 rounded-xl">
                <span className="text-white">{item.label}</span>
                <div className={[
                  'w-12 h-6 rounded-full p-1 transition-colors cursor-pointer',
                  item.enabled ? 'bg-orange-500' : 'bg-gray-600',
                ].join(' ')}>
                  <div className={[
                    'w-4 h-4 rounded-full bg-white transition-transform',
                    item.enabled ? 'translate-x-6' : 'translate-x-0',
                  ].join(' ')} />
                </div>
              </div>
            ))}
          </div>
        </Card>
      </motion.div>

      {/* Danger Zone */}
      <motion.div variants={itemVariants}>
        <Card className="border-red-500/20">
          <h3 className="text-lg font-bold text-red-400 mb-4">Danger Zone</h3>
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <p className="text-white font-medium">Delete Account</p>
              <p className="text-gray-400 text-sm">Once deleted, your data cannot be recovered</p>
            </div>
            <Button variant="danger" size="sm">
              Delete Account
            </Button>
          </div>
        </Card>
      </motion.div>
    </motion.div>
  );
}
