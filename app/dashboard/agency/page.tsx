'use client';

import React, { useEffect, useState } from 'react';
import { useUser } from '@/components/providers';
import Link from 'next/link';
import { getBillboardsByOwner } from '@/api/billboards';
import { Billboard } from '@/types/billboard';
import {
  MapIcon,
  UsersIcon,
  ChartBarIcon,
  PlusIcon
} from '@heroicons/react/24/outline';

export default function AgencyDashboardHome() {
  const { user } = useUser();
  const [boards, setBoards] = useState<Billboard[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      if (user?._id) {
        try {
          const data = await getBillboardsByOwner(user._id, 'agency');
          setBoards(data);
        } catch (error) {
          console.error('Error fetching agency boards:', error);
        } finally {
          setLoading(false);
        }
      }
    };

    fetchStats();
  }, [user]);

  const stats = [
    { name: 'Total Billboards', value: boards.length, icon: MapIcon, color: 'bg-blue-500' },
    { name: 'Total Views', value: boards.reduce((acc, b) => acc + (b?.views || 0), 0), icon: ChartBarIcon, color: 'bg-green-500' },
    { name: 'Active Ads', value: boards.reduce((acc, b) => acc + (b.advertisement_data?.length || 0), 0), icon: UsersIcon, color: 'bg-purple-500' },
  ];

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <div className="bg-white rounded-lg shadow-sm p-6 border-l-4 border-[#3874ff]">
        <h1 className="text-2xl font-bold text-gray-900">
          Welcome back, {user?.company_name || user?.first_name}!
        </h1>
        <p className="text-gray-600 mt-1">
          Here's what's happening with your billboards today.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((stat) => (
          <div key={stat.name} className="bg-white rounded-lg shadow-sm p-6 flex items-center">
            <div className={`p-3 rounded-full ${stat.color} bg-opacity-10 mr-4`}>
              <stat.icon className={`h-6 w-6 ${stat.color.replace('bg-', 'text-')}`} />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-500">{stat.name}</p>
              <p className="text-2xl font-semibold text-gray-900">
                {loading ? '...' : stat.value}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Link
            href="/dashboard/agency/boards/new"
            className="flex items-center justify-center gap-2 p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-[#3874ff] hover:text-[#3874ff] transition-colors group"
          >
            <PlusIcon className="h-5 w-5 text-gray-400 group-hover:text-[#3874ff]" />
            <span className="font-medium text-gray-600 group-hover:text-[#3874ff]">Add New Billboard</span>
          </Link>
          <Link
            href="/dashboard/agency/boards"
            className="flex items-center justify-center gap-2 p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
          >
            <MapIcon className="h-5 w-5 text-gray-500" />
            <span className="font-medium text-gray-700">Manage Boards</span>
          </Link>
          <Link
            href="/dashboard/agency/users"
            className="flex items-center justify-center gap-2 p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
          >
            <UsersIcon className="h-5 w-5 text-gray-500" />
            <span className="font-medium text-gray-700">Manage Users</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
