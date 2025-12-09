'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { TbExternalLink } from 'react-icons/tb';
import { Dialog } from '@headlessui/react';
import { IoClose } from 'react-icons/io5';
import { useUser } from '@/components/providers';
import { Advertisement } from '@/types/billboard';

interface AdvertisementCardProps {
  data: Advertisement;
}

export default function AdvertisementCard({ data }: AdvertisementCardProps) {
  const [isOpen, setIsOpen] = useState(false);
  const router = useRouter();
  const { user } = useUser();

  const {
    image_url,
    message,
    billboard_id,
    brand,
    season,
    category
  } = data;

  const imgPlaceholder = 'https://firebasestorage.googleapis.com/v0/b/billonoard.appspot.com/o/profile_photo%2Fandroid-chrome-192x192.pngf512460f-12f4-4579-970a-8afb032bb687?alt=media&token=dcc45251-1db7-4a53-b0e3-feb5b43c30c5';
  const displayImage = image_url || imgPlaceholder;

  const handleRoute = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (user) {
      router.push(`/billboards/board?query=${billboard_id?._id}`);
    } else {
      alert('You need to be signed in to view advertisement');
    }
  };

  return (
    <>
      <div className="w-full h-[250px] rounded-md shadow-md relative group overflow-hidden bg-white">
        <div className="relative w-full h-full cursor-pointer" onClick={() => setIsOpen(true)}>
          <Image
            src={displayImage}
            alt={brand || 'Advertisement'}
            fill
            className="object-cover rounded-md"
          />
        </div>

        <div className="absolute bottom-0 left-0 w-full p-2 text-white bg-gradient-to-t from-black/90 via-black/70 to-transparent rounded-b-md cursor-pointer transition-all duration-300 hover:bg-[#3874ff] hover:from-[#3874ff] hover:to-[#3874ff]" onClick={() => setIsOpen(true)}>
          <div className="flex items-center gap-2 text-xs">
            <span className="font-semibold">Agency:</span>
            <span className="truncate">{billboard_id?.ad_agency_name}</span>
          </div>
          <div className="flex items-center gap-2 text-xs mt-1">
            <span className="font-semibold">Brand:</span>
            <span className="bg-gray-700 px-1.5 rounded-sm text-[10px]">{brand}</span>
          </div>
          <div className="flex items-center gap-2 text-xs mt-1">
            <span className="font-semibold">Season:</span>
            <span>{season}</span>
          </div>
          <div className="flex items-center gap-2 text-xs mt-1">
            <span className="font-semibold">Category:</span>
            <span>{category}</span>
          </div>
        </div>

        <div className="absolute top-2 right-2">
          <button
            onClick={handleRoute}
            className="p-1.5 bg-white/80 rounded-full hover:bg-[#3874ff] hover:text-white transition-colors shadow-sm"
          >
            <TbExternalLink className="w-4 h-4" />
          </button>
        </div>
      </div>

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
                src={displayImage}
                alt={brand || 'Advertisement'}
                fill
                className="object-cover rounded"
              />
            </div>
          </Dialog.Panel>
        </div>
      </Dialog>
    </>
  );
}
