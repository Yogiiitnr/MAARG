import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  HelpCircle,
  MessageCircle,
  Phone,
  Mail,
  Send,
  ChevronDown,
  ChevronUp,
  Search,
  Headphones,
  Clock,
  CheckCircle,
  ExternalLink,
  Youtube,
  BookOpen,
  Sparkles,
} from 'lucide-react';
import Card from '../../components/UI/Card';
import Button from '../../components/UI/Button';

const faqs = [
  {
    question: 'How do I add new products to my inventory?',
    answer: 'Go to the Inventory section from the sidebar. Click on "Add Product" button, fill in the product details like name, price, quantity, and category. Click Save to add the product to your inventory.',
  },
  {
    question: 'How can I create marketing posters?',
    answer: 'Navigate to the Marketing section. You can choose from pre-designed templates, customize the text, colors, and add your business name. Use the AI assistant to generate catchy marketing content. Download or share directly to WhatsApp.',
  },
  {
    question: 'What payment methods are accepted on the marketplace?',
    answer: 'We accept all major payment methods including UPI (Google Pay, PhonePe, Paytm), Net Banking, Credit/Debit Cards, and Cash on Delivery for eligible orders.',
  },
  {
    question: 'How do I track my orders?',
    answer: 'Go to the Marketplace section and click on "My Orders". You can see all your past and ongoing orders with real-time tracking updates.',
  },
  {
    question: 'Can I export my sales data?',
    answer: 'Yes! In the Analytics section, click on the "Export" button to download your sales reports in Excel or PDF format. You can filter by date range and categories.',
  },
  {
    question: 'How do I set up low stock alerts?',
    answer: 'When adding or editing a product, set the "Low Stock Alert" value. When your stock falls below this number, you will receive a notification on your dashboard.',
  },
  {
    question: 'Is my data secure?',
    answer: 'Absolutely! We use industry-standard encryption and secure servers. Your business data is protected and we never share it with third parties without your consent.',
  },
  {
    question: 'How can I contact customer support?',
    answer: 'You can reach us through multiple channels: Live Chat (available 24/7), WhatsApp (+91 98765 43210), Email (support@maarg.in), or call our helpline (1800-XXX-XXXX).',
  },
];

const resources = [
  { icon: Youtube, title: 'Video Tutorials', desc: 'Step-by-step guides', color: 'from-red-500 to-red-600' },
  { icon: BookOpen, title: 'User Guide', desc: 'Complete documentation', color: 'from-blue-500 to-cyan-500' },
  { icon: Sparkles, title: 'Tips & Tricks', desc: 'Best practices', color: 'from-purple-500 to-pink-500' },
];

export default function Support() {
  const [searchTerm, setSearchTerm] = useState('');
  const [expandedFaq, setExpandedFaq] = useState(null);
  const [chatOpen, setChatOpen] = useState(false);
  const [chatMessages, setChatMessages] = useState([
    { role: 'assistant', content: 'Namaste! Welcome to Maarg Support. How can I help you today?' }
  ]);
  const [userMessage, setUserMessage] = useState('');

  const filteredFaqs = faqs.filter(
    (faq) =>
      faq.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleSendMessage = async () => {
    if (!userMessage.trim()) return;
    
    const newMessages = [...chatMessages, { role: 'user', content: userMessage }];
    setChatMessages(newMessages);
    setUserMessage('');
    
    // Simulate bot response
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const responses = [
      'I understand your concern. Let me help you with that. Could you provide more details?',
      'Thank you for reaching out! Our team will look into this. Meanwhile, have you tried checking our FAQ section?',
      'Great question! You can find this feature in the Settings menu. Would you like me to guide you through the steps?',
      'I am forwarding your query to our support team. They will get back to you within 24 hours via email.',
    ];
    
    setChatMessages([...newMessages, {
      role: 'assistant',
      content: responses[Math.floor(Math.random() * responses.length)]
    }]);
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
      <motion.div variants={itemVariants} className="text-center max-w-2xl mx-auto">
        <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">
          How can we <span className="text-gradient">help you</span>?
        </h1>
        <p className="text-gray-400 mb-6">
          Search our knowledge base or reach out to our support team
        </p>
        
        {/* Search */}
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search for help..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-12 pr-4 py-4 bg-white/5 border border-white/10 rounded-2xl text-white placeholder-gray-400 focus:outline-none focus:border-orange-500/50 text-lg"
          />
        </div>
      </motion.div>

      {/* Quick Contact Options */}
      <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[
          { icon: MessageCircle, title: 'Live Chat', desc: 'Available 24/7', action: () => setChatOpen(true), color: 'from-green-500 to-emerald-500' },
          { icon: Phone, title: 'Call Us', desc: '1800-XXX-XXXX', action: () => window.open('tel:1800XXXXXXX'), color: 'from-blue-500 to-cyan-500' },
          { icon: Mail, title: 'Email', desc: 'support@maarg.in', action: () => window.open('mailto:support@maarg.in'), color: 'from-purple-500 to-pink-500' },
        ].map((contact, index) => (
          <motion.button
            key={contact.title}
            onClick={contact.action}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ y: -5, scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="relative overflow-hidden rounded-2xl bg-white/5 border border-white/10 p-6 text-left group"
          >
            <div className={`absolute inset-0 bg-gradient-to-br ${contact.color} opacity-0 group-hover:opacity-10 transition-opacity`} />
            <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${contact.color} flex items-center justify-center mb-4`}>
              <contact.icon className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-lg font-bold text-white mb-1">{contact.title}</h3>
            <p className="text-gray-400">{contact.desc}</p>
          </motion.button>
        ))}
      </motion.div>

      {/* Resources */}
      <motion.div variants={itemVariants}>
        <h2 className="text-xl font-bold text-white mb-4">Resources</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {resources.map((resource, index) => (
            <motion.a
              key={resource.title}
              href="#"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + index * 0.1 }}
              whileHover={{ y: -3 }}
              className="flex items-center gap-4 p-4 bg-white/5 border border-white/10 rounded-xl hover:border-white/20 transition-all group"
            >
              <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${resource.color} flex items-center justify-center`}>
                <resource.icon className="w-5 h-5 text-white" />
              </div>
              <div className="flex-1">
                <h3 className="text-white font-medium">{resource.title}</h3>
                <p className="text-gray-500 text-sm">{resource.desc}</p>
              </div>
              <ExternalLink className="w-4 h-4 text-gray-500 group-hover:text-white transition-colors" />
            </motion.a>
          ))}
        </div>
      </motion.div>

      {/* FAQ Section */}
      <motion.div variants={itemVariants}>
        <h2 className="text-xl font-bold text-white mb-4">Frequently Asked Questions</h2>
        <div className="space-y-3">
          {filteredFaqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * index }}
            >
              <Card padding="p-0" hover={false} animate={false}>
                <button
                  onClick={() => setExpandedFaq(expandedFaq === index ? null : index)}
                  className="w-full flex items-center justify-between p-5 text-left"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-orange-500/20 flex items-center justify-center flex-shrink-0">
                      <HelpCircle className="w-4 h-4 text-orange-400" />
                    </div>
                    <span className="text-white font-medium">{faq.question}</span>
                  </div>
                  {expandedFaq === index ? (
                    <ChevronUp className="w-5 h-5 text-gray-400 flex-shrink-0" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-gray-400 flex-shrink-0" />
                  )}
                </button>
                <AnimatePresence>
                  {expandedFaq === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 pb-5 pt-0 text-gray-400 border-t border-white/10 mt-0 pt-4">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </Card>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Contact Form */}
      <motion.div variants={itemVariants}>
        <Card>
          <div className="flex items-center gap-4 mb-6">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-orange-500 to-pink-500 flex items-center justify-center">
              <Mail className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-white">Still need help?</h3>
              <p className="text-gray-400">Send us a message and we will get back to you</p>
            </div>
          </div>

          <form className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-gray-300 text-sm font-medium mb-2">Your Name</label>
                <input
                  type="text"
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-orange-500"
                  placeholder="Enter your name"
                />
              </div>
              <div>
                <label className="block text-gray-300 text-sm font-medium mb-2">Email</label>
                <input
                  type="email"
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-orange-500"
                  placeholder="your@email.com"
                />
              </div>
            </div>
            <div>
              <label className="block text-gray-300 text-sm font-medium mb-2">Subject</label>
              <input
                type="text"
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-orange-500"
                placeholder="How can we help?"
              />
            </div>
            <div>
              <label className="block text-gray-300 text-sm font-medium mb-2">Message</label>
              <textarea
                rows={4}
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-orange-500 resize-none"
                placeholder="Describe your issue in detail..."
              />
            </div>
            <Button icon={Send} className="w-full md:w-auto">
              Send Message
            </Button>
          </form>
        </Card>
      </motion.div>

      {/* Live Chat Widget */}
      <AnimatePresence>
        {chatOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setChatOpen(false)}
              className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40"
            />
            <motion.div
              initial={{ opacity: 0, y: 100, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 100, scale: 0.9 }}
              className="fixed bottom-4 right-4 w-full max-w-sm bg-gray-900/95 border border-white/10 rounded-2xl shadow-2xl z-50 overflow-hidden"
            >
              {/* Chat Header */}
              <div className="flex items-center justify-between p-4 bg-gradient-to-r from-orange-500 to-pink-500">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
                    <Headphones className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h3 className="text-white font-semibold">Maarg Support</h3>
                    <p className="text-white/80 text-sm flex items-center gap-1">
                      <span className="w-2 h-2 rounded-full bg-green-400" />
                      Online
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setChatOpen(false)}
                  className="text-white/80 hover:text-white"
                >
                  ✕
                </button>
              </div>

              {/* Chat Messages */}
              <div className="h-80 overflow-y-auto p-4 space-y-4">
                {chatMessages.map((msg, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={[
                      'max-w-[80%] p-3 rounded-2xl',
                      msg.role === 'user'
                        ? 'ml-auto bg-gradient-to-r from-orange-500 to-pink-500 text-white'
                        : 'bg-white/10 text-gray-200',
                    ].join(' ')}
                  >
                    {msg.content}
                  </motion.div>
                ))}
              </div>

              {/* Chat Input */}
              <div className="p-4 border-t border-white/10">
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    value={userMessage}
                    onChange={(e) => setUserMessage(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                    placeholder="Type a message..."
                    className="flex-1 px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-orange-500"
                  />
                  <Button onClick={handleSendMessage} icon={Send} size="sm" />
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Floating Chat Button */}
      {!chatOpen && (
        <motion.button
          onClick={() => setChatOpen(true)}
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          className="fixed bottom-6 right-6 w-14 h-14 rounded-full bg-gradient-to-r from-orange-500 to-pink-500 flex items-center justify-center shadow-lg shadow-orange-500/30 z-30"
        >
          <MessageCircle className="w-6 h-6 text-white" />
        </motion.button>
      )}
    </motion.div>
  );
}
