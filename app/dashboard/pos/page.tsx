'use client';

import { useState } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { Search, Plus, Minus, Trash2, User, CreditCard, Smartphone, Wallet, Printer, DollarSign, Tag, Percent } from 'lucide-react';

interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  category: string;
}

export default function POSPage() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [discount, setDiscount] = useState(0);
  const [showPayment, setShowPayment] = useState(false);

  const categories = [
    { id: 'all', name: 'All' },
    { id: 'food', name: 'Food' },
    { id: 'beverages', name: 'Beverages' },
    { id: 'desserts', name: 'Desserts' },
    { id: 'snacks', name: 'Snacks' },
  ];

  const products = [
    { id: '1', name: 'Margherita Pizza', price: 299, category: 'food', stock: 45 },
    { id: '2', name: 'Chicken Burger', price: 199, category: 'food', stock: 32 },
    { id: '3', name: 'Caesar Salad', price: 179, category: 'food', stock: 28 },
    { id: '4', name: 'Pasta Carbonara', price: 249, category: 'food', stock: 38 },
    { id: '5', name: 'Iced Coffee', price: 89, category: 'beverages', stock: 120 },
    { id: '6', name: 'Mango Smoothie', price: 129, category: 'beverages', stock: 85 },
    { id: '7', name: 'Fresh Juice', price: 99, category: 'beverages', stock: 95 },
    { id: '8', name: 'Chocolate Cake', price: 149, category: 'desserts', stock: 24 },
    { id: '9', name: 'Ice Cream Sundae', price: 119, category: 'desserts', stock: 42 },
    { id: '10', name: 'Tiramisu', price: 189, category: 'desserts', stock: 18 },
    { id: '11', name: 'French Fries', price: 89, category: 'snacks', stock: 65 },
    { id: '12', name: 'Nachos', price: 129, category: 'snacks', stock: 48 },
  ];

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const addToCart = (product: any) => {
    const existingItem = cart.find(item => item.id === product.id);
    if (existingItem) {
      setCart(cart.map(item =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ));
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  };

  const updateQuantity = (id: string, delta: number) => {
    setCart(cart.map(item =>
      item.id === id
        ? { ...item, quantity: Math.max(0, item.quantity + delta) }
        : item
    ).filter(item => item.quantity > 0));
  };

  const removeItem = (id: string) => {
    setCart(cart.filter(item => item.id !== id));
  };

  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const discountAmount = (subtotal * discount) / 100;
  const tax = (subtotal - discountAmount) * 0.05; // 5% tax
  const total = subtotal - discountAmount + tax;

  const handleCheckout = () => {
    setShowPayment(true);
  };

  const processPayment = (method: string) => {
    alert(`Processing ${method} payment of ₹${total.toFixed(2)}`);
    // Reset cart
    setCart([]);
    setDiscount(0);
    setShowPayment(false);
  };

  return (
    <DashboardLayout>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[calc(100vh-12rem)]">
        {/* Products Section */}
        <div className="lg:col-span-2 flex flex-col">
          <div className="card mb-4">
            <div className="flex flex-col md:flex-row gap-4">
              {/* Search */}
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search products..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                />
              </div>

              {/* Categories */}
              <div className="flex gap-2 overflow-x-auto">
                {categories.map(cat => (
                  <button
                    key={cat.id}
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`px-4 py-2 rounded-lg font-medium whitespace-nowrap transition ${
                      selectedCategory === cat.id
                        ? 'bg-primary-600 text-white'
                        : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                    }`}
                  >
                    {cat.name}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Products Grid */}
          <div className="flex-1 overflow-y-auto">
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {filteredProducts.map(product => (
                <button
                  key={product.id}
                  onClick={() => addToCart(product)}
                  className="card hover:shadow-lg transition-all duration-200 hover:-translate-y-1 text-left p-4"
                >
                  <div className="w-full h-32 bg-gradient-to-br from-primary-100 to-purple-100 rounded-lg mb-3 flex items-center justify-center">
                    <DollarSign className="w-12 h-12 text-primary-600" />
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-1">{product.name}</h3>
                  <p className="text-lg font-bold text-primary-600">₹{product.price}</p>
                  <p className="text-sm text-gray-500">Stock: {product.stock}</p>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Cart Section */}
        <div className="card flex flex-col h-full">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Current Order</h2>

          {/* Cart Items */}
          <div className="flex-1 overflow-y-auto mb-4">
            {cart.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full text-gray-400">
                <User className="w-16 h-16 mb-2" />
                <p>No items in cart</p>
              </div>
            ) : (
              <div className="space-y-3">
                {cart.map(item => (
                  <div key={item.id} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                    <div className="flex-1">
                      <h4 className="font-semibold text-gray-900">{item.name}</h4>
                      <p className="text-sm text-gray-600">₹{item.price} × {item.quantity}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => updateQuantity(item.id, -1)}
                        className="w-8 h-8 bg-white rounded-lg flex items-center justify-center hover:bg-gray-200 transition"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="w-8 text-center font-semibold">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.id, 1)}
                        className="w-8 h-8 bg-white rounded-lg flex items-center justify-center hover:bg-gray-200 transition"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => removeItem(item.id)}
                        className="w-8 h-8 bg-red-100 text-red-600 rounded-lg flex items-center justify-center hover:bg-red-200 transition"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Discount */}
          {cart.length > 0 && (
            <div className="mb-4 p-3 bg-gray-50 rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <label className="flex items-center gap-2 font-medium text-gray-700">
                  <Percent className="w-4 h-4" />
                  Discount
                </label>
                <input
                  type="number"
                  value={discount}
                  onChange={(e) => setDiscount(Math.max(0, Math.min(100, Number(e.target.value))))}
                  className="w-20 px-2 py-1 border border-gray-300 rounded text-right"
                  min="0"
                  max="100"
                />
              </div>
            </div>
          )}

          {/* Summary */}
          {cart.length > 0 && (
            <div className="border-t border-gray-200 pt-4 space-y-2 mb-4">
              <div className="flex justify-between text-gray-600">
                <span>Subtotal</span>
                <span>₹{subtotal.toFixed(2)}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-green-600">
                  <span>Discount ({discount}%)</span>
                  <span>-₹{discountAmount.toFixed(2)}</span>
                </div>
              )}
              <div className="flex justify-between text-gray-600">
                <span>Tax (5%)</span>
                <span>₹{tax.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-xl font-bold text-gray-900 pt-2 border-t border-gray-200">
                <span>Total</span>
                <span>₹{total.toFixed(2)}</span>
              </div>
            </div>
          )}

          {/* Actions */}
          <div className="space-y-2">
            {!showPayment ? (
              <>
                <button
                  onClick={handleCheckout}
                  disabled={cart.length === 0}
                  className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <CreditCard className="w-5 h-5 inline mr-2" />
                  Checkout
                </button>
                <button
                  onClick={() => setCart([])}
                  disabled={cart.length === 0}
                  className="btn-secondary w-full disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Clear Cart
                </button>
              </>
            ) : (
              <div className="space-y-2">
                <h3 className="font-bold text-gray-900 mb-3">Select Payment Method</h3>
                <button
                  onClick={() => processPayment('Cash')}
                  className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-lg transition"
                >
                  <DollarSign className="w-5 h-5" />
                  Cash
                </button>
                <button
                  onClick={() => processPayment('Card')}
                  className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition"
                >
                  <CreditCard className="w-5 h-5" />
                  Card
                </button>
                <button
                  onClick={() => processPayment('UPI')}
                  className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-purple-600 hover:bg-purple-700 text-white font-semibold rounded-lg transition"
                >
                  <Smartphone className="w-5 h-5" />
                  UPI
                </button>
                <button
                  onClick={() => processPayment('Wallet')}
                  className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-orange-600 hover:bg-orange-700 text-white font-semibold rounded-lg transition"
                >
                  <Wallet className="w-5 h-5" />
                  Wallet
                </button>
                <button
                  onClick={() => setShowPayment(false)}
                  className="btn-secondary w-full"
                >
                  Back
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
