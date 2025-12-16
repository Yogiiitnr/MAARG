import { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Download, Share2, Sparkles } from 'lucide-react';
import { useAuthStore } from '../../store/store';
import html2canvas from 'html2canvas';
import toast from 'react-hot-toast';
import Card from '../../components/UI/Card';
import Button from '../../components/UI/Button';
import Input from '../../components/UI/Input';

const PosterGenerator = () => {
  const { userProfile } = useAuthStore();
  const posterRef = useRef(null);
  
  const [posterData, setPosterData] = useState({
    type: 'festival',
    title: 'Happy Diwali!',
    subtitle: 'Wishing you prosperity and happiness',
    businessName: userProfile?.businessName || 'My Business',
    offer: '',
    contact: '',
    theme: 'gradient-orange',
  });

  const posterTypes = [
    { value: 'festival', label: '🪔 Festival Greeting', defaultTitle: 'Happy Diwali!', defaultSubtitle: 'Wishing you prosperity and happiness' },
    { value: 'sale', label: '💰 Sale Announcement', defaultTitle: 'MEGA SALE!', defaultSubtitle: 'Up to 50% OFF on all items' },
    { value: 'newstock', label: '📦 New Stock Arrival', defaultTitle: 'Fresh Stock Arrived!', defaultSubtitle: 'Check out our latest products' },
    { value: 'offer', label: '🎁 Special Offer', defaultTitle: 'Limited Time Offer!', defaultSubtitle: 'Grab the best deals today' },
  ];

  const themes = [
    { value: 'gradient-orange', label: 'Orange Glow', colors: 'from-orange-500 to-pink-600' },
    { value: 'gradient-blue', label: 'Ocean Blue', colors: 'from-blue-500 to-cyan-600' },
    { value: 'gradient-green', label: 'Fresh Green', colors: 'from-green-500 to-emerald-600' },
    { value: 'gradient-purple', label: 'Royal Purple', colors: 'from-purple-500 to-pink-600' },
    { value: 'gradient-red', label: 'Vibrant Red', colors: 'from-red-500 to-orange-600' },
  ];

  const handleTypeChange = (type) => {
    const selectedType = posterTypes.find(t => t.value === type);
    setPosterData({
      ...posterData,
      type: type,
      title: selectedType.defaultTitle,
      subtitle: selectedType.defaultSubtitle,
    });
  };

  const handleDownload = async () => {
    try {
      const element = posterRef.current;
      const canvas = await html2canvas(element, {
        scale: 2,
        backgroundColor: null,
      });
      
      const link = document.createElement('a');
      link.download = `${posterData.type}-poster-${Date.now()}.png`;
      link.href = canvas.toDataURL();
      link.click();
      
      toast.success('Poster downloaded successfully!');
    } catch (error) {
      console.error('Download error:', error);
      toast.error('Failed to download poster');
    }
  };

  const handleShare = async () => {
    try {
      const element = posterRef.current;
      const canvas = await html2canvas(element, {
        scale: 2,
        backgroundColor: null,
      });
      
      canvas.toBlob(async (blob) => {
        const file = new File([blob], 'poster.png', { type: 'image/png' });
        
        if (navigator.share && navigator.canShare({ files: [file] })) {
          await navigator.share({
            files: [file],
            title: 'My Business Poster',
            text: `Check out this poster from ${posterData.businessName}!`,
          });
          toast.success('Shared successfully!');
        } else {
          // Fallback to WhatsApp Web
          const whatsappUrl = `https://api.whatsapp.com/send?text=Check%20out%20my%20new%20poster!`;
          window.open(whatsappUrl, '_blank');
        }
      });
    } catch (error) {
      console.error('Share error:', error);
      toast.error('Could not share poster');
    }
  };

  const currentTheme = themes.find(t => t.value === posterData.theme);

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
          <h1 className="text-3xl font-bold text-gray-900">Poster Generator</h1>
          <p className="text-gray-600 mt-1">Create stunning posters in seconds</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Editor */}
        <div className="space-y-6">
          <Card title="Design Your Poster" icon={Sparkles}>
            <div className="space-y-4">
              {/* Poster Type */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Poster Type <span className="text-red-500">*</span>
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {posterTypes.map((type) => (
                    <button
                      key={type.value}
                      onClick={() => handleTypeChange(type.value)}
                      className={`p-3 rounded-lg border-2 text-left transition-all ${
                        posterData.type === type.value
                          ? 'border-primary-500 bg-primary-50'
                          : 'border-gray-200 hover:border-primary-300'
                      }`}
                    >
                      <span className="font-medium text-sm">{type.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Theme */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Color Theme <span className="text-red-500">*</span>
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {themes.map((theme) => (
                    <button
                      key={theme.value}
                      onClick={() => setPosterData({ ...posterData, theme: theme.value })}
                      className={`p-3 rounded-lg border-2 ${
                        posterData.theme === theme.value
                          ? 'border-primary-500'
                          : 'border-gray-200'
                      }`}
                    >
                      <div className={`h-8 rounded bg-gradient-to-r ${theme.colors} mb-1`}></div>
                      <span className="text-xs font-medium">{theme.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Content */}
              <Input
                label="Main Title"
                value={posterData.title}
                onChange={(e) => setPosterData({ ...posterData, title: e.target.value })}
                required
              />

              <Input
                label="Subtitle"
                value={posterData.subtitle}
                onChange={(e) => setPosterData({ ...posterData, subtitle: e.target.value })}
              />

              <Input
                label="Business Name"
                value={posterData.businessName}
                onChange={(e) => setPosterData({ ...posterData, businessName: e.target.value })}
                required
              />

              {posterData.type === 'sale' || posterData.type === 'offer' ? (
                <Input
                  label="Offer Details (Optional)"
                  value={posterData.offer}
                  onChange={(e) => setPosterData({ ...posterData, offer: e.target.value })}
                  placeholder="e.g., Up to 50% OFF"
                />
              ) : null}

              <Input
                label="Contact Info (Optional)"
                value={posterData.contact}
                onChange={(e) => setPosterData({ ...posterData, contact: e.target.value })}
                placeholder="Phone number or address"
              />
            </div>
          </Card>

          {/* Action Buttons */}
          <div className="flex gap-3">
            <Button fullWidth icon={Download} onClick={handleDownload}>
              Download Poster
            </Button>
            <Button variant="outline" fullWidth icon={Share2} onClick={handleShare}>
              Share
            </Button>
          </div>
        </div>

        {/* Preview */}
        <div className="space-y-4">
          <Card title="Preview">
            <div className="bg-gray-100 p-6 rounded-lg">
              <div
                ref={posterRef}
                className={`w-full aspect-square bg-gradient-to-br ${currentTheme.colors} rounded-2xl p-8 flex flex-col items-center justify-center text-white shadow-2xl relative overflow-hidden`}
              >
                {/* Decorative Elements */}
                <div className="absolute top-4 left-4 w-16 h-16 bg-white bg-opacity-20 rounded-full"></div>
                <div className="absolute bottom-4 right-4 w-24 h-24 bg-white bg-opacity-10 rounded-full"></div>
                <div className="absolute top-1/2 right-8 w-12 h-12 bg-white bg-opacity-15 rounded-full"></div>

                {/* Content */}
                <div className="relative z-10 text-center space-y-6">
                  {/* Icon */}
                  <div className="text-6xl mb-4">
                    {posterData.type === 'festival' && '🪔'}
                    {posterData.type === 'sale' && '💰'}
                    {posterData.type === 'newstock' && '📦'}
                    {posterData.type === 'offer' && '🎁'}
                  </div>

                  {/* Title */}
                  <h1 className="text-4xl md:text-5xl font-bold leading-tight drop-shadow-lg">
                    {posterData.title}
                  </h1>

                  {/* Subtitle */}
                  {posterData.subtitle && (
                    <p className="text-xl md:text-2xl font-medium opacity-90">
                      {posterData.subtitle}
                    </p>
                  )}

                  {/* Offer */}
                  {posterData.offer && (
                    <div className="bg-white bg-opacity-20 backdrop-blur-sm px-6 py-3 rounded-full inline-block">
                      <p className="text-lg font-bold">{posterData.offer}</p>
                    </div>
                  )}

                  {/* Business Name */}
                  <div className="pt-8 border-t-2 border-white border-opacity-30 mt-8">
                    <p className="text-2xl font-bold mb-2">{posterData.businessName}</p>
                    {posterData.contact && (
                      <p className="text-sm opacity-90">{posterData.contact}</p>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </Card>

          <div className="bg-accent-50 border border-accent-200 rounded-lg p-4">
            <p className="text-sm text-gray-700">
              <strong>💡 Quick Tip:</strong> Download your poster and share it on WhatsApp Status, Facebook, and Instagram to reach more customers!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PosterGenerator;
