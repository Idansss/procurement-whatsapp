'use client';

import { useState, useEffect } from 'react';
import { CheckCircleIcon, XCircleIcon } from '@heroicons/react/24/solid';
import api from '@/lib/api';
import { format } from 'date-fns';

export default function ApprovalsPage() {
  const [approvals, setApprovals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<'all' | 'pending' | 'approved' | 'rejected'>('all');

  useEffect(() => {
    loadApprovals();
  }, [filter]);

  const loadApprovals = async () => {
    try {
      const params = filter !== 'all' ? { status: filter.toUpperCase() } : {};
      const response = await api.get('/approvals', { params });
      setApprovals(response.data.data);
    } catch (error) {
      console.error('Error loading approvals:', error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status: string) => {
    const colors: Record<string, string> = {
      PENDING: 'bg-yellow-100 text-yellow-800',
      APPROVED: 'bg-green-100 text-green-800',
      REJECTED: 'bg-red-100 text-red-800',
      CANCELLED: 'bg-gray-100 text-gray-800',
    };
    return colors[status] || 'bg-gray-100 text-gray-800';
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Approvals</h1>
        <div className="flex space-x-2">
          {['all', 'pending', 'approved', 'rejected'].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f as any)}
              className={`rounded-lg px-4 py-2 text-sm font-medium capitalize ${
                filter === f
                  ? 'bg-primary-600 text-white'
                  : 'bg-white text-gray-700 hover:bg-gray-50'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="text-center py-12">Loading approvals...</div>
      ) : (
        <div className="space-y-4">
          {approvals.map((approval: any) => (
            <div key={approval.id} className="bg-white rounded-lg shadow p-6">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-3">
                    <h3 className="text-lg font-semibold text-gray-900">
                      {approval.title}
                    </h3>
                    <span
                      className={`inline-flex rounded-full px-2 py-1 text-xs font-semibold ${getStatusColor(
                        approval.status
                      )}`}
                    >
                      {approval.status}
                    </span>
                  </div>
                  <p className="mt-2 text-sm text-gray-600">
                    {approval.description}
                  </p>
                  <div className="mt-4 flex items-center space-x-6 text-sm text-gray-500">
                    <span>Type: {approval.type.replace('_', ' ')}</span>
                    <span>Requested by: {approval.requesterName}</span>
                    <span>
                      Created: {format(new Date(approval.createdAt), 'MMM d, yyyy')}
                    </span>
                    {approval.amount && (
                      <span>
                        Amount: {approval.currency} {approval.amount}
                      </span>
                    )}
                  </div>
                </div>

                {approval.status === 'PENDING' && (
                  <div className="ml-4 flex space-x-2">
                    <button className="flex items-center rounded-lg bg-green-600 px-4 py-2 text-white hover:bg-green-700">
                      <CheckCircleIcon className="mr-2 h-5 w-5" />
                      Approve
                    </button>
                    <button className="flex items-center rounded-lg bg-red-600 px-4 py-2 text-white hover:bg-red-700">
                      <XCircleIcon className="mr-2 h-5 w-5" />
                      Reject
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

