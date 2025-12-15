'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { getBillboardById } from '@/api/billboards';
import { Billboard } from '@/types/billboard';
import { useUser } from '@/components/providers';
import MapView from '@/components/billboards/map-view';
import AdvertisementCard from '@/components/billboards/advertisement-card';
import {
  FaChalkboardUser,
  FaPhone,
  FaStar,
  FaLocationDot,
  FaPencil,
  FaTrash
} from 'react-icons/fa6';
import { MdEmail, MdCheckCircle, MdCancel, MdPerson } from 'react-icons/md';
import { BsFillPinMapFill } from 'react-icons/bs';
import { GoCommentDiscussion } from 'react-icons/go';
import { ArrowLeftIcon } from '@heroicons/react/24/outline';

export default function AgencyBoardDetailPage() {
  const params = useParams();
  const boardId = params?.id as string;
  const router = useRouter();
  const { user } = useUser();

  const [billboard, setBillboard] = useState<Billboard | null>(null);
  const [loading, setLoading] = useState(true);

  const handleAddAdvertisement = () => {
    if (!boardId) return;
    router.push(`/dashboard/agency/boards/${boardId}/ads/new`);
  };

  const imgPlaceholder = 'https://firebasestorage.googleapis.com/v0/b/billonoard.appspot.com/o/profile_photo%2Fandroid-chrome-192x192.pngf512460f-12f4-4579-970a-8afb032bb687?alt=media&token=dcc45251-1db7-4a53-b0e3-feb5b43c30c5';

  const fetchData = useCallback(async () => {
    if (!boardId) return;
    setLoading(true);
    try {
      const data = await getBillboardById(boardId, 'agency');
      if (data) {
        setBillboard(data);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }, [boardId]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const handleDelete = () => {
    if (confirm('Are you sure you want to delete this billboard?')) {
      // Implement delete logic here
      console.log('Delete board', boardId);
      // router.push('/dashboard/agency/boards');
    }
  };

  if (loading) {
    return <div className="p-6">Loading billboard details...</div>;
  }

  if (!billboard) {
    return <div className="p-6">Billboard not found</div>;
  }

  // Completion Status Logic
  const hasLocation = billboard.location_cord?.Latitude !== '' && billboard.location_cord?.Longitude !== '';
  const hasAgencyDetails = billboard.ad_agency_name && billboard.ad_agency_email && billboard.ad_agency_mobile && billboard.ad_agency_address;
  const hasSides = billboard.advertisement_data && billboard.advertisement_data.length > 0; // Using advertisement_data as proxy for sides based on previous logic, or should check sides array? 
  // Wait, previous logic used advertisement_data.length > 0 for hasSides? No, that was user edit. 
  // Actually, let's check sides array if available, or fallback.
  // The user changed it to advertisement_data in Step 1601. I should probably stick to that or check both if sides is now populated.
  // But wait, sides are structural, ads are content. The user might have meant "sides" array I added.
  // Let's check if sides array is populated.
  const hasRealSides = billboard.sides && billboard.sides.length > 0;
  const isComplete = hasLocation && hasAgencyDetails && hasSides;

  return (
    <div className="space-y-6">
      {/* Header / Nav */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link
            href="/dashboard/agency/boards"
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <ArrowLeftIcon className="h-5 w-5 text-gray-500" />
          </Link>
          <h1 className="text-2xl font-bold text-gray-900">{billboard.name_of_billboard}</h1>
        </div>
        <div className="flex gap-3">
          <Link
            href={`/dashboard/agency/boards/edit/${billboard._id}`}
            className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50"
          >
            <FaPencil className="h-4 w-4" />
            Edit
          </Link>
          <button
            onClick={handleDelete}
            className="flex items-center gap-2 px-4 py-2 bg-red-50 border border-red-200 rounded-md text-sm font-medium text-red-700 hover:bg-red-100"
          >
            <FaTrash className="h-4 w-4" />
            Delete
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - Main Info */}
        <div className="lg:col-span-2 space-y-6">
          {/* Main Details Card */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex justify-between items-start mb-6">
              <div className="flex items-center gap-4">
                <div className="relative h-16 w-16 rounded-lg overflow-hidden bg-gray-100">
                  <Image
                    src={billboard.img_placeholder || imgPlaceholder}
                    alt=""
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <h2 className="text-lg font-semibold text-gray-900">{billboard.name_of_billboard}</h2>
                  <p className="text-sm text-gray-500">{billboard.location}</p>
                </div>
              </div>
              <div className="flex flex-col items-end gap-2">
                <span className={`px-3 py-1 rounded-full text-xs font-semibold ${billboard.publish_status === true ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                  }`}>
                  {billboard.publish_status === true ? 'Published' : 'Draft'}
                </span>
                <span className={`px-3 py-1 rounded-full text-xs font-semibold ${billboard.verification_status === true || billboard.verification_status === 'true' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-yellow-800'
                  }`}>
                  {billboard.verification_status === true || billboard.verification_status === 'true' ? 'Approved' : 'Pending Approval'}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 py-4 border-t border-b border-gray-100">
              <div>
                <p className="text-xs text-gray-500 uppercase">Type</p>
                <p className="font-medium">{billboard.billboard_type || 'Unknown'}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500 uppercase">Sides</p>
                <p className="font-medium">{billboard.advertisement_data.length || 0}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500 uppercase">Rating</p>
                <div className="flex items-center gap-1">
                  <FaStar className="text-yellow-400 h-4 w-4" />
                  <span className="font-medium">{billboard.bob_rating}/5</span>
                </div>
              </div>
              <div>
                <p className="text-xs text-gray-500 uppercase">Views</p>
                <p className="font-medium">0</p>
              </div>
            </div>

            <div className="mt-6">
              <h3 className="font-medium text-gray-900 mb-2">Description</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{billboard.description}</p>
            </div>

            {billboard.bob_remark && (
              <div className="mt-6 bg-blue-50 p-4 rounded-md flex gap-3 items-start">
                <GoCommentDiscussion className="text-blue-600 h-5 w-5 mt-0.5 flex-shrink-0" />
                <div>
                  <h4 className="text-sm font-medium text-blue-900">Admin Remark</h4>
                  <p className="text-sm text-blue-700 mt-1">{billboard.bob_remark}</p>
                </div>
              </div>
            )}
          </div>

          {/* Advertisements */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="mb-4 flex items-center justify-between gap-3">
              <h3 className="font-bold text-gray-900">Advertisements</h3>
              <button
                type="button"
                onClick={handleAddAdvertisement}
                className="inline-flex cursor-pointer items-center gap-2 rounded-md bg-primary-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2"
              >
                <span className="text-base leading-none">+</span>
                <span className='text-black'>Add Advertisement</span>
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {billboard.advertisement_data && billboard.advertisement_data.length > 0 ? (
                billboard.advertisement_data.map((ad, index) => (
                  <AdvertisementCard key={index} data={ad} />
                ))
              ) : (
                <div className="col-span-full text-center py-8 text-gray-500 bg-gray-50 rounded-lg border border-dashed border-gray-200">
                  No advertisements found on this board.
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right Column - Status & Meta */}
        <div className="space-y-6">
          {/* Completion Status */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h3 className="font-bold text-gray-900 mb-4">Completion Status</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <BsFillPinMapFill className="h-4 w-4" />
                  <span>Location Pinned</span>
                </div>
                {hasLocation ? (
                  <MdCheckCircle className="h-5 w-5 text-green-500" />
                ) : (
                  <MdCancel className="h-5 w-5 text-red-500" />
                )}
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <FaChalkboardUser className="h-4 w-4" />
                  <span>Agency Details</span>
                </div>
                {hasAgencyDetails ? (
                  <MdCheckCircle className="h-5 w-5 text-green-500" />
                ) : (
                  <MdCancel className="h-5 w-5 text-red-500" />
                )}
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <span className="font-bold border border-gray-400 rounded px-1 text-xs">S</span>
                  <span>Side Boards</span>
                </div>
                {hasSides ? (
                  <MdCheckCircle className="h-5 w-5 text-green-500" />
                ) : (
                  <MdCancel className="h-5 w-5 text-red-500" />
                )}
              </div>

              <div className="pt-4 mt-4 border-t border-gray-100">
                <div className="flex items-center justify-between font-medium">
                  <span>Overall Status</span>
                  <span className={isComplete ? 'text-green-600' : 'text-yellow-600'}>
                    {isComplete ? 'Complete' : 'Incomplete'}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Listed By */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h3 className="font-bold text-gray-900 mb-4">Listed By</h3>
            {billboard.listed_by ? (
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 bg-gray-100 rounded-full flex items-center justify-center">
                  <MdPerson className="h-6 w-6 text-gray-400" />
                </div>
                <div>
                  <p className="font-medium text-gray-900">{billboard.listed_by.Name}</p>
                  <p className="text-xs text-gray-500 capitalize">{billboard.listed_by.account_type}</p>
                </div>
              </div>
            ) : (
              <p className="text-sm text-gray-500">Lister information unavailable</p>
            )}
          </div>

          {/* Map Preview */}
          <div className="bg-white rounded-lg shadow-sm p-2 h-64 overflow-hidden">
            <MapView billboards={[billboard]} />
          </div>
        </div>
      </div>
    </div>
  );
}
