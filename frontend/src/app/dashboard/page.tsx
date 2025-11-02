'use client';

import { useAuthStore } from '@/store/authStore';
import Link from 'next/link';
import {
  ChatBubbleLeftRightIcon,
  UsersIcon,
  ClipboardDocumentCheckIcon,
  DocumentTextIcon,
} from '@heroicons/react/24/outline';

export default function DashboardPage() {
  const user = useAuthStore((state) => state.user);

  const stats = [
    { name: 'Active Chats', value: '12', icon: ChatBubbleLeftRightIcon, href: '/dashboard/chat' },
    { name: 'Active Vendors', value: '48', icon: UsersIcon, href: '/dashboard/vendors' },
    { name: 'Pending Approvals', value: '5', icon: ClipboardDocumentCheckIcon, href: '/dashboard/approvals' },
    { name: 'Documents', value: '127', icon: DocumentTextIcon, href: '/dashboard/files' },
  ];

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">
          Welcome back, {user?.firstName}!
        </h1>
        <p className="mt-2 text-gray-600">
          Here's what's happening with your procurement today.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Link
            key={stat.name}
            href={stat.href}
            className="overflow-hidden rounded-lg bg-white shadow hover:shadow-lg transition-shadow"
          >
            <div className="p-6">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <stat.icon className="h-8 w-8 text-primary-600" />
                </div>
                <div className="ml-5 w-0 flex-1">
                  <dl>
                    <dt className="truncate text-sm font-medium text-gray-500">
                      {stat.name}
                    </dt>
                    <dd className="text-3xl font-semibold text-gray-900">
                      {stat.value}
                    </dd>
                  </dl>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>

      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="rounded-lg bg-white p-6 shadow">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">
            Recent Activity
          </h2>
          <div className="space-y-4">
            <div className="flex items-center text-sm">
              <div className="h-2 w-2 rounded-full bg-green-500 mr-3"></div>
              <p className="text-gray-600">
                <span className="font-medium">John Doe</span> approved vendor onboarding
              </p>
              <span className="ml-auto text-xs text-gray-400">2 hours ago</span>
            </div>
            <div className="flex items-center text-sm">
              <div className="h-2 w-2 rounded-full bg-blue-500 mr-3"></div>
              <p className="text-gray-600">
                <span className="font-medium">Jane Smith</span> sent a new message
              </p>
              <span className="ml-auto text-xs text-gray-400">4 hours ago</span>
            </div>
            <div className="flex items-center text-sm">
              <div className="h-2 w-2 rounded-full bg-yellow-500 mr-3"></div>
              <p className="text-gray-600">
                <span className="font-medium">Vendor XYZ</span> submitted compliance docs
              </p>
              <span className="ml-auto text-xs text-gray-400">1 day ago</span>
            </div>
          </div>
        </div>

        <div className="rounded-lg bg-white p-6 shadow">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">
            Quick Actions
          </h2>
          <div className="space-y-3">
            <Link
              href="/dashboard/chat"
              className="block w-full rounded-lg border border-gray-300 px-4 py-3 text-center font-medium text-gray-700 hover:bg-gray-50"
            >
              Start New Chat
            </Link>
            <Link
              href="/dashboard/vendors"
              className="block w-full rounded-lg border border-gray-300 px-4 py-3 text-center font-medium text-gray-700 hover:bg-gray-50"
            >
              Add Vendor
            </Link>
            <Link
              href="/dashboard/approvals"
              className="block w-full rounded-lg border border-gray-300 px-4 py-3 text-center font-medium text-gray-700 hover:bg-gray-50"
            >
              Create Approval
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

