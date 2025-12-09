'use client';

import React, { Fragment } from 'react';
import { Menu, Transition } from '@headlessui/react';
import { useRouter } from 'next/navigation';
import { useUser } from '@/components/providers';
import { getDashboardRoute, cn } from '@/lib/utils';
import { useAuth } from '@/components/providers';
import { VscAccount } from 'react-icons/vsc';
import { IoMdArrowDropdown } from 'react-icons/io';

export default function ProfileTag() {
  const router = useRouter();
  const { user } = useUser();
  const { logout } = useAuth();

  if (!user) return null;

  const dashboardRoute = getDashboardRoute(user.account_type, user._id);

  const handleLogout = () => {
    logout();
    router.push('/');
  };

  const displayName = user.first_name || user.company_name;
  const profileImage = user.profile_photo_url || `https://ui-avatars.com/api/?name=${displayName}&background=random`;

  return (
    <Menu as="div" className="relative inline-block text-left">
      <div>
        <Menu.Button className="flex items-center gap-2 rounded-full bg-gray-50 p-1 px-2 hover:shadow-lg hover:ring-1 hover:ring-[#3874ff] transition-all duration-300 cursor-pointer">
          <img
            src={profileImage}
            alt={displayName}
            className="h-8 w-8 rounded-full object-cover"
          />
          <span className="text-sm font-medium text-gray-700 truncate max-w-[100px]">
            {displayName}
          </span>
          <IoMdArrowDropdown className="h-5 w-5 text-gray-500" />
        </Menu.Button>
      </div>

      <Transition
        as={Fragment}
        enter="transition ease-out duration-100"
        enterFrom="transform opacity-0 scale-95"
        enterTo="transform opacity-100 scale-100"
        leave="transition ease-in duration-75"
        leaveFrom="transform opacity-100 scale-100"
        leaveTo="transform opacity-0 scale-95"
      >
        <Menu.Items className="absolute right-0 mt-2 w-64 origin-top-right divide-y divide-gray-100 rounded-md bg-white shadow-lg ring-opacity-5 focus:outline-none z-50">
          <div className="px-4 py-3 text-center">
            <div className="flex flex-col items-center gap-2">
              <img
                src={profileImage}
                alt={displayName}
                className="h-16 w-16 rounded-full object-cover"
              />
              <p className="text-sm font-medium text-gray-900">{displayName}</p>
            </div>
          </div>
          <div className="py-1">
            <Menu.Item>
              {({ active }) => (
                <button
                  onClick={() => router.push(dashboardRoute)}
                  className={cn(
                    active ? 'bg-gray-100 text-gray-900' : 'text-gray-700',
                    'group flex w-full items-center px-4 py-2 text-sm gap-2'
                  )}
                >
                  <VscAccount className="h-5 w-5" />
                  Go to dashboard
                </button>
              )}
            </Menu.Item>
          </div>
          <div className="py-1">
            <Menu.Item>
              {({ active }) => (
                <button
                  onClick={handleLogout}
                  className={cn(
                    active ? 'bg-[#343838] text-white' : 'bg-[#343838] text-white',
                    'flex w-60 items-center justify-center px-4 py-2 text-sm m-2 rounded-md hover:bg-opacity-90'
                  )}
                >
                  LogOut
                </button>
              )}
            </Menu.Item>
          </div>
        </Menu.Items>
      </Transition>
    </Menu>
  );
}
