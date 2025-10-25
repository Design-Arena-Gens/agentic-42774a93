'use client';

import DashboardLayout from '@/components/DashboardLayout';
import { MessageSquare, Users, TrendingUp, Plus, Send } from 'lucide-react';

export default function MarketingPage() {
  const campaigns = [
    { id: 1, name: 'Weekend Special Offer', type: 'WhatsApp', status: 'active', sent: 1284, opened: 892, clicked: 456, converted: 234, date: '2025-10-24' },
    { id: 2, name: 'Birthday Wishes Campaign', type: 'SMS', status: 'scheduled', sent: 0, opened: 0, clicked: 0, converted: 0, date: '2025-10-26' },
    { id: 3, name: 'New Menu Launch', type: 'WhatsApp', status: 'completed', sent: 2456, opened: 1823, clicked: 987, converted: 543, date: '2025-10-20' },
    { id: 4, name: 'Loyalty Rewards', type: 'Email', status: 'active', sent: 567, opened: 234, clicked: 123, converted: 67, date: '2025-10-23' },
  ];

  const segments = [
    { name: 'VIP Customers', count: 124, description: 'High-value customers', color: 'bg-purple-100 text-purple-700' },
    { name: 'Loyal Customers', count: 456, description: '10+ orders', color: 'bg-green-100 text-green-700' },
    { name: 'New Customers', count: 234, description: '< 3 orders', color: 'bg-blue-100 text-blue-700' },
    { name: 'Inactive', count: 189, description: '30+ days no visit', color: 'bg-red-100 text-red-700' },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-700';
      case 'scheduled': return 'bg-blue-100 text-blue-700';
      case 'completed': return 'bg-gray-100 text-gray-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Marketing & CRM</h1>
            <p className="text-gray-600 mt-1">Engage customers with targeted campaigns</p>
          </div>
          <button className="btn-primary mt-4 md:mt-0">
            <Plus className="w-4 h-4 inline mr-2" />
            New Campaign
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Total Customers</p>
                <p className="text-2xl font-bold text-gray-900">1,284</p>
                <p className="text-sm text-green-600 mt-1">+48 this week</p>
              </div>
              <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center">
                <Users className="w-6 h-6 text-primary-600" />
              </div>
            </div>
          </div>
          <div className="card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Campaigns Sent</p>
                <p className="text-2xl font-bold text-gray-900">4,307</p>
                <p className="text-sm text-gray-600 mt-1">This month</p>
              </div>
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <Send className="w-6 h-6 text-blue-600" />
              </div>
            </div>
          </div>
          <div className="card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Open Rate</p>
                <p className="text-2xl font-bold text-gray-900">68.5%</p>
                <p className="text-sm text-green-600 mt-1">Above average</p>
              </div>
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                <MessageSquare className="w-6 h-6 text-green-600" />
              </div>
            </div>
          </div>
          <div className="card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Conversion Rate</p>
                <p className="text-2xl font-bold text-gray-900">19.7%</p>
                <p className="text-sm text-green-600 mt-1">+3.2% increase</p>
              </div>
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-purple-600" />
              </div>
            </div>
          </div>
        </div>

        {/* Customer Segments */}
        <div className="card">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Customer Segments</h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {segments.map((segment, index) => (
              <div key={index} className="p-4 border border-gray-200 rounded-lg hover:shadow-md transition">
                <div className={`inline-block px-3 py-1 rounded-full text-sm font-medium mb-2 ${segment.color}`}>
                  {segment.name}
                </div>
                <p className="text-3xl font-bold text-gray-900 mb-1">{segment.count}</p>
                <p className="text-sm text-gray-600">{segment.description}</p>
                <button className="mt-3 text-sm text-primary-600 hover:text-primary-700 font-medium">
                  Send Campaign →
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Campaigns */}
        <div className="card">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Recent Campaigns</h3>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Campaign Name</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Type</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Status</th>
                  <th className="text-right py-3 px-4 text-sm font-semibold text-gray-700">Sent</th>
                  <th className="text-right py-3 px-4 text-sm font-semibold text-gray-700">Opened</th>
                  <th className="text-right py-3 px-4 text-sm font-semibold text-gray-700">Clicked</th>
                  <th className="text-right py-3 px-4 text-sm font-semibold text-gray-700">Converted</th>
                  <th className="text-right py-3 px-4 text-sm font-semibold text-gray-700">Date</th>
                </tr>
              </thead>
              <tbody>
                {campaigns.map((campaign) => {
                  const openRate = campaign.sent > 0 ? ((campaign.opened / campaign.sent) * 100).toFixed(1) : '0.0';
                  const conversionRate = campaign.sent > 0 ? ((campaign.converted / campaign.sent) * 100).toFixed(1) : '0.0';

                  return (
                    <tr key={campaign.id} className="border-b border-gray-100 hover:bg-gray-50">
                      <td className="py-3 px-4 font-medium text-gray-900">{campaign.name}</td>
                      <td className="py-3 px-4">
                        <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">
                          {campaign.type}
                        </span>
                      </td>
                      <td className="py-3 px-4">
                        <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(campaign.status)}`}>
                          {campaign.status}
                        </span>
                      </td>
                      <td className="text-right py-3 px-4 text-gray-700">{campaign.sent}</td>
                      <td className="text-right py-3 px-4 text-gray-700">
                        {campaign.opened}
                        <span className="text-xs text-gray-500 ml-1">({openRate}%)</span>
                      </td>
                      <td className="text-right py-3 px-4 text-gray-700">{campaign.clicked}</td>
                      <td className="text-right py-3 px-4">
                        <span className="font-semibold text-green-600">
                          {campaign.converted}
                          <span className="text-xs ml-1">({conversionRate}%)</span>
                        </span>
                      </td>
                      <td className="text-right py-3 px-4 text-gray-700 text-sm">{campaign.date}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Campaign Ideas */}
        <div className="card bg-gradient-to-r from-primary-500 to-purple-600 text-white">
          <h3 className="text-xl font-bold mb-4">AI-Powered Campaign Suggestions</h3>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="bg-white/10 backdrop-blur rounded-lg p-4">
              <h4 className="font-semibold mb-2">🎂 Birthday Campaign</h4>
              <p className="text-sm opacity-90 mb-3">45 customers have birthdays in the next 7 days. Send personalized offers!</p>
              <button className="bg-white text-primary-600 hover:bg-gray-100 font-semibold py-2 px-4 rounded-lg transition text-sm">
                Create Campaign
              </button>
            </div>
            <div className="bg-white/10 backdrop-blur rounded-lg p-4">
              <h4 className="font-semibold mb-2">🔄 Win-Back Campaign</h4>
              <p className="text-sm opacity-90 mb-3">189 customers inactive for 30+ days. Re-engage with special 20% off!</p>
              <button className="bg-white text-primary-600 hover:bg-gray-100 font-semibold py-2 px-4 rounded-lg transition text-sm">
                Create Campaign
              </button>
            </div>
            <div className="bg-white/10 backdrop-blur rounded-lg p-4">
              <h4 className="font-semibold mb-2">⭐ VIP Exclusive</h4>
              <p className="text-sm opacity-90 mb-3">Reward your 124 VIP customers with exclusive early access to new menu items.</p>
              <button className="bg-white text-primary-600 hover:bg-gray-100 font-semibold py-2 px-4 rounded-lg transition text-sm">
                Create Campaign
              </button>
            </div>
            <div className="bg-white/10 backdrop-blur rounded-lg p-4">
              <h4 className="font-semibold mb-2">🎉 Festival Special</h4>
              <p className="text-sm opacity-90 mb-3">Diwali approaching! Create festive combo offers for all customers.</p>
              <button className="bg-white text-primary-600 hover:bg-gray-100 font-semibold py-2 px-4 rounded-lg transition text-sm">
                Create Campaign
              </button>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
