import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Palette, Save, Type } from 'lucide-react';
import { useAuthStore } from '../../store/store';
import toast from 'react-hot-toast';
import Card from '../../components/UI/Card';
import Button from '../../components/UI/Button';
import Input from '../../components/UI/Input';

const BrandIdentity = () => {
  const { userProfile } = useAuthStore();
  
  const [brandData, setBrandData] = useState({
    businessName: userProfile?.businessName || 'My Business',
    tagline: '',
    primaryColor: '#0ea5e9',
    secondaryColor: '#f59e0b',
    fontStyle: 'modern',
  });

  const colorPalettes = [
    { name: 'Ocean Blue', primary: '#0ea5e9', secondary: '#0284c7' },
    { name: 'Sunset Orange', primary: '#f59e0b', secondary: '#d97706' },
    { name: 'Fresh Green', primary: '#10b981', secondary: '#059669' },
    { name: 'Royal Purple', primary: '#8b5cf6', secondary: '#7c3aed' },
    { name: 'Classic Red', primary: '#ef4444', secondary: '#dc2626' },
    { name: 'Pink Elegance', primary: '#ec4899', secondary: '#db2777' },
  ];

  const fontStyles = [
    { value: 'modern', label: 'Modern', font: 'font-sans', preview: 'Clean & Professional' },
    { value: 'classic', label: 'Classic', font: 'font-serif', preview: 'Traditional & Elegant' },
    { value: 'bold', label: 'Bold', font: 'font-black', preview: 'Strong & Impactful' },
    { value: 'friendly', label: 'Friendly', font: 'font-medium', preview: 'Warm & Approachable' },
  ];

  const saveBrand = () => {
    // In production, save to Firebase
    localStorage.setItem('maarg-brand-identity', JSON.stringify(brandData));
    toast.success('Brand identity saved!');
  };

  const currentFont = fontStyles.find(f => f.value === brandData.fontStyle);

  return (
    <div className="space-y-6 fade-in">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Link to="/marketing">
          <Button variant="outline" icon={ArrowLeft}>
            Back
          </Button>
        </Link>
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Brand Identity</h1>
          <p className="text-gray-600 mt-1">Create your unique business identity</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Editor */}
        <div className="space-y-6">
          {/* Basic Info */}
          <Card title="Business Information">
            <div className="space-y-4">
              <Input
                label="Business Name"
                value={brandData.businessName}
                onChange={(e) => setBrandData({ ...brandData, businessName: e.target.value })}
                required
              />
              <Input
                label="Tagline (Optional)"
                value={brandData.tagline}
                onChange={(e) => setBrandData({ ...brandData, tagline: e.target.value })}
                placeholder="e.g., Quality You Can Trust"
              />
            </div>
          </Card>

          {/* Color Palette */}
          <Card title="Color Palette" icon={Palette}>
            <div className="space-y-4">
              <p className="text-sm text-gray-600">Choose colors that represent your business</p>
              
              <div className="grid grid-cols-2 gap-3">
                {colorPalettes.map((palette, idx) => (
                  <button
                    key={idx}
                    onClick={() => setBrandData({
                      ...brandData,
                      primaryColor: palette.primary,
                      secondaryColor: palette.secondary,
                    })}
                    className={`p-4 rounded-lg border-2 transition-all ${
                      brandData.primaryColor === palette.primary
                        ? 'border-gray-900 shadow-md'
                        : 'border-gray-200 hover:border-gray-400'
                    }`}
                  >
                    <div className="flex gap-2 mb-2">
                      <div
                        className="w-full h-8 rounded"
                        style={{ backgroundColor: palette.primary }}
                      ></div>
                      <div
                        className="w-full h-8 rounded"
                        style={{ backgroundColor: palette.secondary }}
                      ></div>
                    </div>
                    <p className="text-xs font-medium text-gray-700">{palette.name}</p>
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-2 gap-4 pt-4 border-t">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Primary Color</label>
                  <input
                    type="color"
                    value={brandData.primaryColor}
                    onChange={(e) => setBrandData({ ...brandData, primaryColor: e.target.value })}
                    className="w-full h-12 rounded-lg border border-gray-300 cursor-pointer"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Secondary Color</label>
                  <input
                    type="color"
                    value={brandData.secondaryColor}
                    onChange={(e) => setBrandData({ ...brandData, secondaryColor: e.target.value })}
                    className="w-full h-12 rounded-lg border border-gray-300 cursor-pointer"
                  />
                </div>
              </div>
            </div>
          </Card>

          {/* Font Style */}
          <Card title="Font Style" icon={Type}>
            <div className="space-y-3">
              {fontStyles.map((style) => (
                <button
                  key={style.value}
                  onClick={() => setBrandData({ ...brandData, fontStyle: style.value })}
                  className={`w-full p-4 rounded-lg border-2 text-left transition-all ${
                    brandData.fontStyle === style.value
                      ? 'border-primary-500 bg-primary-50'
                      : 'border-gray-200 hover:border-primary-300'
                  }`}
                >
                  <p className="font-semibold text-gray-900 mb-1">{style.label}</p>
                  <p className={`text-sm text-gray-600 ${style.font}`}>{style.preview}</p>
                </button>
              ))}
            </div>
          </Card>

          <Button fullWidth size="lg" icon={Save} onClick={saveBrand}>
            Save Brand Identity
          </Button>
        </div>

        {/* Preview */}
        <div className="space-y-6">
          <Card title="Brand Preview">
            <div className="space-y-6">
              {/* Logo Preview */}
              <div>
                <p className="text-sm font-medium text-gray-700 mb-3">Logo Style Header</p>
                <div
                  className="rounded-2xl p-8 text-center"
                  style={{
                    background: `linear-gradient(135deg, ${brandData.primaryColor}, ${brandData.secondaryColor})`,
                  }}
                >
                  <h1
                    className={`text-4xl font-bold text-white mb-2 ${currentFont?.font}`}
                    style={{ textShadow: '2px 2px 4px rgba(0,0,0,0.2)' }}
                  >
                    {brandData.businessName}
                  </h1>
                  {brandData.tagline && (
                    <p className="text-white text-lg opacity-90">{brandData.tagline}</p>
                  )}
                </div>
              </div>

              {/* Business Card Preview */}
              <div>
                <p className="text-sm font-medium text-gray-700 mb-3">Business Card Style</p>
                <div className="bg-white border-2 border-gray-200 rounded-xl p-6 shadow-lg">
                  <div className="flex items-center gap-3 mb-4">
                    <div
                      className="w-12 h-12 rounded-lg"
                      style={{ backgroundColor: brandData.primaryColor }}
                    ></div>
                    <div>
                      <h3 className={`text-xl font-bold ${currentFont?.font}`}>
                        {brandData.businessName}
                      </h3>
                      {brandData.tagline && (
                        <p className="text-sm text-gray-600">{brandData.tagline}</p>
                      )}
                    </div>
                  </div>
                  <div className="space-y-1 text-sm text-gray-600">
                    <p>📍 {userProfile?.location || 'Your Location'}</p>
                    <p>📞 Your Phone Number</p>
                    <p>✉️ {userProfile?.email || 'your@email.com'}</p>
                  </div>
                </div>
              </div>

              {/* Color Palette Display */}
              <div>
                <p className="text-sm font-medium text-gray-700 mb-3">Your Color Palette</p>
                <div className="flex gap-2">
                  <div className="flex-1">
                    <div
                      className="h-16 rounded-lg mb-2"
                      style={{ backgroundColor: brandData.primaryColor }}
                    ></div>
                    <p className="text-xs text-center text-gray-600">Primary</p>
                    <p className="text-xs text-center font-mono text-gray-900">{brandData.primaryColor}</p>
                  </div>
                  <div className="flex-1">
                    <div
                      className="h-16 rounded-lg mb-2"
                      style={{ backgroundColor: brandData.secondaryColor }}
                    ></div>
                    <p className="text-xs text-center text-gray-600">Secondary</p>
                    <p className="text-xs text-center font-mono text-gray-900">{brandData.secondaryColor}</p>
                  </div>
                </div>
              </div>
            </div>
          </Card>

          <div className="bg-accent-50 border border-accent-200 rounded-lg p-4">
            <h4 className="font-semibold text-gray-900 mb-2">💡 Using Your Brand</h4>
            <p className="text-sm text-gray-700">
              Your brand colors and fonts will automatically be applied to all your posters and social media posts!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BrandIdentity;
