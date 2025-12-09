'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { FaStar, FaChalkboardUser } from 'react-icons/fa6';
import { BsFillPinMapFill } from 'react-icons/bs';
import { TbExternalLink } from 'react-icons/tb';
import { Dialog } from '@headlessui/react';
import { IoClose } from 'react-icons/io5';
import { useUser } from '@/components/providers';
import { Billboard } from '@/types/billboard';

interface BoardCardProps {
  board: Billboard;
}

export default function BoardCard({ board }: BoardCardProps) {
  const [isOpen, setIsOpen] = useState(false);
  const router = useRouter();
  const { user } = useUser();

  const {
    name_of_billboard,
    ad_agency_name,
    location,
    bob_rating,
    img_placeholder = 'https://firebasestorage.googleapis.com/v0/b/billonoard.appspot.com/o/profile_photo%2Fandroid-chrome-192x192.pngf512460f-12f4-4579-970a-8afb032bb687?alt=media&token=dcc45251-1db7-4a53-b0e3-feb5b43c30c5',
    advertisement_data,
    _id
  } = board;

  const imageUrl =
    advertisement_data?.length > 0 && advertisement_data[advertisement_data.length - 1]?.image_url !== ''
      ? advertisement_data[advertisement_data.length - 1]?.image_url
      : img_placeholder;

  const handleRoute = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (user) {
      router.push(`/billboards/board?query=${_id}`);
    } else {
      // Ideally use a toast here, for now alert
      alert('You need to be signed in to view billboards');
    }
  };

  return (
    <>
      <div
        className="w-full h-[250px] rounded-md shadow-md relative group overflow-hidden bg-white"
      >
        {/* Image Container */}
        <div className="relative w-full h-full cursor-pointer" onClick={() => setIsOpen(true)}>
          <Image
            src={imageUrl}
            alt={"billboard"}
            fill
            className="object-cover rounded-md"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        </div>

        {/* Overlay Info */}
        <div
          className="absolute bottom-0 left-0 w-full p-2 text-white bg-gradient-to-t from-black/90 via-black/70 to-transparent rounded-b-md cursor-pointer transition-all duration-300 hover:bg-[#3874ff] hover:from-[#3874ff] hover:to-[#3874ff]"
          onClick={() => setIsOpen(true)}
        >
          <p className="font-semibold text-sm truncate">{name_of_billboard}</p>
          <div className="flex items-center gap-2 text-xs mt-1">
            <FaChalkboardUser className="w-3 h-3" />
            <span className="truncate">{ad_agency_name}</span>
          </div>
          <div className="flex items-center gap-2 text-xs mt-1">
            <BsFillPinMapFill className="w-3 h-3" />
            <span className="truncate">{location}</span>
          </div>
          <div className="flex items-center gap-2 text-xs mt-1">
            <FaStar className="w-3 h-3 text-yellow-400" />
            <span className="bg-[#3874ff] text-white px-1.5 rounded-sm text-[10px]">{bob_rating}/5</span>
          </div>
        </div>

        {/* External Link Button */}
        <div className="absolute top-2 right-2">
          <button
            onClick={handleRoute}
            className="p-1.5 bg-white/80 rounded-full hover:bg-[#3874ff] hover:text-white transition-colors shadow-sm"
            aria-label="View board details"
          >
            <TbExternalLink className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Image Modal */}
      <Dialog open={isOpen} onClose={() => setIsOpen(false)} className="relative z-50">
        <div className="fixed inset-0 bg-black/70" aria-hidden="true" />
        <div className="fixed inset-0 flex items-center justify-center p-4">
          <Dialog.Panel className="w-full max-w-lg rounded bg-white p-1 relative">
            <div className="flex justify-between items-center p-2 absolute top-0 right-0 z-10">
              <button onClick={() => setIsOpen(false)} className="bg-white rounded-full p-1 shadow-md hover:bg-gray-100">
                <IoClose className="w-6 h-6" />
              </button>
            </div>
            <div className="relative w-full aspect-square">
              <Image
                src={imageUrl}
                alt={name_of_billboard}
                fill
                className="object-cover rounded"
              />
            </div>
            <div className="p-4">
              <Dialog.Title className="text-lg font-bold">{name_of_billboard}</Dialog.Title>
            </div>
          </Dialog.Panel>
        </div>
      </Dialog>
    </>
  );
}
