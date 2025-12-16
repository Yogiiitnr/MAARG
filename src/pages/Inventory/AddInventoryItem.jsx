import { useState, useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { ArrowLeft, Save, Package, DollarSign, Barcode } from 'lucide-react';
import { useInventoryStore } from '../../store/store';
import toast from 'react-hot-toast';
import Card from '../../components/UI/Card';
import Button from '../../components/UI/Button';
import Input from '../../components/UI/Input';

const AddInventoryItem = () => {
  const navigate = useNavigate();
  const { itemId } = useParams();
  const { items, addInventoryItem, updateInventoryItem } = useInventoryStore();
  
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    sku: '',
    category: '',
    quantity: '',
    cost: '',
    price: '',
    lowStockAlert: '',
    barcode: '',
    description: '',
  });

  const isEditMode = !!itemId;

  useEffect(() => {
    if (isEditMode) {
      const item = items.find((i) => i.id === itemId);
      if (item) {
        setFormData(item);
      } else {
        toast.error('Item not found');
        navigate('/inventory');
      }
    }
  }, [itemId, items, isEditMode, navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const itemData = {
        ...formData,
        quantity: parseInt(formData.quantity) || 0,
        cost: parseFloat(formData.cost) || 0,
        price: parseFloat(formData.price) || 0,
        lowStockAlert: parseInt(formData.lowStockAlert) || 10,
      };

      if (isEditMode) {
        updateInventoryItem(itemId, itemData);
        toast.success('Item updated successfully!');
      } else {
        addInventoryItem(itemData);
        toast.success('Item added to inventory!');
      }

      navigate('/inventory');
    } catch (error) {
      console.error('Error saving item:', error);
      toast.error('Failed to save item. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const profitMargin = formData.price && formData.cost
    ? ((parseFloat(formData.price) - parseFloat(formData.cost)) / parseFloat(formData.cost) * 100).toFixed(2)
    : 0;

  return (
    <div className="space-y-6 fade-in">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Link to="/inventory">
          <Button variant="outline" icon={ArrowLeft}>
            Back
          </Button>
        </Link>
        <div>
          <h1 className="text-3xl font-bold text-gray-900">
            {isEditMode ? 'Edit Inventory Item' : 'Add New Item'}
          </h1>
          <p className="text-gray-600 mt-1">
            {isEditMode ? 'Update item details' : 'Add a new product to your inventory'}
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Form */}
          <div className="lg:col-span-2 space-y-6">
            {/* Basic Information */}
            <Card title="Basic Information" icon={Package}>
              <div className="space-y-4">
                <Input
                  label="Product Name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="e.g., Coca-Cola 500ml"
                  required
                />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Input
                    label="SKU / Product Code"
                    name="sku"
                    value={formData.sku}
                    onChange={handleChange}
                    placeholder="e.g., COKE-500"
                  />

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Category
                    </label>
                    <select
                      name="category"
                      value={formData.category}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                    >
                      <option value="">Select category</option>
                      <option value="beverages">Beverages</option>
                      <option value="snacks">Snacks</option>
                      <option value="groceries">Groceries</option>
                      <option value="personal-care">Personal Care</option>
                      <option value="household">Household</option>
                      <option value="electronics">Electronics</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                </div>

                <Input
                  label="Barcode (Optional)"
                  name="barcode"
                  value={formData.barcode}
                  onChange={handleChange}
                  icon={Barcode}
                  placeholder="Scan or enter barcode"
                />

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Description (Optional)
                  </label>
                  <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    rows="3"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                    placeholder="Add product description..."
                  />
                </div>
              </div>
            </Card>

            {/* Pricing & Stock */}
            <Card title="Pricing & Stock" icon={DollarSign}>
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <Input
                    label="Quantity in Stock"
                    name="quantity"
                    type="number"
                    value={formData.quantity}
                    onChange={handleChange}
                    min="0"
                    required
                  />

                  <Input
                    label="Cost (₹)"
                    name="costPrice"
                    type="number"
                    step="0.01"
                    value={formData.cost}
                    onChange={handleChange}
                    min="0"
                    required
                  />

                  <Input
                    label="Selling Price (₹)"
                    name="salePrice"
                    type="number"
                    step="0.01"
                    value={formData.price}
                    onChange={handleChange}
                    min="0"
                    required
                  />
                </div>

                <Input
                  label="Low Stock Alert"
                  name="reorderLevel"
                  type="number"
                  value={formData.lowStockAlert}
                  onChange={handleChange}
                  min="0"
                  placeholder="10"
                />
                <p className="text-sm text-gray-600">
                  You'll get an alert when stock falls below this level
                </p>
              </div>
            </Card>
          </div>

          {/* Summary Sidebar */}
          <div className="lg:col-span-1">
            <Card title="Summary" className="sticky top-24">
              <div className="space-y-4">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Total Value (Cost)</p>
                  <p className="text-2xl font-bold text-gray-900">
                    ₹{(parseFloat(formData.quantity || 0) * parseFloat(formData.cost || 0)).toLocaleString()}
                  </p>
                </div>

                <div>
                  <p className="text-sm text-gray-600 mb-1">Total Value (Sale)</p>
                  <p className="text-2xl font-bold text-primary-600">
                    ₹{(parseFloat(formData.quantity || 0) * parseFloat(formData.price || 0)).toLocaleString()}
                  </p>
                </div>

                <div className="pt-4 border-t">
                  <p className="text-sm text-gray-600 mb-1">Profit Margin</p>
                  <p className={`text-3xl font-bold ${profitMargin >= 20 ? 'text-green-600' : 'text-orange-600'}`}>
                    {profitMargin}%
                  </p>
                </div>

                <div className="pt-4 border-t space-y-3">
                  <Button type="submit" fullWidth size="lg" icon={Save} loading={loading}>
                    {isEditMode ? 'Update Item' : 'Add to Inventory'}
                  </Button>
                  <Link to="/inventory">
                    <Button variant="outline" fullWidth>
                      Cancel
                    </Button>
                  </Link>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </form>
    </div>
  );
};

export default AddInventoryItem;

