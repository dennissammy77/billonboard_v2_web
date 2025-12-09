'use client';

import React from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { TbExternalLink } from 'react-icons/tb';
import { Agency } from '@/types/agency';
import { useUser } from '@/components/providers';

interface AgencyCardProps {
  agency: Agency;
}

export default function AgencyCard({ agency }: AgencyCardProps) {
  const router = useRouter();
  const { user } = useUser();
  const { company_name, profile_photo_url, _id } = agency;

  const imgPlaceholder = 'https://firebasestorage.googleapis.com/v0/b/billonoard.appspot.com/o/profile_photo%2Fandroid-chrome-192x192.pngf512460f-12f4-4579-970a-8afb032bb687?alt=media&token=dcc45251-1db7-4a53-b0e3-feb5b43c30c5';

  const handleRoute = () => {
    router.push(`/agencies/agency?query=${_id}`);
  };

  return (
    <div className="w-full h-[250px] rounded-md shadow-md relative group overflow-hidden bg-white">
      <div className="relative w-full h-full">
        <Image
          src={profile_photo_url || imgPlaceholder}
          alt={company_name}
          fill
          className="object-cover rounded-md"
        />
      </div>

      <div className="absolute bottom-0 left-0 w-full p-2 text-white bg-gradient-to-t from-black/90 via-black/70 to-transparent rounded-b-md cursor-pointer transition-all duration-300 hover:bg-[#3874ff] hover:from-[#3874ff] hover:to-[#3874ff]">
        <p className="text-xl font-semibold truncate">{company_name}</p>
      </div>

      <div className="absolute top-2 right-2">
        <button
          onClick={handleRoute}
          className="p-1.5 bg-white/80 rounded-full hover:bg-[#3874ff] hover:text-white transition-colors shadow-sm"
          aria-label="View agency"
        >
          <TbExternalLink className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
