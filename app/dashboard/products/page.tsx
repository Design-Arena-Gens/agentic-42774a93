'use client';

import DashboardLayout from '@/components/DashboardLayout';
import { Plus, Edit, Trash2, Search } from 'lucide-react';

export default function ProductsPage() {
  const products = [
    { id: 1, name: 'Margherita Pizza', category: 'Food', price: 299, cost: 120, stock: 45, status: 'active' },
    { id: 2, name: 'Chicken Burger', category: 'Food', price: 199, cost: 90, stock: 32, status: 'active' },
    { id: 3, name: 'Caesar Salad', category: 'Food', price: 179, cost: 70, stock: 28, status: 'active' },
    { id: 4, name: 'Pasta Carbonara', category: 'Food', price: 249, cost: 95, stock: 38, status: 'active' },
    { id: 5, name: 'Iced Coffee', category: 'Beverages', price: 89, cost: 25, stock: 120, status: 'active' },
    { id: 6, name: 'Mango Smoothie', category: 'Beverages', price: 129, cost: 45, stock: 85, status: 'active' },
    { id: 7, name: 'Chocolate Cake', category: 'Desserts', price: 149, cost: 60, stock: 24, status: 'active' },
    { id: 8, name: 'Ice Cream Sundae', category: 'Desserts', price: 119, cost: 48, stock: 42, status: 'active' },
  ];

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Products</h1>
            <p className="text-gray-600 mt-1">Manage your product catalog</p>
          </div>
          <button className="btn-primary mt-4 md:mt-0">
            <Plus className="w-4 h-4 inline mr-2" />
            Add Product
          </button>
        </div>

        <div className="card">
          <div className="mb-6">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search products..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
              />
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Product Name</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Category</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Price</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Cost</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Margin</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Stock</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Status</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Actions</th>
                </tr>
              </thead>
              <tbody>
                {products.map((product) => {
                  const margin = ((product.price - product.cost) / product.price * 100).toFixed(1);
                  return (
                    <tr key={product.id} className="border-b border-gray-100 hover:bg-gray-50">
                      <td className="py-3 px-4 font-medium text-gray-900">{product.name}</td>
                      <td className="py-3 px-4 text-gray-700">{product.category}</td>
                      <td className="py-3 px-4 font-semibold text-gray-900">₹{product.price}</td>
                      <td className="py-3 px-4 text-gray-700">₹{product.cost}</td>
                      <td className="py-3 px-4">
                        <span className="px-2 py-1 bg-green-100 text-green-700 rounded text-sm font-medium">
                          {margin}%
                        </span>
                      </td>
                      <td className="py-3 px-4 text-gray-700">{product.stock}</td>
                      <td className="py-3 px-4">
                        <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-medium">
                          {product.status}
                        </span>
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex gap-2">
                          <button className="text-primary-600 hover:text-primary-700">
                            <Edit className="w-5 h-5" />
                          </button>
                          <button className="text-red-600 hover:text-red-700">
                            <Trash2 className="w-5 h-5" />
                          </button>
                        </div>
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
