'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Image from 'next/image';
import { Header, Footer } from '@/components/layout';
import { getAgencyById } from '@/api/agencies';
import { getBillboards, getAdvertisements, getBillboardsByOwner } from '@/api/billboards';
import { Agency } from '@/types/agency';
import { Billboard, Advertisement } from '@/types/billboard';
import MapView from '@/components/billboards/map-view';
import BoardCard from '@/components/billboards/board-card';
import AdvertisementCard from '@/components/billboards/advertisement-card';
import BoardSearch from '@/components/billboards/board-search';

export default function AgencyDetailPage() {
  const params = useSearchParams();
  const agencyId = params?.get('query');
  const router = useRouter();

  const [agency, setAgency] = useState<Agency | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'billboards' | 'advertisements'>('billboards');

  const [billboards, setBillboards] = useState<Billboard[]>([]);
  const [advertisements, setAdvertisements] = useState<Advertisement[]>([]);
  const [query, setQuery] = useState('');

  const imgPlaceholder = 'https://firebasestorage.googleapis.com/v0/b/billonoard.appspot.com/o/profile_photo%2Fandroid-chrome-192x192.pngf512460f-12f4-4579-970a-8afb032bb687?alt=media&token=dcc45251-1db7-4a53-b0e3-feb5b43c30c5';

  const fetchData = useCallback(async () => {
    if (!agencyId) return;
    setLoading(true);
    try {
      const data = await getAgencyById(agencyId);
      if (data && data.verification_status && !data.account_suspension_status) {
        setAgency(data);
      } else {
        router.push('/agencies/all');
      }
    } catch (error) {
      console.error(error);
      router.push('/agencies/all');
    } finally {
      setLoading(false);
    }
  }, [agencyId, router]);

  const fetchListings = useCallback(async () => {
    if (!agencyId) return;
    try {
      // Fetch Billboards
      const boardsData = await getBillboardsByOwner(agencyId, 'agency'); // Fetch all (or first page)
      // Filter by agency ID client-side as per old logic
      // Note: old code used item?.currently_owned_by?.owner_id.includes(owner_id)
      const filteredBoards = boardsData.filter(item =>
        item.currently_owned_by?.owner_id?.includes(agencyId) &&
        item.publish_status &&
        item.verification_status &&
        !item.suspension_status
      );
      setBillboards(filteredBoards);

      // Fetch Advertisements
      const adsData = await getAdvertisements();
      // Filter by agency ID
      // Old code: item.billboard_id?.currently_owned_by?.owner_id.includes(owner_id)
      const filteredAds = adsData.filter(item =>
        item.billboard_id?.currently_owned_by?.owner_id?.includes(agencyId) &&
        item.billboard_id?.publish_status &&
        item.billboard_id?.verification_status &&
        !item.billboard_id?.suspension_status
      );
      setAdvertisements(filteredAds);

    } catch (error) {
      console.error(error);
    }
  }, [agencyId]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  useEffect(() => {
    if (agency) {
      fetchListings();
    }
  }, [agency, fetchListings]);

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col bg-gray-50">
        <Header />
        <div className="flex-grow flex justify-center items-center">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#3874ff]"></div>
        </div>
        <Footer />
      </div>
    );
  }

  if (!agency) return null;

  const filteredBillboards = billboards.filter(b => b.name_of_billboard.toLowerCase().includes(query.toLowerCase()));
  const filteredAdvertisements = advertisements.filter(a =>
    a.brand.toLowerCase().includes(query.toLowerCase()) ||
    a.message.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header />

      <main className="flex-grow container mx-auto px-4 py-6">
        {/* Profile Header */}
        <div className="bg-white rounded-md shadow-sm p-4 mb-6 flex flex-col md:flex-row gap-6 items-center md:items-start">
          <div className="relative w-24 h-24 md:w-32 md:h-32 flex-shrink-0">
            <Image
              src={agency.profile_photo_url || imgPlaceholder}
              alt={agency.company_name}
              fill
              className="object-cover rounded-md shadow-sm"
            />
          </div>
          <div className="flex-grow text-center md:text-left">
            <h1 className="text-2xl font-bold mb-2">{agency.company_name}</h1>
            <div className="text-sm text-gray-600 space-y-1">
              {agency.company_email && <p>{agency.company_email}</p>}
              {agency.company_mobile && <p>{agency.company_mobile}</p>}
              {agency.company_address && <p>{agency.company_address}</p>}
            </div>
          </div>
        </div>

        <div className="h-[1px] bg-gray-200 w-full mb-6"></div>

        {/* Listings Section */}
        <div className="bg-white rounded-md shadow-sm p-4">
          <div className="flex mb-4">
            <button
              onClick={() => setActiveTab('billboards')}
              className={`px-4 py-2 font-bold rounded-l-md transition-colors ${activeTab === 'billboards'
                ? 'bg-[#3874ff] text-white'
                : 'bg-gray-200 text-gray-600 hover:bg-gray-300'
                }`}
            >
              Billboards
            </button>
            <button
              onClick={() => setActiveTab('advertisements')}
              className={`px-4 py-2 font-bold rounded-r-md transition-colors ${activeTab === 'advertisements'
                ? 'bg-[#3874ff] text-white'
                : 'bg-gray-200 text-gray-600 hover:bg-gray-300'
                }`}
            >
              Advertisements
            </button>
          </div>

          <div className="mb-6 w-full md:w-96">
            <BoardSearch query={query} setQuery={setQuery} placeholder={`Search ${activeTab}...`} />
          </div>

          {activeTab === 'billboards' ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-6">
              {filteredBillboards.length > 0 ? (
                filteredBillboards.map(board => (
                  <BoardCard key={board._id} board={board} />
                ))
              ) : (
                <p className="text-gray-400 col-span-full text-center py-10">No billboards found</p>
              )}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-6">
              {filteredAdvertisements.length > 0 ? (
                filteredAdvertisements.map(ad => (
                  <AdvertisementCard key={ad._id} data={ad} />
                ))
              ) : (
                <p className="text-gray-400 col-span-full text-center py-10">No advertisements found</p>
              )}
            </div>
          )}
          {/* Map Section */}
          {/* <div className="bg-white rounded-md shadow-sm p-2 mb-6 h-[300px] w-full">
            <MapView billboards={billboards} />
          </div> */}
        </div>
      </main>

      <Footer />
    </div>
  );
}
