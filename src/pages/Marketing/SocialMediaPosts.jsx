import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Copy, Share2, Sparkles } from 'lucide-react';
import { useAuthStore } from '../../store/store';
import toast from 'react-hot-toast';
import Card from '../../components/UI/Card';
import Button from '../../components/UI/Button';
import Input from '../../components/UI/Input';

const SocialMediaPosts = () => {
  const { userProfile } = useAuthStore();
  
  const [postData, setPostData] = useState({
    type: 'newproduct',
    productName: '',
    productPrice: '',
    businessName: userProfile?.businessName || 'My Business',
    occasion: '',
  });
  
  const [generatedCaption, setGeneratedCaption] = useState('');

  const postTypes = [
    { value: 'newproduct', label: '🆕 New Product', emoji: '✨' },
    { value: 'sale', label: '💰 Sale Announcement', emoji: '🔥' },
    { value: 'festival', label: '🎉 Festival Wishes', emoji: '🪔' },
    { value: 'customer', label: '❤️ Customer Appreciation', emoji: '🙏' },
    { value: 'tips', label: '💡 Business Tips', emoji: '📝' },
  ];

  const templates = {
    newproduct: [
      `${postData.productName ? `🌟 Exciting news! We just got ${postData.productName} in stock! ${postData.productPrice ? `Only ₹${postData.productPrice}` : ''}\n\n` : ''}Visit ${postData.businessName} today and check out our latest arrivals! ✨\n\n#NewArrival #Shopping #${postData.businessName.replace(/\s+/g, '')}`,
      
      `${postData.productName ? `✨ Fresh stock alert! ${postData.productName} now available! ${postData.productPrice ? `Special price: ₹${postData.productPrice}` : ''}\n\n` : ''}Don't miss out - limited quantities available at ${postData.businessName}! 🛍️\n\n#NewStock #BestDeals #ShopLocal`,
    ],
    
    sale: [
      `🔥 MEGA SALE ALERT! 🔥\n\nHuge discounts on all items at ${postData.businessName}!\n${postData.productName ? `Special: ${postData.productName} at amazing prices!\n` : ''}\nVisit us today! Limited time only! ⏰\n\n#Sale #Discount #BestPrices`,
      
      `💰 It's sale time at ${postData.businessName}! 💰\n\nGet the best deals on ${postData.productName || 'all your favorite items'}!\n\nHurry! Offer ends soon! 🏃‍♂️\n\n#MegaSale #Shopping #SaveMore`,
    ],
    
    festival: [
      `${postData.occasion ? `🪔 Happy ${postData.occasion}! 🪔` : '🎉 Festival Greetings! 🎉'}\n\nWishing you and your family joy, prosperity, and happiness!\n\nFrom all of us at ${postData.businessName} ❤️\n\n#${postData.occasion?.replace(/\s+/g, '') || 'Festival'} #Celebration #Wishes`,
      
      `${postData.occasion ? `✨ ${postData.occasion} Special! ✨` : '🎊 Festival Special! 🎊'}\n\nCelebrate with ${postData.businessName}! Special offers and fresh stock available!\n\nVisit us today! 🛍️\n\n#${postData.occasion?.replace(/\s+/g, '') || 'Festival'}Offers #Shopping`,
    ],
    
    customer: [
      `🙏 Thank You! 🙏\n\nWe're grateful for your continued support and trust in ${postData.businessName}!\n\nYour satisfaction is our success! ❤️\n\n#CustomerLove #ThankYou #ShopLocal`,
      
      `❤️ To all our wonderful customers,\n\nThank you for making ${postData.businessName} a part of your life! We promise to serve you better every day! 🌟\n\n#CustomerAppreciation #Grateful #Community`,
    ],
    
    tips: [
      `💡 Business Tip:\n\n"Success is the sum of small efforts repeated day in and day out."\n\nKeep going! Every small step counts! 💪\n\n- ${postData.businessName}\n\n#BusinessTips #Motivation #Success`,
      
      `📝 Pro Tip for Business Owners:\n\nAlways keep your customers happy - they are your best marketing!\n\nWhat's your favorite business tip? Share below! 👇\n\n#BusinessAdvice #Entrepreneurship`,
    ],
  };

  const generateCaption = () => {
    const typeTemplates = templates[postData.type] || templates.newproduct;
    const randomTemplate = typeTemplates[Math.floor(Math.random() * typeTemplates.length)];
    setGeneratedCaption(randomTemplate);
    toast.success('Caption generated!');
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(generatedCaption);
    toast.success('Caption copied to clipboard!');
  };

  const shareToWhatsApp = () => {
    const text = encodeURIComponent(generatedCaption);
    window.open(`https://api.whatsapp.com/send?text=${text}`, '_blank');
  };

  const shareToFacebook = () => {
    const text = encodeURIComponent(generatedCaption);
    window.open(`https://www.facebook.com/sharer/sharer.php?quote=${text}`, '_blank');
  };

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
          <h1 className="text-3xl font-bold text-gray-900">Social Media Posts</h1>
          <p className="text-gray-600 mt-1">Auto-generate engaging posts with AI captions</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Input Form */}
        <div className="space-y-6">
          <Card title="Create Your Post" icon={Sparkles}>
            <div className="space-y-4">
              {/* Post Type */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Post Type <span className="text-red-500">*</span>
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {postTypes.map((type) => (
                    <button
                      key={type.value}
                      onClick={() => setPostData({ ...postData, type: type.value })}
                      className={`p-3 rounded-lg border-2 text-left transition-all ${
                        postData.type === type.value
                          ? 'border-primary-500 bg-primary-50'
                          : 'border-gray-200 hover:border-primary-300'
                      }`}
                    >
                      <span className="font-medium text-sm">{type.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Conditional Fields */}
              {(postData.type === 'newproduct' || postData.type === 'sale') && (
                <>
                  <Input
                    label="Product Name"
                    value={postData.productName}
                    onChange={(e) => setPostData({ ...postData, productName: e.target.value })}
                    placeholder="e.g., Wireless Headphones"
                  />
                  <Input
                    label="Price (Optional)"
                    value={postData.productPrice}
                    onChange={(e) => setPostData({ ...postData, productPrice: e.target.value })}
                    placeholder="e.g., 1299"
                  />
                </>
              )}

              {postData.type === 'festival' && (
                <Input
                  label="Occasion"
                  value={postData.occasion}
                  onChange={(e) => setPostData({ ...postData, occasion: e.target.value })}
                  placeholder="e.g., Diwali, Holi, Christmas"
                />
              )}

              <Input
                label="Business Name"
                value={postData.businessName}
                onChange={(e) => setPostData({ ...postData, businessName: e.target.value })}
              />

              <Button fullWidth icon={Sparkles} onClick={generateCaption}>
                Generate Caption
              </Button>
            </div>
          </Card>
        </div>

        {/* Generated Caption */}
        <div className="space-y-6">
          <Card title="Generated Caption">
            {generatedCaption ? (
              <div className="space-y-4">
                <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 min-h-[200px]">
                  <p className="text-gray-800 whitespace-pre-line">{generatedCaption}</p>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <Button variant="outline" fullWidth icon={Copy} onClick={copyToClipboard}>
                    Copy Caption
                  </Button>
                  <Button fullWidth icon={Sparkles} onClick={generateCaption}>
                    Regenerate
                  </Button>
                </div>

                <div className="border-t pt-4">
                  <p className="text-sm font-medium text-gray-700 mb-3">Share Directly:</p>
                  <div className="grid grid-cols-2 gap-3">
                    <Button
                      variant="success"
                      fullWidth
                      icon={Share2}
                      onClick={shareToWhatsApp}
                    >
                      WhatsApp
                    </Button>
                    <Button
                      variant="primary"
                      fullWidth
                      icon={Share2}
                      onClick={shareToFacebook}
                    >
                      Facebook
                    </Button>
                  </div>
                </div>
              </div>
            ) : (
              <div className="text-center py-12">
                <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Sparkles size={32} className="text-gray-400" />
                </div>
                <p className="text-gray-600">Fill the form and click "Generate Caption" to create your post</p>
              </div>
            )}
          </Card>

          <div className="bg-gradient-to-r from-accent-50 to-primary-50 border border-accent-200 rounded-lg p-4">
            <h4 className="font-semibold text-gray-900 mb-2">💡 Pro Tips:</h4>
            <ul className="space-y-1 text-sm text-gray-700">
              <li>• Post regularly (2-3 times a week)</li>
              <li>• Use relevant emojis to attract attention</li>
              <li>• Add product photos for better engagement</li>
              <li>• Post during evening hours (6-9 PM) for maximum reach</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SocialMediaPosts;
