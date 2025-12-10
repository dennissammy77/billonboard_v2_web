'use client';

import React, { useState, useEffect } from 'react';
import { useCookies } from 'react-cookie';
import BoardCard from '@/components/billboards/board-card';
import { Billboard } from '@/types/billboard';
import { useUser } from '@/components/providers';
import Link from 'next/link';

export default function ClientDashboardHome() {
  const { user } = useUser();
  const [savedBillboards, setSavedBillboards] = useState<Billboard[]>([]);
  const [cookies] = useCookies(['billboards']); // Assuming 'billboards' cookie stores saved IDs or data? 
  // Re-reading old code: UseGetLocalStorage('billboards')
  // It seems it was using localStorage, not cookies.

  useEffect(() => {
    // Load from localStorage
    const saved = localStorage.getItem('billboards');
    if (saved) {
      try {
        setSavedBillboards(JSON.parse(saved));
      } catch (e) {
        console.error("Error parsing saved billboards", e);
      }
    }
  }, []);

  const removeBillboard = (id: string) => {
    const updated = savedBillboards.filter(b => b._id !== id);
    setSavedBillboards(updated);
    localStorage.setItem('billboards', JSON.stringify(updated));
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
                  className="absolute top-2 right-2 bg-red-500 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  Remove
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
