'use client';

import React, { useState, useEffect } from 'react';
import { Header, Footer } from '@/components/layout';
import AgencyCard from '@/components/agencies/agency-card';
import BoardSearch from '@/components/billboards/board-search';
import { getAgencies } from '@/api/agencies';
import { Agency } from '@/types/agency';

export default function AgenciesPage() {
  const [query, setQuery] = useState('');
  const [agencies, setAgencies] = useState<Agency[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchAgencies = async () => {
      setLoading(true);
      try {
        const data = await getAgencies();
        // Client-side filtering as per old code
        const filtered = data.filter(item =>
          item.verification_status &&
          !item.account_suspension_status &&
          item.company_name?.toLowerCase().includes(query.toLowerCase())
        );
        setAgencies(filtered);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchAgencies();
  }, [query]);

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header />

      <main className="flex-grow container mx-auto px-4 py-6">
        <h1 className="text-2xl font-bold mb-4">Agencies</h1>

        <div className="mb-6 w-full md:w-96">
          <BoardSearch query={query} setQuery={setQuery} placeholder="Search agencies..." />
        </div>

        {loading ? (
          <div className="flex justify-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#3874ff]"></div>
          </div>
        ) : agencies.length === 0 ? (
          <div className="flex justify-center py-20 text-gray-400">
            No agencies found
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-6">
            {agencies.map((agency) => (
              <AgencyCard key={agency._id} agency={agency} />
            ))}
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
