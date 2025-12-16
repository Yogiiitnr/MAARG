import { Link } from 'react-router-dom';
import { ArrowLeft, ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';
import Card from '../../components/UI/Card';
import Button from '../../components/UI/Button';

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      category: 'Getting Started',
      questions: [
        {
          q: 'How do I create an account on Maarg?',
          a: 'Click on "Register" on the login page, fill in your business details, and verify your email. It only takes 2 minutes!',
        },
        {
          q: 'Is Maarg free to use?',
          a: 'Yes! Maarg offers a free plan with all essential features. Premium features are available for advanced users.',
        },
        {
          q: 'What kind of businesses can use Maarg?',
          a: 'Maarg is perfect for retail shops, restaurants, small offices, home businesses, and any small-scale enterprise.',
        },
      ],
    },
    {
      category: 'Inventory Management',
      questions: [
        {
          q: 'How do I add products to my inventory?',
          a: 'Go to Inventory → Click "Add Item" → Fill in product details → Save. You can also scan barcodes for faster entry!',
        },
        {
          q: 'What is a low stock alert?',
          a: 'When your product quantity falls below the reorder level, Maarg sends you an alert so you can restock in time.',
        },
        {
          q: 'Can I export my inventory data?',
          a: 'Yes! Go to Inventory → Reports → Export CSV or PDF. You can download your complete inventory anytime.',
        },
        {
          q: 'How do I track sales?',
          a: 'Update quantities when you sell items. Maarg automatically calculates sales value and profit for analytics.',
        },
      ],
    },
    {
      category: 'Marketing Tools',
      questions: [
        {
          q: 'How do I create a poster?',
          a: 'Go to Marketing → Poster Generator → Choose type (Festival/Sale/etc) → Customize text → Download or Share!',
        },
        {
          q: 'Can I share posters on WhatsApp?',
          a: 'Absolutely! After creating your poster, click "Share" and select WhatsApp. It works on both phone and desktop.',
        },
        {
          q: 'What is Brand Identity?',
          a: 'It helps you create consistent colors, fonts, and style for your business. Once set, all your posters use the same branding!',
        },
        {
          q: 'How do social media captions work?',
          a: 'Go to Marketing → Social Media Posts → Fill details → Click Generate. Maarg creates ready-to-use captions with emojis!',
        },
      ],
    },
    {
      category: 'Marketplace',
      questions: [
        {
          q: 'What can I buy from the marketplace?',
          a: 'Second-hand business equipment like racks, shelves, computers, furniture - everything you need to set up or grow your business!',
        },
        {
          q: 'How do I place an order?',
          a: 'Browse products → Add to cart → Proceed to checkout → Fill shipping details → Choose payment method → Place order!',
        },
        {
          q: 'What payment methods are available?',
          a: 'We accept Cash on Delivery (COD) and online payments via UPI, Cards, and Net Banking.',
        },
        {
          q: 'Is there a return policy?',
          a: 'Yes! We offer 7-day returns on all marketplace items. Products must be in original condition.',
        },
      ],
    },
    {
      category: 'Technical Support',
      questions: [
        {
          q: 'I forgot my password. How do I reset it?',
          a: 'Click "Forgot Password" on the login page, enter your email, and follow the reset link sent to your inbox.',
        },
        {
          q: 'Can I use Maarg on mobile?',
          a: 'Yes! Maarg is a mobile-friendly website that works perfectly on all phones, tablets, and computers.',
        },
        {
          q: 'My data is not saving. What should I do?',
          a: 'Check your internet connection. If the problem persists, try logging out and logging back in, or contact support.',
        },
        {
          q: 'How do I contact customer support?',
          a: 'Go to Support → Use Contact Us options. You can call, email, or create a support ticket. We respond within 24 hours!',
        },
      ],
    },
  ];

  const toggleFAQ = (categoryIdx, questionIdx) => {
    const key = `${categoryIdx}-${questionIdx}`;
    setOpenIndex(openIndex === key ? null : key);
  };

  return (
    <div className="space-y-6 fade-in max-w-4xl mx-auto">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Link to="/support">
          <Button variant="outline" icon={ArrowLeft}>
            Back
          </Button>
        </Link>
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Frequently Asked Questions</h1>
          <p className="text-gray-600 mt-1">Find answers to common questions</p>
        </div>
      </div>

      {/* Search Box */}
      <Card>
        <input
          type="text"
          placeholder="Search for answers..."
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 text-base"
        />
      </Card>

      {/* FAQ Categories */}
      {faqs.map((category, catIdx) => (
        <Card key={catIdx}>
          <h2 className="text-xl font-bold text-gray-900 mb-4">{category.category}</h2>
          <div className="space-y-2">
            {category.questions.map((faq, qIdx) => {
              const key = `${catIdx}-${qIdx}`;
              const isOpen = openIndex === key;

              return (
                <div key={qIdx} className="border border-gray-200 rounded-lg overflow-hidden">
                  <button
                    onClick={() => toggleFAQ(catIdx, qIdx)}
                    className="w-full flex items-center justify-between p-4 hover:bg-gray-50 transition-colors text-left"
                  >
                    <span className="font-semibold text-gray-900">{faq.q}</span>
                    {isOpen ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                  </button>
                  {isOpen && (
                    <div className="px-4 pb-4 text-gray-700 bg-gray-50">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </Card>
      ))}

      {/* Still Need Help */}
      <Card className="bg-gradient-to-r from-primary-50 to-accent-50 border-primary-200 text-center">
        <h3 className="text-xl font-bold text-gray-900 mb-2">Still need help?</h3>
        <p className="text-gray-700 mb-4">Our support team is always ready to assist you!</p>
        <Link to="/support">
          <Button size="lg">Contact Support</Button>
        </Link>
      </Card>
    </div>
  );
};

export default FAQ;
