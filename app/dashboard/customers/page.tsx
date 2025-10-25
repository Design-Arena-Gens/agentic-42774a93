'use client';

import DashboardLayout from '@/components/DashboardLayout';
import { Search, Star, MessageSquare, Gift } from 'lucide-react';

export default function CustomersPage() {
  const customers = [
    { id: 1, name: 'John Smith', email: 'john@example.com', phone: '+91 98765 43210', orders: 24, spent: 12450, lastVisit: '2 days ago', segment: 'VIP', loyalty: 1200 },
    { id: 2, name: 'Sarah Johnson', email: 'sarah@example.com', phone: '+91 98765 43211', orders: 18, spent: 8900, lastVisit: '5 days ago', segment: 'Loyal', loyalty: 890 },
    { id: 3, name: 'Mike Wilson', email: 'mike@example.com', phone: '+91 98765 43212', orders: 3, spent: 1200, lastVisit: '1 day ago', segment: 'New', loyalty: 120 },
    { id: 4, name: 'Emma Davis', email: 'emma@example.com', phone: '+91 98765 43213', orders: 32, spent: 18700, lastVisit: '1 day ago', segment: 'VIP', loyalty: 1870 },
    { id: 5, name: 'James Brown', email: 'james@example.com', phone: '+91 98765 43214', orders: 12, spent: 5600, lastVisit: '45 days ago', segment: 'At Risk', loyalty: 560 },
    { id: 6, name: 'Lisa Anderson', email: 'lisa@example.com', phone: '+91 98765 43215', orders: 15, spent: 7200, lastVisit: '3 days ago', segment: 'Loyal', loyalty: 720 },
  ];

  const getSegmentColor = (segment: string) => {
    switch (segment) {
      case 'VIP': return 'bg-purple-100 text-purple-700';
      case 'Loyal': return 'bg-green-100 text-green-700';
      case 'New': return 'bg-blue-100 text-blue-700';
      case 'At Risk': return 'bg-red-100 text-red-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Customers</h1>
            <p className="text-gray-600 mt-1">Manage your customer relationships</p>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="card">
            <p className="text-sm text-gray-600 mb-1">Total Customers</p>
            <p className="text-2xl font-bold text-gray-900">1,284</p>
            <p className="text-sm text-green-600 mt-1">+48 this week</p>
          </div>
          <div className="card">
            <p className="text-sm text-gray-600 mb-1">VIP Customers</p>
            <p className="text-2xl font-bold text-gray-900">124</p>
            <p className="text-sm text-purple-600 mt-1">Top spenders</p>
          </div>
          <div className="card">
            <p className="text-sm text-gray-600 mb-1">Avg. Order Value</p>
            <p className="text-2xl font-bold text-gray-900">₹542</p>
            <p className="text-sm text-green-600 mt-1">+12% vs last month</p>
          </div>
          <div className="card">
            <p className="text-sm text-gray-600 mb-1">Retention Rate</p>
            <p className="text-2xl font-bold text-gray-900">78%</p>
            <p className="text-sm text-green-600 mt-1">Above average</p>
          </div>
        </div>

        <div className="card">
          <div className="mb-6">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search customers..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
              />
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Customer</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Contact</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Orders</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Total Spent</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Loyalty Points</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Last Visit</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Segment</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Actions</th>
                </tr>
              </thead>
              <tbody>
                {customers.map((customer) => (
                  <tr key={customer.id} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="py-3 px-4">
                      <div>
                        <div className="font-medium text-gray-900">{customer.name}</div>
                        <div className="text-sm text-gray-500">{customer.email}</div>
                      </div>
                    </td>
                    <td className="py-3 px-4 text-gray-700 text-sm">{customer.phone}</td>
                    <td className="py-3 px-4 font-semibold text-gray-900">{customer.orders}</td>
                    <td className="py-3 px-4 font-semibold text-gray-900">₹{customer.spent.toLocaleString()}</td>
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-1 text-yellow-600">
                        <Star className="w-4 h-4 fill-current" />
                        <span className="font-medium">{customer.loyalty}</span>
                      </div>
                    </td>
                    <td className="py-3 px-4 text-gray-700 text-sm">{customer.lastVisit}</td>
                    <td className="py-3 px-4">
                      <span className={`px-3 py-1 rounded-full text-sm font-medium ${getSegmentColor(customer.segment)}`}>
                        {customer.segment}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex gap-2">
                        <button className="text-primary-600 hover:text-primary-700" title="Send Message">
                          <MessageSquare className="w-5 h-5" />
                        </button>
                        <button className="text-purple-600 hover:text-purple-700" title="Send Offer">
                          <Gift className="w-5 h-5" />
                        </button>
                      </div>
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
