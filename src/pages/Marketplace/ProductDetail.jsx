import { useParams, Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, ShoppingCart, Star, Shield, Truck, RefreshCw } from 'lucide-react';
import { useCartStore } from '../../store/store';
import toast from 'react-hot-toast';
import Button from '../../components/UI/Button';
import Card from '../../components/UI/Card';

const ProductDetail = () => {
  const { productId } = useParams();
  const navigate = useNavigate();
  const { addItem } = useCartStore();

  // Mock product data (would fetch from Firebase in production)
  const product = {
    id: productId,
    name: 'Display Rack - 5 Tier',
    category: 'racks',
    condition: 'excellent',
    price: 3500,
    originalPrice: 5000,
    description: 'Sturdy metal display rack with 5 adjustable tiers. Perfect for retail shops. Each tier can hold up to 50kg. Made from high-quality powder-coated steel that resists rust and wear.',
    longDescription: 'This professional-grade display rack is ideal for retail stores, warehouses, or home businesses. The five-tier design maximizes vertical space while the adjustable shelves allow you to customize the spacing based on your products. Easy to assemble with included hardware and instructions.',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800',
    images: [
      'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800',
      'https://images.unsplash.com/photo-1595515106969-1ce29566ff1c?w=800',
    ],
    seller: 'Premium Equipment Co.',
    rating: 4.5,
    reviews: 23,
    inStock: true,
    specifications: {
      dimensions: '180cm H x 90cm W x 45cm D',
      material: 'Powder-coated steel',
      weight: '35 kg',
      loadCapacity: '50 kg per shelf',
    },
  };

  const handleAddToCart = () => {
    addItem(product);
    toast.success(`${product.name} added to cart!`);
  };

  const handleBuyNow = () => {
    addItem(product);
    navigate('/checkout');
  };

  return (
    <div className="space-y-6 fade-in">
      {/* Back Button */}
      <Link to="/marketplace">
        <Button variant="outline" icon={ArrowLeft}>
          Back to Marketplace
        </Button>
      </Link>

      {/* Product Details */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Images */}
        <div className="space-y-4">
          <Card className="p-4">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-96 object-cover rounded-lg"
            />
          </Card>
          <div className="grid grid-cols-4 gap-2">
            {product.images.map((img, idx) => (
              <img
                key={idx}
                src={img}
                alt={`Product ${idx + 1}`}
                className="w-full h-20 object-cover rounded-lg border-2 border-gray-200 hover:border-primary-500 cursor-pointer"
              />
            ))}
          </div>
        </div>

        {/* Product Info */}
        <div className="space-y-6">
          <div>
            <span className={`px-3 py-1 rounded-full text-xs font-semibold bg-green-100 text-green-800`}>
              {product.condition.charAt(0).toUpperCase() + product.condition.slice(1)}
            </span>
            <h1 className="text-3xl font-bold text-gray-900 mt-3">{product.name}</h1>
            
            <div className="flex items-center gap-4 mt-3">
              <div className="flex items-center gap-1">
                <Star size={20} className="fill-yellow-400 text-yellow-400" />
                <span className="font-semibold">{product.rating}</span>
                <span className="text-gray-600">({product.reviews} reviews)</span>
              </div>
              <span className="text-gray-600">• Sold by {product.seller}</span>
            </div>
          </div>

          <div>
            <div className="flex items-baseline gap-3">
              <span className="text-4xl font-bold text-gray-900">₹{product.price.toLocaleString()}</span>
              <span className="text-xl text-gray-500 line-through">₹{product.originalPrice.toLocaleString()}</span>
            </div>
            <span className="inline-block mt-2 text-lg font-semibold text-green-600">
              Save ₹{(product.originalPrice - product.price).toLocaleString()} ({Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}% OFF)
            </span>
          </div>

          <div className="space-y-3 pt-4 border-t">
            <Button fullWidth size="lg" onClick={handleBuyNow}>
              Buy Now
            </Button>
            <Button variant="outline" fullWidth size="lg" icon={ShoppingCart} onClick={handleAddToCart}>
              Add to Cart
            </Button>
          </div>

          {/* Trust Badges */}
          <div className="grid grid-cols-3 gap-4 pt-6 border-t">
            <div className="text-center">
              <Shield className="w-8 h-8 text-primary-600 mx-auto mb-2" />
              <p className="text-xs font-medium text-gray-700">Quality Assured</p>
            </div>
            <div className="text-center">
              <Truck className="w-8 h-8 text-primary-600 mx-auto mb-2" />
              <p className="text-xs font-medium text-gray-700">Free Delivery</p>
            </div>
            <div className="text-center">
              <RefreshCw className="w-8 h-8 text-primary-600 mx-auto mb-2" />
              <p className="text-xs font-medium text-gray-700">7-Day Return</p>
            </div>
          </div>
        </div>
      </div>

      {/* Description & Specifications */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <Card title="Description">
            <div className="space-y-4 text-gray-700">
              <p>{product.description}</p>
              <p>{product.longDescription}</p>
            </div>
          </Card>
        </div>

        <div>
          <Card title="Specifications">
            <dl className="space-y-3">
              {Object.entries(product.specifications).map(([key, value]) => (
                <div key={key} className="flex justify-between py-2 border-b border-gray-200 last:border-0">
                  <dt className="text-sm font-medium text-gray-600">
                    {key.charAt(0).toUpperCase() + key.slice(1).replace(/([A-Z])/g, ' $1')}
                  </dt>
                  <dd className="text-sm font-semibold text-gray-900">{value}</dd>
                </div>
              ))}
            </dl>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
