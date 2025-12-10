'use client';

import React, { useState, useEffect } from 'react';
import BoardCard from '@/components/billboards/board-card';
import { Billboard } from '@/types/billboard';
import { useUser } from '@/components/providers';
import Link from 'next/link';
import { toggleSavedBillboard } from '@/api/billboards';

export default function ClientDashboardHome() {
  const { user, refreshUser } = useUser();
  const [savedBillboards, setSavedBillboards] = useState<Billboard[]>([]);
  const [removing, setRemoving] = useState<string | null>(null);

  useEffect(() => {
    if (user?.saved_billboards) {
      // Filter out any strings if mixed, or cast if all objects
      const boards = user.saved_billboards.filter((b): b is Billboard => typeof b !== 'string');
      setSavedBillboards(boards);
    }
  }, [user]);

  const removeBillboard = async (id: string) => {
    if (!user) return;
    setRemoving(id);
    try {
      await toggleSavedBillboard(user._id, id);
      await refreshUser();
    } catch (error) {
      console.error('Error removing billboard:', error);
      alert('Failed to remove billboard');
    } finally {
      setRemoving(null);
    }
  };

  return (
    <div className="space-y-6">
      {/* Banner */}
      <div className="relative overflow-hidden rounded-xl bg-[#3874ff] text-white shadow-md">
        <div className="absolute inset-0 opacity-20 bg-[url('/boardad.jpg')] bg-cover bg-center" />
        <div className="relative p-8 md:p-12">
          <h2 className="text-2xl md:text-3xl font-bold mb-2">
            Welcome back, {user?.first_name || user?.company_name || 'User'}!
          </h2>
          <p className="text-blue-100 max-w-xl mb-6">
            We are here to help you advertise your business or your content. Talk to our qualified experts.
          </p>
          <Link
            href="/billboards/all"
            className="inline-block bg-white text-[#3874ff] px-6 py-2 rounded-md font-semibold hover:bg-blue-50 transition-colors"
          >
            Browse Billboards
          </Link>
        </div>
      </div>

      {/* Saved Billboards */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Saved Billboards</h3>

        {savedBillboards.length === 0 ? (
          <div className="text-center py-12 text-gray-500">
            <p>No saved billboards found.</p>
            <Link href="/billboards/all" className="text-[#3874ff] hover:underline mt-2 inline-block">
              Start exploring
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {savedBillboards.map((board) => (
              <div key={board._id} className="relative group">
                <BoardCard board={board} />
                <button
                  onClick={() => removeBillboard(board._id)}
                  disabled={removing === board._id}
                  className="absolute top-2 right-2 bg-red-500 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity disabled:opacity-50"
                >
                  {removing === board._id ? 'Removing...' : 'Remove'}
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
