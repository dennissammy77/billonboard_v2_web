'use client';

import React from 'react';
import { Bars3Icon } from '@heroicons/react/24/outline';
import { useUser } from '@/components/providers';
import Image from 'next/image';

interface HeaderProps {
  setSidebarOpen: (open: boolean) => void;
}

export default function Header({ setSidebarOpen }: HeaderProps) {
  const { user } = useUser();

  const imgPlaceholder = 'https://firebasestorage.googleapis.com/v0/b/billonoard.appspot.com/o/profile_photo%2Fandroid-chrome-192x192.pngf512460f-12f4-4579-970a-8afb032bb687?alt=media&token=dcc45251-1db7-4a53-b0e3-feb5b43c30c5';

  return (
    <div className="sticky top-0 z-40 flex h-16 shrink-0 items-center gap-x-4 border-b border-gray-200 bg-white px-4 shadow-sm sm:gap-x-6 sm:px-6 lg:px-8">
      <button
        type="button"
        className="-m-2.5 p-2.5 text-gray-700 lg:hidden"
        onClick={() => setSidebarOpen(true)}
      >
        <span className="sr-only">Open sidebar</span>
        <Bars3Icon className="h-6 w-6" aria-hidden="true" />
      </button>

      <div className="flex flex-1 gap-x-4 self-stretch lg:gap-x-6">
        <div className="flex flex-1" />
        <div className="flex items-center gap-x-4 lg:gap-x-6">
          <div className="flex items-center gap-x-4 px-6 py-3 text-sm font-semibold leading-6 text-gray-900">
            <div className="relative h-8 w-8 rounded-full bg-gray-50 overflow-hidden">
              <Image
                src={user?.profile_photo_url || imgPlaceholder}
                alt="Profile"
                fill
                className="object-cover"
              />
            </div>
            <span className="sr-only">Your profile</span>
            <span aria-hidden="true">{user?.first_name || user?.company_name || 'User'}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
