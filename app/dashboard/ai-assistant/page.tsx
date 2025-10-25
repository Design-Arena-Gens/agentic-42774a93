'use client';

import { useState } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { Brain, Send, TrendingUp, AlertCircle, Lightbulb, Package, DollarSign, Users } from 'lucide-react';

interface Message {
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

export default function AIAssistantPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      content: "Hello! I'm your AI Business Assistant. I can help you with insights about sales, inventory, customers, and business performance. Try asking me questions like:\n\n• Which product was most profitable last week?\n• What are my slow-moving items?\n• When are my peak hours?\n• How can I improve sales?",
      timestamp: new Date()
    }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const quickQuestions = [
    "Which product was most profitable last week?",
    "What items need restocking?",
    "Show me today's sales summary",
    "What are my peak business hours?",
    "Which customers haven't visited recently?",
    "Suggest combo offers to increase sales"
  ];

  const aiResponses: { [key: string]: string } = {
    "profitable": "Your **Margherita Pizza** generated the highest profit last week with ₹45,230 in revenue (32% margin) from 234 orders. It's your star product! Consider:\n\n• Promoting it more prominently\n• Creating combo offers with beverages\n• Ensuring consistent stock availability\n• Training staff to upsell this item",

    "restock": "**Low Stock Alert** 🔴\n\n• Mozzarella Cheese: 12 kg left (restock: 50 kg)\n• Tomato Sauce: 8 L left (restock: 30 L)\n• Pizza Dough: 15 units (restock: 40 units)\n\nBased on your average daily consumption, you'll run out in 2-3 days. I recommend placing an order today to avoid stockouts during the weekend rush.",

    "sales": "**Today's Sales Summary** 📊\n\n• Total Revenue: ₹89,990 (+23.5% vs yesterday)\n• Orders: 432 (+12.8%)\n• Average Order Value: ₹208\n• Top Seller: Margherita Pizza (67 orders)\n• Peak Hour: 7-8 PM (₹8,200 revenue)\n• Payment Methods: UPI 45% | Card 32% | Cash 23%\n\nYou're having a great day! 🎉",

    "peak": "**Peak Business Hours** ⏰\n\n• **Lunch Rush:** 12 PM - 2 PM (avg ₹12,400)\n• **Evening Peak:** 7 PM - 9 PM (avg ₹18,200) ⭐\n• **Slow Hours:** 3 PM - 5 PM (avg ₹4,800)\n\n**Recommendations:**\n• Schedule more staff for 7-9 PM\n• Run happy hour promotions during 3-5 PM\n• Prep ingredients before lunch and dinner rush",

    "customers": "**Inactive Customers Alert** 👥\n\n45 customers haven't visited in the last 30 days:\n\n• 18 were regular customers (visited 5+ times)\n• 27 were occasional visitors\n\n**Action Plan:**\n• Send \"We Miss You\" WhatsApp campaign with 15% off\n• Offer birthday/anniversary specials\n• Share new menu items they haven't tried\n\nEstimated recovery: ₹25,000-30,000 in revenue",

    "combo": "**Combo Offer Suggestions** 💡\n\nBased on purchase patterns:\n\n**Combo 1: Pizza Perfect**\n• Margherita Pizza + Iced Coffee\n• Bundle price: ₹349 (save ₹39)\n• 78% of pizza buyers also order beverages!\n\n**Combo 2: Quick Lunch**\n• Chicken Burger + Fries + Soft Drink\n• Bundle price: ₹299 (save ₹49)\n• Popular during 12-2 PM\n\n**Combo 3: Family Feast**\n• 2 Pizzas + 4 Beverages + 1 Dessert\n• Bundle price: ₹899 (save ₹150)\n• Great for weekend dinner rush\n\nExpected revenue increase: 15-20%"
  };

  const getAIResponse = (question: string): string => {
    const lowerQuestion = question.toLowerCase();

    if (lowerQuestion.includes('profit') || lowerQuestion.includes('best') || lowerQuestion.includes('top')) {
      return aiResponses.profitable;
    } else if (lowerQuestion.includes('restock') || lowerQuestion.includes('stock') || lowerQuestion.includes('inventory')) {
      return aiResponses.restock;
    } else if (lowerQuestion.includes('sales') || lowerQuestion.includes('today') || lowerQuestion.includes('summary')) {
      return aiResponses.sales;
    } else if (lowerQuestion.includes('peak') || lowerQuestion.includes('hours') || lowerQuestion.includes('busy')) {
      return aiResponses.peak;
    } else if (lowerQuestion.includes('customer') || lowerQuestion.includes('inactive') || lowerQuestion.includes('visit')) {
      return aiResponses.customers;
    } else if (lowerQuestion.includes('combo') || lowerQuestion.includes('offer') || lowerQuestion.includes('increase')) {
      return aiResponses.combo;
    } else {
      return "I can help you with insights about:\n\n• Sales performance and trends\n• Inventory and restocking needs\n• Customer behavior and retention\n• Peak hours and staffing\n• Product profitability\n• Marketing and combo offers\n\nWhat would you like to know?";
    }
  };

  const handleSend = () => {
    if (!input.trim()) return;

    // Add user message
    const userMessage: Message = {
      role: 'user',
      content: input,
      timestamp: new Date()
    };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);

    // Simulate AI response
    setTimeout(() => {
      const aiMessage: Message = {
        role: 'assistant',
        content: getAIResponse(input),
        timestamp: new Date()
      };
      setMessages(prev => [...prev, aiMessage]);
      setIsTyping(false);
    }, 1000);
  };

  const handleQuickQuestion = (question: string) => {
    setInput(question);
  };

  const insights = [
    {
      icon: <TrendingUp className="w-5 h-5" />,
      title: "Revenue Up 23.5%",
      description: "Best performance this month",
      color: "bg-green-100 text-green-700"
    },
    {
      icon: <AlertCircle className="w-5 h-5" />,
      title: "3 Items Low Stock",
      description: "Restock before weekend",
      color: "bg-red-100 text-red-700"
    },
    {
      icon: <Users className="w-5 h-5" />,
      title: "45 Inactive Customers",
      description: "Send re-engagement campaign",
      color: "bg-orange-100 text-orange-700"
    },
    {
      icon: <Lightbulb className="w-5 h-5" />,
      title: "Combo Opportunity",
      description: "Pizza + Coffee bundle suggested",
      color: "bg-blue-100 text-blue-700"
    }
  ];

  return (
    <DashboardLayout>
      <div className="max-w-7xl mx-auto">
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-900">AI Business Assistant</h1>
          <p className="text-gray-600 mt-1">Get instant insights and recommendations powered by AI</p>
        </div>

        {/* Quick Insights */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          {insights.map((insight, index) => (
            <div key={index} className="card">
              <div className={`w-10 h-10 ${insight.color} rounded-lg flex items-center justify-center mb-3`}>
                {insight.icon}
              </div>
              <h3 className="font-semibold text-gray-900 mb-1">{insight.title}</h3>
              <p className="text-sm text-gray-600">{insight.description}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Chat Interface */}
          <div className="lg:col-span-2 card flex flex-col" style={{ height: 'calc(100vh - 20rem)' }}>
            {/* Messages */}
            <div className="flex-1 overflow-y-auto space-y-4 mb-4">
              {messages.map((message, index) => (
                <div
                  key={index}
                  className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  {message.role === 'assistant' && (
                    <div className="w-8 h-8 bg-primary-600 rounded-full flex items-center justify-center text-white mr-2 flex-shrink-0">
                      <Brain className="w-5 h-5" />
                    </div>
                  )}
                  <div
                    className={`max-w-[80%] px-4 py-3 rounded-lg ${
                      message.role === 'user'
                        ? 'bg-primary-600 text-white'
                        : 'bg-gray-100 text-gray-900'
                    }`}
                  >
                    <p className="whitespace-pre-wrap">{message.content}</p>
                    <p
                      className={`text-xs mt-2 ${
                        message.role === 'user' ? 'text-white/70' : 'text-gray-500'
                      }`}
                    >
                      {message.timestamp.toLocaleTimeString()}
                    </p>
                  </div>
                  {message.role === 'user' && (
                    <div className="w-8 h-8 bg-gray-600 rounded-full flex items-center justify-center text-white ml-2 flex-shrink-0">
                      <Users className="w-5 h-5" />
                    </div>
                  )}
                </div>
              ))}
              {isTyping && (
                <div className="flex justify-start">
                  <div className="w-8 h-8 bg-primary-600 rounded-full flex items-center justify-center text-white mr-2">
                    <Brain className="w-5 h-5" />
                  </div>
                  <div className="bg-gray-100 px-4 py-3 rounded-lg">
                    <div className="flex space-x-2">
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Input */}
            <div className="flex gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Ask me anything about your business..."
                className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
              />
              <button
                onClick={handleSend}
                disabled={!input.trim() || isTyping}
                className="btn-primary px-6 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Send className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Quick Questions */}
          <div className="card">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Quick Questions</h3>
            <div className="space-y-2">
              {quickQuestions.map((question, index) => (
                <button
                  key={index}
                  onClick={() => handleQuickQuestion(question)}
                  className="w-full text-left px-4 py-3 bg-gray-50 hover:bg-gray-100 rounded-lg transition text-sm"
                >
                  {question}
                </button>
              ))}
            </div>

            {/* Business Health Score */}
            <div className="mt-6 p-4 bg-gradient-to-r from-primary-500 to-purple-600 rounded-lg text-white">
              <div className="flex items-center justify-between mb-2">
                <span className="font-semibold">Business Health Score</span>
                <span className="text-3xl font-bold">92</span>
              </div>
              <div className="w-full bg-white/20 rounded-full h-2 mb-2">
                <div className="bg-white rounded-full h-2" style={{ width: '92%' }} />
              </div>
              <p className="text-sm opacity-90">Excellent! Keep up the great work.</p>
            </div>

            {/* AI Capabilities */}
            <div className="mt-6">
              <h4 className="font-semibold text-gray-900 mb-3">I can help with:</h4>
              <div className="space-y-2 text-sm text-gray-600">
                <div className="flex items-start gap-2">
                  <TrendingUp className="w-4 h-4 text-primary-600 flex-shrink-0 mt-0.5" />
                  <span>Sales trends & forecasting</span>
                </div>
                <div className="flex items-start gap-2">
                  <Package className="w-4 h-4 text-primary-600 flex-shrink-0 mt-0.5" />
                  <span>Inventory optimization</span>
                </div>
                <div className="flex items-start gap-2">
                  <Users className="w-4 h-4 text-primary-600 flex-shrink-0 mt-0.5" />
                  <span>Customer insights</span>
                </div>
                <div className="flex items-start gap-2">
                  <DollarSign className="w-4 h-4 text-primary-600 flex-shrink-0 mt-0.5" />
                  <span>Profit optimization</span>
                </div>
                <div className="flex items-start gap-2">
                  <Lightbulb className="w-4 h-4 text-primary-600 flex-shrink-0 mt-0.5" />
                  <span>Smart recommendations</span>
                </div>
                <div className="flex items-start gap-2">
                  <AlertCircle className="w-4 h-4 text-primary-600 flex-shrink-0 mt-0.5" />
                  <span>Real-time alerts</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
