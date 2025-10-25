'use client';

import { useState } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { Users, Clock, CheckCircle, XCircle, Coffee, Utensils, ShoppingBag } from 'lucide-react';

type OrderStatus = 'pending' | 'preparing' | 'ready' | 'served';
type OrderType = 'dine-in' | 'takeaway' | 'delivery';

interface Order {
  id: string;
  tableNumber?: string;
  orderType: OrderType;
  items: { name: string; quantity: number; notes?: string }[];
  status: OrderStatus;
  time: string;
  total: number;
}

export default function RestaurantPage() {
  const [selectedTable, setSelectedTable] = useState<string | null>(null);
  const [orders, setOrders] = useState<Order[]>([
    {
      id: 'ORD001',
      tableNumber: 'T1',
      orderType: 'dine-in',
      items: [
        { name: 'Margherita Pizza', quantity: 2 },
        { name: 'Caesar Salad', quantity: 1 },
        { name: 'Iced Coffee', quantity: 2, notes: 'Less ice' }
      ],
      status: 'preparing',
      time: '10 min ago',
      total: 897
    },
    {
      id: 'ORD002',
      tableNumber: 'T5',
      orderType: 'dine-in',
      items: [
        { name: 'Chicken Burger', quantity: 2 },
        { name: 'French Fries', quantity: 2 }
      ],
      status: 'ready',
      time: '5 min ago',
      total: 576
    },
    {
      id: 'ORD003',
      orderType: 'takeaway',
      items: [
        { name: 'Pasta Carbonara', quantity: 1 },
        { name: 'Garlic Bread', quantity: 1 }
      ],
      status: 'preparing',
      time: '8 min ago',
      total: 328
    },
    {
      id: 'ORD004',
      orderType: 'delivery',
      items: [
        { name: 'Supreme Pizza', quantity: 1 },
        { name: 'Chocolate Cake', quantity: 1 },
        { name: 'Coke', quantity: 2 }
      ],
      status: 'pending',
      time: '2 min ago',
      total: 648
    }
  ]);

  const tables = [
    { id: 'T1', number: 1, seats: 4, status: 'occupied', order: 'ORD001' },
    { id: 'T2', number: 2, seats: 2, status: 'available', order: null },
    { id: 'T3', number: 3, seats: 6, status: 'available', order: null },
    { id: 'T4', number: 4, seats: 4, status: 'reserved', order: null },
    { id: 'T5', number: 5, seats: 4, status: 'occupied', order: 'ORD002' },
    { id: 'T6', number: 6, seats: 8, status: 'available', order: null },
    { id: 'T7', number: 7, seats: 2, status: 'occupied', order: null },
    { id: 'T8', number: 8, seats: 4, status: 'available', order: null },
    { id: 'T9', number: 9, seats: 4, status: 'available', order: null },
    { id: 'T10', number: 10, seats: 6, status: 'reserved', order: null },
  ];

  const updateOrderStatus = (orderId: string, newStatus: OrderStatus) => {
    setOrders(orders.map(order =>
      order.id === orderId ? { ...order, status: newStatus } : order
    ));
  };

  const getStatusColor = (status: OrderStatus) => {
    switch (status) {
      case 'pending': return 'bg-yellow-100 text-yellow-700 border-yellow-300';
      case 'preparing': return 'bg-blue-100 text-blue-700 border-blue-300';
      case 'ready': return 'bg-green-100 text-green-700 border-green-300';
      case 'served': return 'bg-gray-100 text-gray-700 border-gray-300';
    }
  };

  const getTableColor = (status: string) => {
    switch (status) {
      case 'available': return 'bg-green-100 border-green-300 hover:bg-green-200';
      case 'occupied': return 'bg-red-100 border-red-300 hover:bg-red-200';
      case 'reserved': return 'bg-yellow-100 border-yellow-300 hover:bg-yellow-200';
      default: return 'bg-gray-100 border-gray-300';
    }
  };

  const getOrderTypeIcon = (type: OrderType) => {
    switch (type) {
      case 'dine-in': return <Utensils className="w-4 h-4" />;
      case 'takeaway': return <ShoppingBag className="w-4 h-4" />;
      case 'delivery': return <Coffee className="w-4 h-4" />;
    }
  };

  const stats = [
    { label: 'Active Tables', value: '3/10', icon: <Users className="w-5 h-5" /> },
    { label: 'Pending Orders', value: orders.filter(o => o.status === 'pending').length, icon: <Clock className="w-5 h-5" /> },
    { label: 'Preparing', value: orders.filter(o => o.status === 'preparing').length, icon: <Utensils className="w-5 h-5" /> },
    { label: 'Ready to Serve', value: orders.filter(o => o.status === 'ready').length, icon: <CheckCircle className="w-5 h-5" /> },
  ];

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Restaurant Management</h1>
          <p className="text-gray-600 mt-1">Manage tables, orders, and kitchen operations</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {stats.map((stat, index) => (
            <div key={index} className="card">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">{stat.label}</p>
                  <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                </div>
                <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center text-primary-600">
                  {stat.icon}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Table Layout */}
          <div className="card">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Table Layout</h2>
            <div className="grid grid-cols-5 gap-3">
              {tables.map((table) => (
                <button
                  key={table.id}
                  onClick={() => setSelectedTable(table.id)}
                  className={`aspect-square border-2 rounded-lg p-3 transition-all ${getTableColor(table.status)} ${
                    selectedTable === table.id ? 'ring-4 ring-primary-300' : ''
                  }`}
                >
                  <div className="flex flex-col items-center justify-center h-full">
                    <span className="text-2xl font-bold mb-1">{table.number}</span>
                    <span className="text-xs capitalize">{table.status}</span>
                    <span className="text-xs text-gray-600">{table.seats} seats</span>
                  </div>
                </button>
              ))}
            </div>

            {/* Legend */}
            <div className="mt-4 pt-4 border-t border-gray-200">
              <div className="flex flex-wrap gap-4 text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-green-100 border border-green-300 rounded" />
                  <span>Available</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-red-100 border border-red-300 rounded" />
                  <span>Occupied</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-yellow-100 border border-yellow-300 rounded" />
                  <span>Reserved</span>
                </div>
              </div>
            </div>
          </div>

          {/* Live Orders */}
          <div className="card">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Live Orders</h2>
            <div className="space-y-3 max-h-[500px] overflow-y-auto">
              {orders.map((order) => (
                <div key={order.id} className="border border-gray-200 rounded-lg p-4">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-bold text-gray-900">{order.id}</span>
                        {order.tableNumber && (
                          <span className="px-2 py-0.5 bg-gray-100 text-gray-700 rounded text-sm font-medium">
                            Table {order.tableNumber.replace('T', '')}
                          </span>
                        )}
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        {getOrderTypeIcon(order.orderType)}
                        <span className="capitalize">{order.orderType}</span>
                        <span>•</span>
                        <span>{order.time}</span>
                      </div>
                    </div>
                    <div className={`px-3 py-1 rounded-full text-sm font-medium border ${getStatusColor(order.status)}`}>
                      {order.status}
                    </div>
                  </div>

                  <div className="space-y-1 mb-3">
                    {order.items.map((item, index) => (
                      <div key={index} className="flex justify-between text-sm">
                        <span className="text-gray-700">
                          {item.quantity}x {item.name}
                          {item.notes && <span className="text-gray-500 italic"> ({item.notes})</span>}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-gray-200">
                    <span className="font-bold text-gray-900">₹{order.total}</span>
                    <div className="flex gap-2">
                      {order.status === 'pending' && (
                        <button
                          onClick={() => updateOrderStatus(order.id, 'preparing')}
                          className="px-3 py-1 bg-blue-600 hover:bg-blue-700 text-white text-sm rounded-lg transition"
                        >
                          Start Preparing
                        </button>
                      )}
                      {order.status === 'preparing' && (
                        <button
                          onClick={() => updateOrderStatus(order.id, 'ready')}
                          className="px-3 py-1 bg-green-600 hover:bg-green-700 text-white text-sm rounded-lg transition"
                        >
                          Mark Ready
                        </button>
                      )}
                      {order.status === 'ready' && (
                        <button
                          onClick={() => updateOrderStatus(order.id, 'served')}
                          className="px-3 py-1 bg-gray-600 hover:bg-gray-700 text-white text-sm rounded-lg transition"
                        >
                          Served
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Kitchen Display */}
        <div className="card">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Kitchen Display System (KDS)</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Pending */}
            <div>
              <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                <div className="w-3 h-3 bg-yellow-500 rounded-full" />
                Pending ({orders.filter(o => o.status === 'pending').length})
              </h3>
              <div className="space-y-2">
                {orders.filter(o => o.status === 'pending').map(order => (
                  <div key={order.id} className="bg-yellow-50 border border-yellow-200 rounded-lg p-3">
                    <div className="font-bold text-gray-900 mb-1">{order.id}</div>
                    {order.items.map((item, idx) => (
                      <div key={idx} className="text-sm text-gray-700">
                        {item.quantity}x {item.name}
                      </div>
                    ))}
                    <div className="text-xs text-gray-500 mt-2">{order.time}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Preparing */}
            <div>
              <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                <div className="w-3 h-3 bg-blue-500 rounded-full" />
                Preparing ({orders.filter(o => o.status === 'preparing').length})
              </h3>
              <div className="space-y-2">
                {orders.filter(o => o.status === 'preparing').map(order => (
                  <div key={order.id} className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                    <div className="font-bold text-gray-900 mb-1">{order.id}</div>
                    {order.items.map((item, idx) => (
                      <div key={idx} className="text-sm text-gray-700">
                        {item.quantity}x {item.name}
                      </div>
                    ))}
                    <div className="text-xs text-gray-500 mt-2">{order.time}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Ready */}
            <div>
              <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                <div className="w-3 h-3 bg-green-500 rounded-full" />
                Ready ({orders.filter(o => o.status === 'ready').length})
              </h3>
              <div className="space-y-2">
                {orders.filter(o => o.status === 'ready').map(order => (
                  <div key={order.id} className="bg-green-50 border border-green-200 rounded-lg p-3">
                    <div className="font-bold text-gray-900 mb-1">{order.id}</div>
                    {order.items.map((item, idx) => (
                      <div key={idx} className="text-sm text-gray-700">
                        {item.quantity}x {item.name}
                      </div>
                    ))}
                    <div className="text-xs text-gray-500 mt-2">{order.time}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
