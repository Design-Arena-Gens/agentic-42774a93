'use client';

import DashboardLayout from '@/components/DashboardLayout';
import { MessageSquare, Send, Search, Filter } from 'lucide-react';

export default function MessagesPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Messages & Communication</h1>
          <p className="text-gray-600 mt-1">WhatsApp Cloud API integration for customer communication</p>
        </div>

        <div className="card text-center py-12">
          <MessageSquare className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-gray-900 mb-2">WhatsApp Integration</h3>
          <p className="text-gray-600 mb-6">Connect your WhatsApp Business account to start messaging customers</p>
          <button className="btn-primary">
            Connect WhatsApp Business
          </button>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <div className="card">
            <h4 className="font-semibold text-gray-900 mb-2">Auto Messages</h4>
            <p className="text-sm text-gray-600">Send order confirmations, delivery updates automatically</p>
          </div>
          <div className="card">
            <h4 className="font-semibold text-gray-900 mb-2">Bulk Campaigns</h4>
            <p className="text-sm text-gray-600">Schedule promotional messages to customer segments</p>
          </div>
          <div className="card">
            <h4 className="font-semibold text-gray-900 mb-2">Feedback Collection</h4>
            <p className="text-sm text-gray-600">Auto-request feedback after order completion</p>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
