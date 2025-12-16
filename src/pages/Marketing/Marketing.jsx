import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Megaphone,
  Sparkles,
  Download,
  Share2,
  Palette,
  Type,
  Image,
  Wand2,
  RefreshCw,
  Check,
  Copy,
  Send,
  MessageSquare,
  Lightbulb,
  TrendingUp,
  Users,
  Target,
} from 'lucide-react';
import useStore from '../../store/store';
import Card from '../../components/UI/Card';
import Button from '../../components/UI/Button';

const templates = [
  { id: 1, name: 'Diwali Sale', gradient: 'from-orange-500 via-red-500 to-yellow-500', emoji: '🪔', tag: 'Festival' },
  { id: 2, name: 'New Arrival', gradient: 'from-blue-500 via-purple-500 to-pink-500', emoji: '✨', tag: 'Product' },
  { id: 3, name: 'Weekend Offer', gradient: 'from-green-500 via-teal-500 to-cyan-500', emoji: '🎉', tag: 'Discount' },
  { id: 4, name: 'Flash Sale', gradient: 'from-red-500 via-pink-500 to-rose-500', emoji: '⚡', tag: 'Urgent' },
  { id: 5, name: 'Festive Special', gradient: 'from-yellow-500 via-orange-500 to-red-500', emoji: '🎊', tag: 'Festival' },
  { id: 6, name: 'Summer Sale', gradient: 'from-cyan-400 via-blue-500 to-indigo-500', emoji: '☀️', tag: 'Seasonal' },
];

const aiSuggestions = [
  "🎉 Grand Diwali Sale! Upto 50% OFF on all products. Limited time offer!",
  "✨ New arrivals just dropped! Be the first to grab them.",
  "🛒 Weekend special: Buy 2 Get 1 FREE on selected items!",
  "⚡ Flash Sale! Next 24 hours only. Don't miss out!",
  "🎁 Festival bonanza! Extra 10% cashback on every purchase.",
];

const marketingTips = [
  { icon: Target, title: 'Know Your Audience', desc: 'Target local customers with regional language content' },
  { icon: TrendingUp, title: 'Track Performance', desc: 'Monitor which posters get most engagement' },
  { icon: Users, title: 'Share on WhatsApp', desc: 'Most effective channel for small businesses in India' },
];

export default function Marketing() {
  const { profile, inventory } = useStore();
  const [selectedTemplate, setSelectedTemplate] = useState(templates[0]);
  const [posterText, setPosterText] = useState('Grand Sale!\nUpto 50% OFF');
  const [businessName, setBusinessName] = useState(profile?.businessName || 'My Store');
  const [discount, setDiscount] = useState('50%');
  const [generating, setGenerating] = useState(false);
  const [aiResponse, setAiResponse] = useState('');
  const [showAiChat, setShowAiChat] = useState(false);
  const [chatMessages, setChatMessages] = useState([
    { role: 'assistant', content: 'Namaste! I\'m your AI marketing assistant. How can I help you create amazing promotional content today?' }
  ]);
  const [userInput, setUserInput] = useState('');
  const canvasRef = useRef(null);

  const generateAIContent = async () => {
    setGenerating(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    const randomSuggestion = aiSuggestions[Math.floor(Math.random() * aiSuggestions.length)];
    setPosterText(randomSuggestion);
    setGenerating(false);
  };

  const handleAiChat = async () => {
    if (!userInput.trim()) return;
    
    const newMessages = [...chatMessages, { role: 'user', content: userInput }];
    setChatMessages(newMessages);
    setUserInput('');
    
    // Simulate AI response
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const responses = [
      `Great idea! For ${businessName}, I suggest highlighting your unique offerings. Try: "Shop at ${businessName} - Quality products at best prices! 🛒"`,
      `For maximum engagement, use local language phrases. How about: "${businessName} mein aaj hi shopping karein! Special discounts inside! 🎉"`,
      `Festival marketing works best! Consider: "This festive season, celebrate with ${businessName}! Upto ${discount} OFF on everything! 🪔"`,
      `WhatsApp marketing tip: Keep your message under 100 characters with a clear CTA. Example: "${businessName}: Flash Sale NOW! ${discount} OFF - Visit today! ⚡"`,
    ];
    
    setChatMessages([...newMessages, { 
      role: 'assistant', 
      content: responses[Math.floor(Math.random() * responses.length)]
    }]);
  };

  const downloadPoster = () => {
    // Simulate download
    const link = document.createElement('a');
    link.download = `${businessName}-poster.png`;
    alert('Poster downloaded! (Demo mode)');
  };

  const shareToWhatsApp = () => {
    const text = encodeURIComponent(`${posterText}\n\n- ${businessName}`);
    window.open(`https://wa.me/?text=${text}`, '_blank');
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
      className="space-y-8"
    >
      {/* Header */}
      <motion.div variants={itemVariants} className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">
            Marketing <span className="text-gradient">Studio</span>
          </h1>
          <p className="text-gray-400">Create stunning promotional content with AI assistance</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="secondary" onClick={() => setShowAiChat(!showAiChat)} icon={MessageSquare}>
            AI Chat
          </Button>
          <Button icon={Sparkles} onClick={generateAIContent} loading={generating}>
            Generate with AI
          </Button>
        </div>
      </motion.div>

      {/* Marketing Tips */}
      <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {marketingTips.map((tip, index) => (
          <motion.div
            key={tip.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="flex items-start gap-3 p-4 bg-white/5 border border-white/10 rounded-xl"
          >
            <div className="w-10 h-10 rounded-lg bg-orange-500/20 flex items-center justify-center flex-shrink-0">
              <tip.icon className="w-5 h-5 text-orange-400" />
            </div>
            <div>
              <p className="text-white font-medium">{tip.title}</p>
              <p className="text-gray-400 text-sm">{tip.desc}</p>
            </div>
          </motion.div>
        ))}
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Editor Panel */}
        <motion.div variants={itemVariants} className="space-y-6">
          {/* Template Selection */}
          <Card>
            <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
              <Palette className="w-5 h-5 text-orange-400" />
              Choose Template
            </h3>
            <div className="grid grid-cols-3 gap-3">
              {templates.map((template) => (
                <motion.button
                  key={template.id}
                  onClick={() => setSelectedTemplate(template)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={[
                    'relative p-4 rounded-xl text-center transition-all overflow-hidden',
                    selectedTemplate.id === template.id
                      ? 'ring-2 ring-orange-500 ring-offset-2 ring-offset-gray-900'
                      : 'hover:bg-white/5',
                  ].join(' ')}
                >
                  <div className={`absolute inset-0 bg-gradient-to-br ${template.gradient} opacity-20`} />
                  <span className="text-3xl relative z-10">{template.emoji}</span>
                  <p className="text-white text-sm mt-2 relative z-10">{template.name}</p>
                  <span className="text-xs text-gray-400 relative z-10">{template.tag}</span>
                </motion.button>
              ))}
            </div>
          </Card>

          {/* Text Editor */}
          <Card>
            <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
              <Type className="w-5 h-5 text-orange-400" />
              Poster Content
            </h3>
            <div className="space-y-4">
              <div>
                <label className="block text-gray-300 text-sm font-medium mb-2">Business Name</label>
                <input
                  type="text"
                  value={businessName}
                  onChange={(e) => setBusinessName(e.target.value)}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-orange-500"
                />
              </div>
              <div>
                <label className="block text-gray-300 text-sm font-medium mb-2">Main Text</label>
                <textarea
                  value={posterText}
                  onChange={(e) => setPosterText(e.target.value)}
                  rows={4}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-orange-500 resize-none"
                />
              </div>
              <div>
                <label className="block text-gray-300 text-sm font-medium mb-2">Discount</label>
                <input
                  type="text"
                  value={discount}
                  onChange={(e) => setDiscount(e.target.value)}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-orange-500"
                  placeholder="e.g., 50% OFF"
                />
              </div>
              <Button onClick={generateAIContent} loading={generating} icon={Wand2} variant="secondary" className="w-full">
                Generate AI Content
              </Button>
            </div>
          </Card>
        </motion.div>

        {/* Preview Panel */}
        <motion.div variants={itemVariants} className="space-y-6">
          <Card padding="p-0" className="overflow-hidden">
            <div className="p-4 border-b border-white/10 flex items-center justify-between">
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <Image className="w-5 h-5 text-orange-400" />
                Preview
              </h3>
              <div className="flex items-center gap-2">
                <motion.button
                  onClick={generateAIContent}
                  whileHover={{ scale: 1.1, rotate: 180 }}
                  className="p-2 hover:bg-white/10 rounded-lg text-gray-400 hover:text-white"
                >
                  <RefreshCw className="w-4 h-4" />
                </motion.button>
              </div>
            </div>
            
            {/* Poster Preview */}
            <div 
              ref={canvasRef}
              className={`aspect-square bg-gradient-to-br ${selectedTemplate.gradient} p-8 flex flex-col items-center justify-center text-center relative overflow-hidden`}
            >
              {/* Decorative elements */}
              <div className="absolute inset-0 overflow-hidden">
                <div className="absolute -top-20 -right-20 w-60 h-60 bg-white/10 rounded-full blur-3xl" />
                <div className="absolute -bottom-20 -left-20 w-60 h-60 bg-black/20 rounded-full blur-3xl" />
              </div>
              
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', stiffness: 200, damping: 10 }}
                className="relative z-10"
              >
                <span className="text-6xl mb-4 block">{selectedTemplate.emoji}</span>
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 whitespace-pre-line drop-shadow-lg">
                  {posterText}
                </h2>
                {discount && (
                  <motion.div
                    initial={{ rotate: -5, scale: 0 }}
                    animate={{ rotate: -5, scale: 1 }}
                    className="inline-block px-6 py-2 bg-white/20 backdrop-blur-sm rounded-full text-white text-xl font-bold mb-4"
                  >
                    {discount}
                  </motion.div>
                )}
                <p className="text-white/80 text-lg mt-4">{businessName}</p>
              </motion.div>
            </div>

            {/* Actions */}
            <div className="p-4 flex items-center gap-3">
              <Button onClick={downloadPoster} icon={Download} className="flex-1">
                Download
              </Button>
              <Button onClick={shareToWhatsApp} icon={Share2} variant="secondary" className="flex-1">
                Share on WhatsApp
              </Button>
            </div>
          </Card>

          {/* AI Suggestions */}
          <Card>
            <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
              <Lightbulb className="w-5 h-5 text-yellow-400" />
              AI Suggestions
            </h3>
            <div className="space-y-3">
              {aiSuggestions.slice(0, 3).map((suggestion, index) => (
                <motion.button
                  key={index}
                  onClick={() => setPosterText(suggestion)}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full p-3 text-left bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-gray-300 text-sm transition-all"
                >
                  {suggestion}
                </motion.button>
              ))}
            </div>
          </Card>
        </motion.div>
      </div>

      {/* AI Chat Drawer */}
      <AnimatePresence>
        {showAiChat && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowAiChat(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="fixed right-0 top-0 h-full w-full max-w-md bg-gray-900/95 border-l border-white/10 z-50 flex flex-col"
            >
              <div className="flex items-center justify-between p-6 border-b border-white/10">
                <h2 className="text-xl font-bold text-white flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-orange-400" />
                  AI Marketing Assistant
                </h2>
                <motion.button
                  onClick={() => setShowAiChat(false)}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  className="p-2 hover:bg-white/10 rounded-lg text-gray-400 hover:text-white"
                >
                  ✕
                </motion.button>
              </div>

              <div className="flex-1 overflow-y-auto p-6 space-y-4">
                {chatMessages.map((msg, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={[
                      'p-4 rounded-2xl max-w-[85%]',
                      msg.role === 'user'
                        ? 'ml-auto bg-gradient-to-r from-orange-500 to-pink-500 text-white'
                        : 'bg-white/10 text-gray-200',
                    ].join(' ')}
                  >
                    {msg.content}
                  </motion.div>
                ))}
              </div>

              <div className="p-4 border-t border-white/10">
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    value={userInput}
                    onChange={(e) => setUserInput(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleAiChat()}
                    placeholder="Ask for marketing ideas..."
                    className="flex-1 px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-orange-500"
                  />
                  <Button onClick={handleAiChat} icon={Send} />
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
