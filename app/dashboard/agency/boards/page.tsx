'use client';

import React, { useEffect, useState } from 'react';
import { useUser } from '@/components/providers';
import Link from 'next/link';
import { getBillboardsByOwner } from '@/api/billboards';
import { Billboard } from '@/types/billboard';
import {
  PlusIcon,
  PencilSquareIcon,
  TrashIcon,
  EyeIcon
} from '@heroicons/react/24/outline';
import Image from 'next/image';

export default function AgencyBoardsPage() {
  const { user } = useUser();
  const [boards, setBoards] = useState<Billboard[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBoards = async () => {
      if (user?._id) {
        try {
          const data = await getBillboardsByOwner(user._id, 'agency');
          setBoards(data);
        } catch (error) {
          console.error('Error fetching boards:', error);
        } finally {
          setLoading(false);
        }
      }
    };

    fetchBoards();
  }, [user]);

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this billboard?')) {
      // Implement delete logic here
      console.log('Delete board', id);
    }
  };
  const imgPlaceholder = 'https://firebasestorage.googleapis.com/v0/b/billonoard.appspot.com/o/profile_photo%2Fandroid-chrome-192x192.pngf512460f-12f4-4579-970a-8afb032bb687?alt=media&token=dcc45251-1db7-4a53-b0e3-feb5b43c30c5';


  if (loading) {
    return <div className="p-6">Loading boards...</div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-900">My Billboards</h1>
        <Link
          href="/dashboard/agency/boards/new"
          className="bg-[#3874ff] text-white px-4 py-2 rounded-md flex items-center gap-2 hover:bg-blue-600 transition-colors"
        >
          <PlusIcon className="h-5 w-5" />
          Add Billboard
        </Link>
      </div>

      <div className="bg-white rounded-lg shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Billboard
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Location
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Completion
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Approved
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Rating
                </th>
                <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {boards.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-6 py-12 text-center text-gray-500">
                    No billboards found. Start by adding one!
                  </td>
                </tr>
              ) : (
                boards.map((board) => (
                  <tr key={board._id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="h-16 w-16 flex-shrink-0 relative rounded overflow-hidden bg-gray-100">
                          <Image
                            src={board.advertisement_data?.length > 0 && board.advertisement_data[board.advertisement_data.length - 1]?.image_url !== '' ? board.advertisement_data[board.advertisement_data.length - 1]?.image_url : imgPlaceholder}
                            alt=""
                            fill
                            className="object-cover"
                          />
                        </div>
                        <div className="ml-4">
                          <div className="text-sm font-medium text-gray-900 truncate w-[200px]">{board.name_of_billboard}</div>
                          <div className="text-sm text-gray-500">{board.billboard_type || 'Unknown'}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900 truncate w-[100px]">{board.location}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {(() => {
                        const hasLocation = board.location_cord?.Latitude !== '' && board.location_cord?.Longitude !== '';
                        const hasAgencyDetails = board.ad_agency_name && board.ad_agency_email && board.ad_agency_mobile && board.ad_agency_address;
                        const hasSides = board.advertisement_data && board.advertisement_data.length > 0;
                        const isComplete = hasLocation && hasAgencyDetails && hasSides;

                        return (
                          <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${isComplete
                            ? 'bg-green-100 text-green-800'
                            : 'bg-yellow-100 text-yellow-800'
                            }`}>
                            {isComplete ? 'Complete' : 'Incomplete'}
                          </span>
                        );
                      })()}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${board.verification_status === true || board.verification_status === 'true'
                        ? 'bg-green-100 text-green-800'
                        : 'bg-yellow-100 text-yellow-800'
                        }`}>
                        {board.verification_status === true || board.verification_status === 'true' ? 'Approved' : 'Pending'}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${board.publish_status === true
                        ? 'bg-green-100 text-green-800'
                        : 'bg-yellow-100 text-yellow-800'
                        }`}>
                        {board.publish_status === true ? 'Published' : 'Draft'}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {board.bob_rating}/5
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                      <div className="flex justify-end gap-2">
                        <Link
                          href={`/dashboard/agency/boards/${board._id}`}
                          className="text-gray-400 hover:text-[#3874ff]"
                          title="View"
                        >
                          <EyeIcon className="h-5 w-5" />
                        </Link>
                        <Link
                          href={`/dashboard/agency/boards/edit/${board._id}`}
                          className="text-gray-400 hover:text-[#3874ff]"
                          title="Edit"
                        >
                          <PencilSquareIcon className="h-5 w-5" />
                        </Link>
                        <button
                          onClick={() => handleDelete(board._id)}
                          className="text-gray-400 hover:text-red-600"
                          title="Delete"
                        >
                          <TrashIcon className="h-5 w-5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
