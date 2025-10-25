'use client';

import DashboardLayout from '@/components/DashboardLayout';
import { Store, Bell, CreditCard, Users, Palette, Printer, Globe } from 'lucide-react';

export default function SettingsPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Settings</h1>
          <p className="text-gray-600 mt-1">Manage your account and application preferences</p>
        </div>

        <div className="grid gap-6">
          {/* Business Info */}
          <div className="card">
            <div className="flex items-center gap-3 mb-4">
              <Store className="w-6 h-6 text-primary-600" />
              <h3 className="text-lg font-bold text-gray-900">Business Information</h3>
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Business Name</label>
                <input type="text" defaultValue="My Restaurant" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Business Type</label>
                <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500">
                  <option>Restaurant</option>
                  <option>Retail Shop</option>
                  <option>Cafe</option>
                  <option>Other</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                <input type="email" defaultValue="contact@myrestaurant.com" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Phone</label>
                <input type="tel" defaultValue="+91 98765 43210" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500" />
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">Address</label>
                <textarea rows={2} defaultValue="123 Main Street, City, State 12345" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500" />
              </div>
            </div>
            <button className="btn-primary mt-4">Save Changes</button>
          </div>

          {/* Subscription */}
          <div className="card">
            <div className="flex items-center gap-3 mb-4">
              <CreditCard className="w-6 h-6 text-primary-600" />
              <h3 className="text-lg font-bold text-gray-900">Subscription & Billing</h3>
            </div>
            <div className="bg-gradient-to-r from-primary-500 to-purple-600 rounded-lg p-6 text-white mb-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm opacity-90 mb-1">Current Plan</p>
                  <p className="text-2xl font-bold">Professional</p>
                  <p className="text-sm opacity-90 mt-2">₹2,999 / month</p>
                </div>
                <button className="bg-white text-primary-600 hover:bg-gray-100 font-semibold py-2 px-4 rounded-lg transition">
                  Upgrade
                </button>
              </div>
            </div>
            <div className="grid md:grid-cols-3 gap-4">
              <div>
                <p className="text-sm text-gray-600">Next Billing Date</p>
                <p className="font-semibold text-gray-900">Nov 25, 2025</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Payment Method</p>
                <p className="font-semibold text-gray-900">Card •••• 4242</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Status</p>
                <span className="inline-block px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-medium">Active</span>
              </div>
            </div>
          </div>

          {/* Notifications */}
          <div className="card">
            <div className="flex items-center gap-3 mb-4">
              <Bell className="w-6 h-6 text-primary-600" />
              <h3 className="text-lg font-bold text-gray-900">Notifications</h3>
            </div>
            <div className="space-y-3">
              {[
                { label: 'Low stock alerts', checked: true },
                { label: 'New order notifications', checked: true },
                { label: 'Daily sales summary', checked: true },
                { label: 'Marketing campaign updates', checked: false },
                { label: 'Customer feedback', checked: true },
              ].map((item, index) => (
                <label key={index} className="flex items-center gap-3 cursor-pointer">
                  <input type="checkbox" defaultChecked={item.checked} className="w-5 h-5 text-primary-600 rounded focus:ring-2 focus:ring-primary-500" />
                  <span className="text-gray-700">{item.label}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Receipt Settings */}
          <div className="card">
            <div className="flex items-center gap-3 mb-4">
              <Printer className="w-6 h-6 text-primary-600" />
              <h3 className="text-lg font-bold text-gray-900">Receipt & Printing</h3>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Receipt Header</label>
                <input type="text" defaultValue="Thank you for dining with us!" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Receipt Footer</label>
                <input type="text" defaultValue="Visit us again!" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500" />
              </div>
              <div>
                <label className="flex items-center gap-3 cursor-pointer">
                  <input type="checkbox" defaultChecked className="w-5 h-5 text-primary-600 rounded focus:ring-2 focus:ring-primary-500" />
                  <span className="text-gray-700">Include QR code on receipt</span>
                </label>
              </div>
              <div>
                <label className="flex items-center gap-3 cursor-pointer">
                  <input type="checkbox" defaultChecked className="w-5 h-5 text-primary-600 rounded focus:ring-2 focus:ring-primary-500" />
                  <span className="text-gray-700">Print kitchen copy automatically</span>
                </label>
              </div>
            </div>
            <button className="btn-primary mt-4">Save Changes</button>
          </div>

          {/* Users & Roles */}
          <div className="card">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <Users className="w-6 h-6 text-primary-600" />
                <h3 className="text-lg font-bold text-gray-900">Users & Roles</h3>
              </div>
              <button className="btn-primary text-sm">Add User</button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Name</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Email</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Role</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { name: 'John Doe', email: 'john@example.com', role: 'Admin', status: 'Active' },
                    { name: 'Jane Smith', email: 'jane@example.com', role: 'Manager', status: 'Active' },
                    { name: 'Mike Johnson', email: 'mike@example.com', role: 'Staff', status: 'Active' },
                  ].map((user, index) => (
                    <tr key={index} className="border-b border-gray-100">
                      <td className="py-3 px-4 font-medium text-gray-900">{user.name}</td>
                      <td className="py-3 px-4 text-gray-700">{user.email}</td>
                      <td className="py-3 px-4 text-gray-700">{user.role}</td>
                      <td className="py-3 px-4">
                        <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-medium">
                          {user.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
