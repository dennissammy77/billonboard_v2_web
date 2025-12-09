'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { useUser } from '@/components/providers';
import { Header, Footer } from '@/components/layout';
import BoardCard from '@/components/billboards/board-card';
import BoardFilter from '@/components/billboards/board-filter';
import BoardSearch from '@/components/billboards/board-search';
import Pagination from '@/components/billboards/pagination';
import AdvertisementCard from '@/components/billboards/advertisement-card';
import AdvertisementFilter from '@/components/billboards/advertisement-filter';
import { getBillboards, getAdvertisements } from '@/api/billboards';
import { Billboard, Advertisement } from '@/types/billboard';
import { FaMapLocation } from 'react-icons/fa6';
import { IoClose } from 'react-icons/io5';

export default function BillboardsPage() {
  const [query, setQuery] = useState('');
  const [filterOption, setFilterOption] = useState('all');
  const [viewMap, setViewMap] = useState(false);

  const [activeTab, setActiveTab] = useState<'billboards' | 'advertisements'>('billboards');

  // Billboard State
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(10);
  const [billboards, setBillboards] = useState<Billboard[]>([]);
  const [loading, setLoading] = useState(false);

  // Advertisement State
  const [advertisements, setAdvertisements] = useState<Advertisement[]>([]);
  const [filteredAds, setFilteredAds] = useState<Advertisement[]>([]);
  const [adFilterOption, setAdFilterOption] = useState('');
  const [fromDate, setFromDate] = useState('');
  const [toDate, setToDate] = useState(new Date().toISOString().split('T')[0]);
  const [agencies, setAgencies] = useState<string[]>([]);
  const [loadingAds, setLoadingAds] = useState(false);

  const { user } = useUser();

  // Fetch Billboards
  const fetchBillboards = useCallback(async () => {
    setLoading(true);
    try {
      const data = await getBillboards(currentPage, query);
      let filtered = data;
      // if (query) {
      //   filtered = filtered.filter(b => b.name_of_billboard.toLowerCase().includes(query.toLowerCase()));
      // }
      setBillboards(filtered.filter(b => b.publish_status && b.verification_status && !b.suspension_status));
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }, [currentPage, query]);

  // Fetch Advertisements
  const fetchAdvertisements = useCallback(async () => {
    setLoadingAds(true);
    try {
      const data = await getAdvertisements();
      let initialArr: Advertisement[] = data;

      // Date Filtering
      if (fromDate && toDate) {
        initialArr = initialArr.filter((item) => {
          return new Date(item.from_date).getTime() >= new Date(fromDate).getTime() &&
            new Date(item.to_date).getTime() <= new Date(toDate).getTime();
        });
      }

      // User/Admin Filtering (Simplified for now, matching old logic structure)
      if (user?.account_type === 'admin') {
        // Show all
      } else {
        initialArr = initialArr.filter((item) =>
          item?.billboard_id?.publish_status &&
          item?.billboard_id?.verification_status &&
          !item?.billboard_id?.suspension_status
        );
      }

      setAdvertisements(initialArr);

      // Extract Agencies
      const uniqueAgencies = Array.from(new Set(initialArr.map(item => item.billboard_id?.ad_agency_name).filter(Boolean))) as string[];
      setAgencies(uniqueAgencies);

    } catch (error) {
      console.error(error);
    } finally {
      setLoadingAds(false);
    }
  }, [fromDate, toDate, user]);

  // Filter Advertisements Effect
  useEffect(() => {
    if (activeTab === 'advertisements') {
      let result = advertisements;

      // Search Query
      if (query) {
        result = result.filter(item =>
          item.brand.toLowerCase().includes(query.toLowerCase()) ||
          item.message.toLowerCase().includes(query.toLowerCase())
        );
      }

      // Filter Option (Agency, Season, Category)
      if (adFilterOption) {
        const lowerFilter = adFilterOption.toLowerCase();
        result = result.filter(item =>
          item.category.toLowerCase().includes(lowerFilter) ||
          item.season.toLowerCase().includes(lowerFilter) ||
          item.billboard_id?.ad_agency_name.toLowerCase().includes(lowerFilter)
        );
      }

      setFilteredAds(result);
    }
  }, [advertisements, query, adFilterOption, activeTab]);

  useEffect(() => {
    if (activeTab === 'billboards') {
      fetchBillboards();
    } else {
      fetchAdvertisements();
    }
  }, [fetchBillboards, fetchAdvertisements, activeTab]);

  const clearAdFilter = () => {
    setAdFilterOption('');
    setFromDate('');
    setQuery('');
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header />

      <main className="flex-grow container mx-auto px-4 py-6">
        {/* Toggle Tabs */}
        <div className="flex my-4 rounded-md overflow-hidden w-fit">
          <button
            onClick={() => setActiveTab('billboards')}
            className={`px-4 py-2 font-bold transition-colors ${activeTab === 'billboards'
              ? 'bg-[#3874ff] text-white'
              : 'bg-gray-200 text-gray-600 hover:bg-gray-300'
              }`}
          >
            Billboards
          </button>
          <button
            onClick={() => setActiveTab('advertisements')}
            className={`px-4 py-2 font-bold transition-colors ${activeTab === 'advertisements'
              ? 'bg-[#3874ff] text-white'
              : 'bg-gray-200 text-gray-600 hover:bg-gray-300'
              }`}
          >
            Advertisements
          </button>
        </div>

        {activeTab === 'billboards' ? (
          <>
            {/* Toolbar */}
            <div className="flex flex-col md:flex-row gap-4 mb-6 items-center justify-between">
              <div className="flex items-center gap-2 w-full md:w-auto">
                <button
                  onClick={() => setViewMap(!viewMap)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-md border transition-colors ${viewMap
                    ? 'bg-gray-200 text-gray-800 border-gray-300'
                    : 'bg-white text-gray-600 border-gray-300 hover:bg-gray-50'
                    }`}
                >
                  {viewMap ? (
                    <span>View Boards</span>
                  ) : (
                    <>
                      <FaMapLocation className="text-[#3874ff]" />
                      <span>Map</span>
                    </>
                  )}
                </button>

                <BoardFilter filterOption={filterOption} setFilterOption={setFilterOption} />
              </div>

              <div className="w-full md:w-96">
                <BoardSearch query={query} setQuery={setQuery} placeholder="Search for boards..." />
              </div>
            </div>

            {/* Content */}
            {viewMap ? (
              <div className="h-[600px] w-full bg-gray-200 rounded-lg flex items-center justify-center">
                <p className="text-gray-500">Map View Coming Soon (Phase 5.2)</p>
              </div>
            ) : (
              <div className="space-y-6">
                {loading ? (
                  <div className="flex justify-center py-20">
                    <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#3874ff]"></div>
                  </div>
                ) : billboards.length === 0 ? (
                  <div className="flex justify-center py-20 text-gray-400">
                    No results found
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-6">
                    {billboards.map((board) => (
                      <BoardCard key={board._id} board={board} />
                    ))}
                  </div>
                )}

                <Pagination
                  currentPage={currentPage}
                  totalPages={totalPages}
                  onPageChange={setCurrentPage}
                />
              </div>
            )}
          </>
        ) : (
          <>
            {/* Advertisement Toolbar */}
            <div className="flex flex-col md:flex-row gap-4 mb-6 items-center justify-between">
              <div className="flex items-center gap-2 w-full md:w-auto">
                <AdvertisementFilter
                  filterOption={adFilterOption}
                  setFilterOption={setAdFilterOption}
                  fromDate={fromDate}
                  setFromDate={setFromDate}
                  toDate={toDate}
                  setToDate={setToDate}
                  agencies={agencies}
                />
                {(adFilterOption || fromDate || query) && (
                  <button
                    onClick={clearAdFilter}
                    className="p-2 bg-black text-white rounded-full hover:bg-gray-800 transition-colors"
                    aria-label="Clear filters"
                  >
                    <IoClose className="w-4 h-4" />
                  </button>
                )}
              </div>
              <div className="w-full md:w-96">
                <BoardSearch query={query} setQuery={setQuery} placeholder="Search for advertisements..." />
              </div>
            </div>

            {/* Advertisement Content */}
            <div className="space-y-6">
              {loadingAds ? (
                <div className="flex justify-center py-20">
                  <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#3874ff]"></div>
                </div>
              ) : filteredAds.length === 0 ? (
                <div className="flex justify-center py-20 text-gray-400">
                  No results found
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-6">
                  {filteredAds.map((ad) => (
                    <AdvertisementCard key={ad._id} data={ad} />
                  ))}
                </div>
              )}
            </div>
          </>
        )}
      </main>

      <Footer />
    </div>
  );
}
