import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CreditCard, MapPin, Phone, User, CheckCircle } from 'lucide-react';
import { useCartStore, useAuthStore } from '../../store/store';
import toast from 'react-hot-toast';
import Card from '../../components/UI/Card';
import Button from '../../components/UI/Button';
import Input from '../../components/UI/Input';

const Checkout = () => {
  const navigate = useNavigate();
  const { items, getTotal, clearCart } = useCartStore();
  const { user, userProfile } = useAuthStore();
  
  const [loading, setLoading] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [formData, setFormData] = useState({
    fullName: userProfile?.name || '',
    phone: userProfile?.phone || '',
    address: '',
    city: userProfile?.location?.split(',')[0] || '',
    state: userProfile?.location?.split(',')[1]?.trim() || '',
    pincode: '',
    paymentMethod: 'cod',
  });

  const subtotal = getTotal();
  const deliveryCharges = subtotal > 10000 ? 0 : 500;
  const total = subtotal + deliveryCharges;

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    setLoading(true);

    // Demo mode - simulate order placement
    setTimeout(() => {
      clearCart();
      setOrderPlaced(true);
      setLoading(false);
      toast.success('Order placed successfully! 🎉');
    }, 1500);
  };

  // Order success screen
  if (orderPlaced) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center fade-in">
        <Card className="text-center max-w-md mx-auto p-8">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle size={48} className="text-green-600" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Order Placed Successfully!</h2>
          <p className="text-gray-600 mb-2">Order #ORD{Date.now().toString().slice(-8)}</p>
          <p className="text-gray-600 mb-6">Thank you for your order. You will receive a confirmation shortly.</p>
          <div className="bg-gray-50 rounded-lg p-4 mb-6">
            <p className="text-sm text-gray-600">Total Amount</p>
            <p className="text-2xl font-bold text-primary-600">₹{total.toLocaleString()}</p>
            <p className="text-xs text-gray-500 mt-1">{formData.paymentMethod === 'cod' ? 'Cash on Delivery' : 'Paid Online'}</p>
          </div>
          <Button onClick={() => navigate('/')} fullWidth size="lg">
            Continue Shopping
          </Button>
        </Card>
      </div>
    );
  }

  if (items.length === 0) {
    navigate('/cart');
    return null;
  }

  return (
    <div className="space-y-6 fade-in">
      <h1 className="text-3xl font-bold text-gray-900">Checkout</h1>

      <form onSubmit={handlePlaceOrder}>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Shipping & Payment Info */}
          <div className="lg:col-span-2 space-y-6">
            {/* Shipping Address */}
            <Card title="Shipping Address">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input
                  label="Full Name"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  icon={User}
                  required
                />
                <Input
                  label="Phone Number"
                  name="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={handleChange}
                  icon={Phone}
                  required
                />
                <div className="md:col-span-2">
                  <Input
                    label="Address"
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    icon={MapPin}
                    required
                  />
                </div>
                <Input
                  label="City"
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                  required
                />
                <Input
                  label="State"
                  name="state"
                  value={formData.state}
                  onChange={handleChange}
                  required
                />
                <Input
                  label="Pincode"
                  name="pincode"
                  value={formData.pincode}
                  onChange={handleChange}
                  required
                />
              </div>
            </Card>

            {/* Payment Method */}
            <Card title="Payment Method" icon={CreditCard}>
              <div className="space-y-3">
                <label className="flex items-center gap-3 p-4 border-2 border-gray-200 rounded-lg cursor-pointer hover:border-primary-500 transition-colors">
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="cod"
                    checked={formData.paymentMethod === 'cod'}
                    onChange={handleChange}
                    className="w-5 h-5 text-primary-600"
                  />
                  <div>
                    <p className="font-semibold">Cash on Delivery</p>
                    <p className="text-sm text-gray-600">Pay when you receive your order</p>
                  </div>
                </label>

                <label className="flex items-center gap-3 p-4 border-2 border-gray-200 rounded-lg cursor-pointer hover:border-primary-500 transition-colors">
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="online"
                    checked={formData.paymentMethod === 'online'}
                    onChange={handleChange}
                    className="w-5 h-5 text-primary-600"
                  />
                  <div>
                    <p className="font-semibold">Online Payment</p>
                    <p className="text-sm text-gray-600">Pay securely using UPI, Cards, or Net Banking</p>
                  </div>
                </label>
              </div>
            </Card>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <Card title="Order Summary" className="sticky top-24">
              <div className="space-y-4">
                {/* Items */}
                <div className="max-h-60 overflow-y-auto space-y-3">
                  {items.map((item) => (
                    <div key={item.id} className="flex gap-3 pb-3 border-b border-gray-200 last:border-0">
                      <img src={item.image} alt={item.name} className="w-16 h-16 object-cover rounded-lg" />
                      <div className="flex-1">
                        <p className="font-medium text-sm text-gray-900 line-clamp-2">{item.name}</p>
                        <p className="text-sm text-gray-600">Qty: {item.quantity}</p>
                        <p className="text-sm font-semibold text-gray-900">
                          ₹{(item.price * item.quantity).toLocaleString()}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="space-y-2 pt-4 border-t">
                  <div className="flex justify-between text-gray-700">
                    <span>Subtotal</span>
                    <span className="font-semibold">₹{subtotal.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-gray-700">
                    <span>Delivery</span>
                    <span className={`font-semibold ${deliveryCharges === 0 ? 'text-green-600' : ''}`}>
                      {deliveryCharges === 0 ? 'FREE' : `₹${deliveryCharges}`}
                    </span>
                  </div>
                </div>

                <div className="flex justify-between items-center pt-4 border-t">
                  <span className="text-lg font-bold text-gray-900">Total</span>
                  <span className="text-2xl font-bold text-primary-600">
                    ₹{total.toLocaleString()}
                  </span>
                </div>

                <Button type="submit" fullWidth size="lg" loading={loading}>
                  Place Order
                </Button>

                <p className="text-xs text-center text-gray-500">
                  By placing order, you agree to our terms & conditions
                </p>
              </div>
            </Card>
          </div>
        </div>
      </form>
    </div>
  );
};

export default Checkout;
