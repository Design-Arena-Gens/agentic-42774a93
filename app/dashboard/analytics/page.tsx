'use client';

import DashboardLayout from '@/components/DashboardLayout';
import { Download } from 'lucide-react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

export default function AnalyticsPage() {
  const salesTrend = [
    { date: 'Mon', sales: 24500, profit: 8820 },
    { date: 'Tue', sales: 28300, profit: 10188 },
    { date: 'Wed', sales: 31200, profit: 11232 },
    { date: 'Thu', sales: 27800, profit: 10008 },
    { date: 'Fri', sales: 38900, profit: 14004 },
    { date: 'Sat', sales: 45600, profit: 16416 },
    { date: 'Sun', sales: 42300, profit: 15228 },
  ];

  const categoryPerformance = [
    { name: 'Food', revenue: 145230, orders: 1234 },
    { name: 'Beverages', revenue: 78450, orders: 2341 },
    { name: 'Desserts', revenue: 45600, orders: 567 },
    { name: 'Snacks', revenue: 32100, orders: 890 },
  ];

  const paymentMethods = [
    { name: 'UPI', value: 45, color: '#8b5cf6' },
    { name: 'Card', value: 32, color: '#0ea5e9' },
    { name: 'Cash', value: 23, color: '#10b981' },
  ];

  const hourlyPerformance = [
    { hour: '9 AM', orders: 8 },
    { hour: '10 AM', orders: 15 },
    { hour: '11 AM', orders: 22 },
    { hour: '12 PM', orders: 38 },
    { hour: '1 PM', orders: 32 },
    { hour: '2 PM', orders: 24 },
    { hour: '3 PM', orders: 18 },
    { hour: '4 PM', orders: 21 },
    { hour: '5 PM', orders: 28 },
    { hour: '6 PM', orders: 45 },
    { hour: '7 PM', orders: 56 },
    { hour: '8 PM', orders: 48 },
    { hour: '9 PM', orders: 34 },
  ];

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Analytics & Reports</h1>
            <p className="text-gray-600 mt-1">Detailed insights into your business performance</p>
          </div>
          <button className="btn-primary mt-4 md:mt-0">
            <Download className="w-4 h-4 inline mr-2" />
            Export Report
          </button>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="card">
            <p className="text-sm text-gray-600 mb-1">Total Revenue</p>
            <p className="text-2xl font-bold text-gray-900">₹2,38,700</p>
            <p className="text-sm text-green-600 mt-1">+18.5% vs last week</p>
          </div>
          <div className="card">
            <p className="text-sm text-gray-600 mb-1">Total Profit</p>
            <p className="text-2xl font-bold text-gray-900">₹85,896</p>
            <p className="text-sm text-green-600 mt-1">36% margin</p>
          </div>
          <div className="card">
            <p className="text-sm text-gray-600 mb-1">Avg Order Value</p>
            <p className="text-2xl font-bold text-gray-900">₹542</p>
            <p className="text-sm text-green-600 mt-1">+8.2% increase</p>
          </div>
          <div className="card">
            <p className="text-sm text-gray-600 mb-1">Customer Satisfaction</p>
            <p className="text-2xl font-bold text-gray-900">4.7/5</p>
            <p className="text-sm text-green-600 mt-1">Based on 234 reviews</p>
          </div>
        </div>

        {/* Charts Row 1 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Sales & Profit Trend */}
          <div className="card">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Weekly Sales & Profit</h3>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={salesTrend}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="date" stroke="#666" />
                <YAxis stroke="#666" />
                <Tooltip />
                <Line type="monotone" dataKey="sales" stroke="#0ea5e9" strokeWidth={3} dot={{ fill: '#0ea5e9', r: 4 }} name="Sales" />
                <Line type="monotone" dataKey="profit" stroke="#10b981" strokeWidth={3} dot={{ fill: '#10b981', r: 4 }} name="Profit" />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Category Performance */}
          <div className="card">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Category Performance</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={categoryPerformance}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="name" stroke="#666" />
                <YAxis stroke="#666" />
                <Tooltip />
                <Bar dataKey="revenue" fill="#0ea5e9" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Charts Row 2 */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Hourly Performance */}
          <div className="lg:col-span-2 card">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Hourly Order Distribution</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={hourlyPerformance}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="hour" stroke="#666" />
                <YAxis stroke="#666" />
                <Tooltip />
                <Bar dataKey="orders" fill="#8b5cf6" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Payment Methods */}
          <div className="card">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Payment Methods</h3>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={paymentMethods}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => `${name} ${value}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {paymentMethods.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Top Products Table */}
        <div className="card">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Top 10 Products This Week</h3>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Rank</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Product</th>
                  <th className="text-right py-3 px-4 text-sm font-semibold text-gray-700">Orders</th>
                  <th className="text-right py-3 px-4 text-sm font-semibold text-gray-700">Revenue</th>
                  <th className="text-right py-3 px-4 text-sm font-semibold text-gray-700">Growth</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { rank: 1, name: 'Margherita Pizza', orders: 234, revenue: 69966, growth: 12.5 },
                  { rank: 2, name: 'Chicken Burger', orders: 189, revenue: 37611, growth: 8.3 },
                  { rank: 3, name: 'Iced Coffee', orders: 298, revenue: 26522, growth: 15.2 },
                  { rank: 4, name: 'Caesar Salad', orders: 156, revenue: 27924, growth: -2.1 },
                  { rank: 5, name: 'Pasta Carbonara', orders: 145, revenue: 36105, growth: 10.8 },
                ].map((product) => (
                  <tr key={product.rank} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="py-3 px-4">
                      <div className="w-8 h-8 bg-primary-100 rounded-lg flex items-center justify-center text-primary-600 font-bold">
                        #{product.rank}
                      </div>
                    </td>
                    <td className="py-3 px-4 font-medium text-gray-900">{product.name}</td>
                    <td className="text-right py-3 px-4 text-gray-700">{product.orders}</td>
                    <td className="text-right py-3 px-4 font-semibold text-gray-900">₹{product.revenue.toLocaleString()}</td>
                    <td className="text-right py-3 px-4">
                      <span className={`font-medium ${product.growth >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                        {product.growth >= 0 ? '+' : ''}{product.growth}%
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
