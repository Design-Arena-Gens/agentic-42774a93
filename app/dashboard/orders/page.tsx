'use client';

import DashboardLayout from '@/components/DashboardLayout';
import { Eye, Download, Search, Filter } from 'lucide-react';

export default function OrdersPage() {
  const orders = [
    { id: 'ORD001', customer: 'John Smith', items: 4, total: 897, status: 'completed', date: '2025-10-25 14:30', type: 'Dine-in' },
    { id: 'ORD002', customer: 'Sarah Johnson', items: 2, total: 576, status: 'completed', date: '2025-10-25 14:15', type: 'Takeaway' },
    { id: 'ORD003', customer: 'Mike Wilson', items: 3, total: 328, status: 'preparing', date: '2025-10-25 14:45', type: 'Delivery' },
    { id: 'ORD004', customer: 'Emma Davis', items: 5, total: 648, status: 'pending', date: '2025-10-25 15:00', type: 'Dine-in' },
    { id: 'ORD005', customer: 'James Brown', items: 2, total: 456, status: 'completed', date: '2025-10-25 13:50', type: 'Takeaway' },
    { id: 'ORD006', customer: 'Lisa Anderson', items: 6, total: 1234, status: 'completed', date: '2025-10-25 13:30', type: 'Dine-in' },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-green-100 text-green-700';
      case 'preparing': return 'bg-blue-100 text-blue-700';
      case 'pending': return 'bg-yellow-100 text-yellow-700';
      case 'cancelled': return 'bg-red-100 text-red-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Orders</h1>
            <p className="text-gray-600 mt-1">View and manage all orders</p>
          </div>
          <button className="btn-primary mt-4 md:mt-0">
            <Download className="w-4 h-4 inline mr-2" />
            Export Orders
          </button>
        </div>

        <div className="card">
          <div className="flex flex-col md:flex-row gap-4 mb-6">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search by order ID or customer name..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
              />
            </div>
            <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
              <Filter className="w-4 h-4" />
              Filters
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Order ID</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Customer</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Type</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Items</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Total</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Status</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Date & Time</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Actions</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((order) => (
                  <tr key={order.id} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="py-3 px-4 font-medium text-gray-900">{order.id}</td>
                    <td className="py-3 px-4 text-gray-700">{order.customer}</td>
                    <td className="py-3 px-4 text-gray-700">{order.type}</td>
                    <td className="py-3 px-4 text-gray-700">{order.items} items</td>
                    <td className="py-3 px-4 font-semibold text-gray-900">₹{order.total}</td>
                    <td className="py-3 px-4">
                      <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(order.status)}`}>
                        {order.status}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-gray-700 text-sm">{order.date}</td>
                    <td className="py-3 px-4">
                      <button className="text-primary-600 hover:text-primary-700">
                        <Eye className="w-5 h-5" />
                      </button>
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
