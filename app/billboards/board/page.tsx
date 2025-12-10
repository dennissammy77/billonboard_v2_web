'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Image from 'next/image';
import { Header, Footer } from '@/components/layout';
import { getBillboardById } from '@/api/billboards';
import { Billboard } from '@/types/billboard';
import { useUser } from '@/components/providers';
import MapView from '@/components/billboards/map-view';
import AdvertisementCard from '@/components/billboards/advertisement-card';
import {
  FaChalkboardUser,
  FaPhone,
  FaStar,
  FaLocationDot
} from 'react-icons/fa6';
import { MdEmail, MdFavorite, MdFavoriteBorder } from 'react-icons/md';
import { BsFillPinMapFill } from 'react-icons/bs';
import { GoCommentDiscussion } from 'react-icons/go';

export default function BillboardDetailPage() {
  const params = useSearchParams();
  const boardId = params?.get('query');
  const router = useRouter();
  const { user } = useUser();

  const [billboard, setBillboard] = useState<Billboard | null>(null);
  const [loading, setLoading] = useState(true);
  const [isSaved, setIsSaved] = useState(false);
  const [saving, setSaving] = useState(false);

  const imgPlaceholder = 'https://firebasestorage.googleapis.com/v0/b/billonoard.appspot.com/o/profile_photo%2Fandroid-chrome-192x192.pngf512460f-12f4-4579-970a-8afb032bb687?alt=media&token=dcc45251-1db7-4a53-b0e3-feb5b43c30c5';

  const checkIfSaved = useCallback(() => {
    if (!boardId) return;
    const saved = localStorage.getItem('billboards');
    if (saved) {
      try {
        const savedBoards: Billboard[] = JSON.parse(saved);
        setIsSaved(savedBoards.some(b => b._id === boardId));
      } catch (e) {
        console.error("Error parsing saved billboards", e);
      }
    }
  }, [boardId]);

  const fetchData = useCallback(async () => {
    if (!boardId) return;
    setLoading(true);
    try {
      const data = await getBillboardById(boardId, user?.account_type || 'client');
      if (data) {
        setBillboard(data);
      } else {
        // Handle not found
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }, [boardId, user?.account_type]);

  useEffect(() => {
    fetchData();
    checkIfSaved();
  }, [fetchData, checkIfSaved]);

  const toggleSave = () => {
    if (!user) {
      alert('You need to be signed in to save billboards.');
      return;
    }
    if (!billboard) return;

    setSaving(true);
    try {
      const saved = localStorage.getItem('billboards');
      let savedBoards: Billboard[] = saved ? JSON.parse(saved) : [];

      if (isSaved) {
        // Remove
        savedBoards = savedBoards.filter(b => b._id !== billboard._id);
        setIsSaved(false);
      } else {
        // Add
        // Check if already exists to be safe
        if (!savedBoards.some(b => b._id === billboard._id)) {
          savedBoards.push(billboard);
        }
        setIsSaved(true);
      }
      localStorage.setItem('billboards', JSON.stringify(savedBoards));
    } catch (e) {
      console.error("Error saving billboard", e);
    } finally {
      setSaving(false);
    }
  };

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

  if (!billboard) return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header />
      <div className="flex-grow flex justify-center items-center">
        <p>Billboard not found</p>
      </div>
      <Footer />
    </div>
  );

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header />

      <main className="flex-grow container mx-auto px-4 py-6 space-y-6">
        {/* Main Details Card */}
        <div className="bg-white rounded-md shadow-sm p-6">
          <div className="flex justify-between items-start mb-4">
            <h1 className="text-2xl font-bold text-gray-900">{billboard.name_of_billboard}</h1>
            <button
              onClick={toggleSave}
              disabled={saving}
              className={`flex items-center gap-2 px-4 py-2 rounded-full transition-colors ${isSaved
                ? 'bg-gray-100 text-[#3874ff]'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
            >
              {isSaved ? <MdFavorite className="w-5 h-5" /> : <MdFavoriteBorder className="w-5 h-5" />}
              <span className="font-medium">{isSaved ? 'Saved' : 'Save'}</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-y-2 text-sm text-gray-600 mb-6">
            <div className="flex items-center gap-2">
              <span className="font-bold">Sides:</span> {billboard.number_of_sides}
            </div>
            <div className="flex items-center gap-2">
              <span className="font-bold">Type:</span> {billboard.billboard_type}
            </div>
            <div className="flex items-center gap-2">
              <BsFillPinMapFill className="w-4 h-4 text-gray-400" />
              {billboard.location}
            </div>
            <div className="flex items-center gap-2">
              <FaStar className="w-4 h-4 text-yellow-400" />
              <span className="bg-[#3874ff] text-white px-1.5 rounded-sm text-xs">{billboard.bob_rating}/5</span>
            </div>
          </div>

          <div className="flex items-start gap-2 text-sm text-[#3874ff] bg-blue-50 p-3 rounded-md mb-6">
            <GoCommentDiscussion className="w-5 h-5 mt-0.5 flex-shrink-0" />
            <p>{billboard.bob_remark}</p>
          </div>

          <div className="border-t pt-4">
            <h3 className="font-bold mb-2">Description</h3>
            <p className="text-gray-600 text-sm leading-relaxed">{billboard.description}</p>
          </div>
        </div>

        {/* Agency Details */}
        <div className="bg-white rounded-md shadow-sm p-6">
          <h3 className="font-bold mb-4">Agency Details</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div className="flex items-center gap-2">
              <FaChalkboardUser className="w-4 h-4 text-gray-400" />
              {billboard.ad_agency_name}
            </div>
            <div className="flex items-center gap-2">
              <MdEmail className="w-4 h-4 text-gray-400" />
              {billboard.ad_agency_email}
            </div>
            <div className="flex items-center gap-2">
              <FaPhone className="w-4 h-4 text-gray-400" />
              {billboard.ad_agency_mobile}
            </div>
            <div className="flex items-center gap-2">
              <FaLocationDot className="w-4 h-4 text-gray-400" />
              {billboard.ad_agency_address}
            </div>
          </div>
        </div>

        {/* Advertisements Section */}
        <div className="bg-white rounded-md shadow-sm p-6">
          <h3 className="font-bold text-[#3874ff] mb-4">All advertisements made on this board</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {billboard.advertisement_data && billboard.advertisement_data.length > 0 ? (
              billboard.advertisement_data
                .filter(ad => ad.billboard_id?.publish_status && ad.billboard_id?.verification_status && !ad.billboard_id?.suspension_status)
                .map((ad, index) => (
                  <AdvertisementCard key={index} data={ad} />
                ))
            ) : (
              <p className="text-gray-400 col-span-full text-center py-4">No advertisements found</p>
            )}
          </div>
        </div>

        {/* Map Section */}
        <div className="bg-white rounded-md shadow-sm p-2 h-full w-full relative">
          <MapView billboards={[billboard]} />
        </div>

      </main>

      <Footer />
    </div>
  );
}
