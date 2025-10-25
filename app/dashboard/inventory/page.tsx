'use client';

import DashboardLayout from '@/components/DashboardLayout';
import { AlertTriangle, TrendingDown, Package } from 'lucide-react';

export default function InventoryPage() {
  const inventory = [
    { id: 1, name: 'Mozzarella Cheese', current: 12, unit: 'kg', min: 20, max: 50, status: 'low', supplier: 'Dairy Co.' },
    { id: 2, name: 'Tomato Sauce', current: 8, unit: 'L', min: 15, max: 40, status: 'critical', supplier: 'Fresh Foods' },
    { id: 3, name: 'Pizza Dough', current: 15, unit: 'units', min: 10, max: 40, status: 'low', supplier: 'Bakery Plus' },
    { id: 4, name: 'Chicken Breast', current: 35, unit: 'kg', min: 20, max: 60, status: 'good', supplier: 'Meat Market' },
    { id: 5, name: 'Lettuce', current: 18, unit: 'kg', min: 15, max: 30, status: 'good', supplier: 'Fresh Farms' },
    { id: 6, name: 'Coffee Beans', current: 25, unit: 'kg', min: 10, max: 50, status: 'good', supplier: 'Coffee World' },
    { id: 7, name: 'Milk', current: 45, unit: 'L', min: 30, max: 80, status: 'good', supplier: 'Dairy Co.' },
    { id: 8, name: 'Chocolate', current: 8, unit: 'kg', min: 12, max: 30, status: 'low', supplier: 'Sweet Supplies' },
  ];

  const getStatusInfo = (status: string) => {
    switch (status) {
      case 'critical':
        return { color: 'bg-red-100 text-red-700', text: 'Critical', icon: <AlertTriangle className="w-4 h-4" /> };
      case 'low':
        return { color: 'bg-yellow-100 text-yellow-700', text: 'Low Stock', icon: <TrendingDown className="w-4 h-4" /> };
      case 'good':
        return { color: 'bg-green-100 text-green-700', text: 'Good', icon: <Package className="w-4 h-4" /> };
      default:
        return { color: 'bg-gray-100 text-gray-700', text: 'Unknown', icon: null };
    }
  };

  const criticalItems = inventory.filter(item => item.status === 'critical').length;
  const lowStockItems = inventory.filter(item => item.status === 'low').length;

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Inventory Management</h1>
          <p className="text-gray-600 mt-1">Track and manage your stock levels</p>
        </div>

        {/* Alerts */}
        {(criticalItems > 0 || lowStockItems > 0) && (
          <div className="space-y-3">
            {criticalItems > 0 && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                <div className="flex items-start gap-3">
                  <AlertTriangle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-semibold text-red-900">Critical Stock Alert</h3>
                    <p className="text-red-700 text-sm mt-1">
                      {criticalItems} item{criticalItems > 1 ? 's' : ''} critically low. Immediate restocking required!
                    </p>
                  </div>
                </div>
              </div>
            )}
            {lowStockItems > 0 && (
              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                <div className="flex items-start gap-3">
                  <TrendingDown className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-semibold text-yellow-900">Low Stock Warning</h3>
                    <p className="text-yellow-700 text-sm mt-1">
                      {lowStockItems} item{lowStockItems > 1 ? 's' : ''} below minimum level. Consider restocking soon.
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        <div className="card">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Item Name</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Current Stock</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Min Level</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Max Level</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Status</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Supplier</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Actions</th>
                </tr>
              </thead>
              <tbody>
                {inventory.map((item) => {
                  const statusInfo = getStatusInfo(item.status);
                  const percentage = (item.current / item.max) * 100;

                  return (
                    <tr key={item.id} className="border-b border-gray-100 hover:bg-gray-50">
                      <td className="py-3 px-4 font-medium text-gray-900">{item.name}</td>
                      <td className="py-3 px-4">
                        <div>
                          <span className="font-semibold text-gray-900">{item.current} {item.unit}</span>
                          <div className="w-32 h-2 bg-gray-200 rounded-full mt-1">
                            <div
                              className={`h-full rounded-full ${
                                percentage < 30 ? 'bg-red-500' : percentage < 50 ? 'bg-yellow-500' : 'bg-green-500'
                              }`}
                              style={{ width: `${Math.min(percentage, 100)}%` }}
                            />
                          </div>
                        </div>
                      </td>
                      <td className="py-3 px-4 text-gray-700">{item.min} {item.unit}</td>
                      <td className="py-3 px-4 text-gray-700">{item.max} {item.unit}</td>
                      <td className="py-3 px-4">
                        <span className={`px-3 py-1 rounded-full text-sm font-medium flex items-center gap-1 w-fit ${statusInfo.color}`}>
                          {statusInfo.icon}
                          {statusInfo.text}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-gray-700">{item.supplier}</td>
                      <td className="py-3 px-4">
                        <button className="btn-primary text-sm py-1 px-3">
                          Reorder
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
