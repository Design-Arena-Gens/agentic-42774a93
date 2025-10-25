'use client';

import { useState } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { TrendingUp, TrendingDown, DollarSign, ShoppingCart, Users, Package, Brain, AlertCircle } from 'lucide-react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

export default function DashboardPage() {
  const [dateRange, setDateRange] = useState('today');

  // Sample data
  const salesData = [
    { time: '9 AM', sales: 1200, orders: 8 },
    { time: '10 AM', sales: 2400, orders: 15 },
    { time: '11 AM', sales: 3200, orders: 22 },
    { time: '12 PM', sales: 5600, orders: 38 },
    { time: '1 PM', sales: 4800, orders: 32 },
    { time: '2 PM', sales: 3600, orders: 24 },
    { time: '3 PM', sales: 2800, orders: 18 },
    { time: '4 PM', sales: 3400, orders: 21 },
    { time: '5 PM', sales: 4200, orders: 28 },
    { time: '6 PM', sales: 6800, orders: 45 },
    { time: '7 PM', sales: 8200, orders: 56 },
    { time: '8 PM', sales: 7400, orders: 48 },
  ];

  const categoryData = [
    { name: 'Food', value: 45230, color: '#0ea5e9' },
    { name: 'Beverages', value: 23400, color: '#8b5cf6' },
    { name: 'Desserts', value: 12800, color: '#ec4899' },
    { name: 'Others', value: 8560, color: '#f59e0b' },
  ];

  const topProducts = [
    { name: 'Margherita Pizza', sales: 234, revenue: 45230, profit: 32 },
    { name: 'Chicken Burger', sales: 189, revenue: 37800, profit: 28 },
    { name: 'Caesar Salad', sales: 156, revenue: 28080, profit: 35 },
    { name: 'Pasta Carbonara', sales: 145, revenue: 31900, profit: 30 },
    { name: 'Iced Coffee', sales: 298, revenue: 17880, profit: 40 },
  ];

  const aiInsights = [
    {
      type: 'success',
      title: 'Peak Hour Detected',
      message: '7-8 PM shows highest revenue. Consider increasing staff during this time.',
      icon: <TrendingUp className="w-5 h-5" />
    },
    {
      type: 'warning',
      title: 'Low Stock Alert',
      message: 'Mozzarella cheese running low. Restock recommended before weekend rush.',
      icon: <AlertCircle className="w-5 h-5" />
    },
    {
      type: 'info',
      title: 'Combo Opportunity',
      message: '78% of Pizza orders include beverages. Create a combo offer to boost sales.',
      icon: <Brain className="w-5 h-5" />
    },
    {
      type: 'success',
      title: 'Customer Trend',
      message: 'Weekend bookings up 25%. Festival season demand predicted to increase.',
      icon: <TrendingUp className="w-5 h-5" />
    },
  ];

  const stats = [
    {
      label: "Today's Sales",
      value: '₹89,990',
      change: '+23.5%',
      changeType: 'positive',
      icon: <DollarSign className="w-6 h-6" />
    },
    {
      label: 'Total Orders',
      value: '432',
      change: '+12.8%',
      changeType: 'positive',
      icon: <ShoppingCart className="w-6 h-6" />
    },
    {
      label: 'Customers',
      value: '1,284',
      change: '+8.2%',
      changeType: 'positive',
      icon: <Users className="w-6 h-6" />
    },
    {
      label: 'Low Stock Items',
      value: '12',
      change: '-3 items',
      changeType: 'negative',
      icon: <Package className="w-6 h-6" />
    },
  ];

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
            <p className="text-gray-600 mt-1">Welcome back! Here's what's happening today.</p>
          </div>
          <div className="flex gap-2 mt-4 md:mt-0">
            <select
              value={dateRange}
              onChange={(e) => setDateRange(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
            >
              <option value="today">Today</option>
              <option value="week">This Week</option>
              <option value="month">This Month</option>
              <option value="year">This Year</option>
            </select>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <div key={index} className="card">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">{stat.label}</p>
                  <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                  <div className={`flex items-center gap-1 mt-2 text-sm ${
                    stat.changeType === 'positive' ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {stat.changeType === 'positive' ? (
                      <TrendingUp className="w-4 h-4" />
                    ) : (
                      <TrendingDown className="w-4 h-4" />
                    )}
                    <span>{stat.change}</span>
                  </div>
                </div>
                <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center text-primary-600">
                  {stat.icon}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Sales Trend */}
          <div className="lg:col-span-2 card">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Sales Trend</h3>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={salesData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="time" stroke="#666" />
                <YAxis stroke="#666" />
                <Tooltip />
                <Line type="monotone" dataKey="sales" stroke="#0ea5e9" strokeWidth={3} dot={{ fill: '#0ea5e9', r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Category Distribution */}
          <div className="card">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Sales by Category</h3>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* AI Insights */}
        <div className="card">
          <div className="flex items-center gap-2 mb-4">
            <Brain className="w-6 h-6 text-primary-600" />
            <h3 className="text-lg font-bold text-gray-900">AI Business Insights</h3>
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            {aiInsights.map((insight, index) => (
              <div
                key={index}
                className={`p-4 rounded-lg border-l-4 ${
                  insight.type === 'success'
                    ? 'bg-green-50 border-green-500'
                    : insight.type === 'warning'
                    ? 'bg-yellow-50 border-yellow-500'
                    : 'bg-blue-50 border-blue-500'
                }`}
              >
                <div className="flex items-start gap-3">
                  <div className={`${
                    insight.type === 'success'
                      ? 'text-green-600'
                      : insight.type === 'warning'
                      ? 'text-yellow-600'
                      : 'text-blue-600'
                  }`}>
                    {insight.icon}
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">{insight.title}</h4>
                    <p className="text-sm text-gray-600">{insight.message}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Top Products */}
        <div className="card">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Top Selling Products</h3>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Product</th>
                  <th className="text-right py-3 px-4 text-sm font-semibold text-gray-700">Sales</th>
                  <th className="text-right py-3 px-4 text-sm font-semibold text-gray-700">Revenue</th>
                  <th className="text-right py-3 px-4 text-sm font-semibold text-gray-700">Profit %</th>
                </tr>
              </thead>
              <tbody>
                {topProducts.map((product, index) => (
                  <tr key={index} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center text-primary-600 font-bold">
                          #{index + 1}
                        </div>
                        <span className="font-medium text-gray-900">{product.name}</span>
                      </div>
                    </td>
                    <td className="text-right py-3 px-4 text-gray-700">{product.sales} orders</td>
                    <td className="text-right py-3 px-4 font-semibold text-gray-900">₹{product.revenue.toLocaleString()}</td>
                    <td className="text-right py-3 px-4">
                      <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-semibold">
                        {product.profit}%
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Business Health Score */}
        <div className="card bg-gradient-to-r from-primary-500 to-purple-600 text-white">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-2xl font-bold mb-2">Business Health Score</h3>
              <p className="text-white/80">Your business is performing excellently!</p>
            </div>
            <div className="text-6xl font-bold">92</div>
          </div>
          <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4">
            <div>
              <p className="text-white/70 text-sm">Sales</p>
              <p className="text-2xl font-bold">95</p>
            </div>
            <div>
              <p className="text-white/70 text-sm">Inventory</p>
              <p className="text-2xl font-bold">88</p>
            </div>
            <div>
              <p className="text-white/70 text-sm">Customers</p>
              <p className="text-2xl font-bold">91</p>
            </div>
            <div>
              <p className="text-white/70 text-sm">Operations</p>
              <p className="text-2xl font-bold">94</p>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
