'use client';

import React, { Fragment } from 'react';
import { Menu, Transition } from '@headlessui/react';
import { useRouter } from 'next/navigation';
import { useUser } from '@/components/providers';
import { useAuth } from '@/components/providers';
import { getDashboardRoute, cn } from '@/lib/utils';
import { IoMenu } from 'react-icons/io5';
import { VscAccount } from 'react-icons/vsc';

export default function MobileMenu() {
  const router = useRouter();
  const { user } = useUser();
  const { logout } = useAuth();

  const handleLogout = () => {
    logout();
    router.push('/');
  };

  const displayName = user?.first_name || user?.company_name;
  const profileImage = user?.profile_photo_url || `https://ui-avatars.com/api/?name=${displayName}&background=random`;
  const dashboardRoute = user ? getDashboardRoute(user.account_type, user._id) : '/dashboard';

  return (
    <Menu as="div" className="relative inline-block text-left md:hidden">
      <div>
        <Menu.Button className="flex items-center justify-center rounded-full p-2 text-gray-700 hover:bg-gray-100 focus:outline-none">
          <IoMenu className="h-8 w-8" />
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
        <Menu.Items className="absolute right-0 mt-2 w-64 origin-top-right divide-y divide-gray-100 rounded-md bg-white shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none z-50">
          {user ? (
            <>
              <div className="px-4 py-3">
                <div className="flex items-center gap-3">
                  <img
                    src={profileImage}
                    alt={displayName}
                    className="h-10 w-10 rounded-full object-cover"
                  />
                  <p className="text-sm font-medium text-gray-900 truncate">
                    {displayName}
                  </p>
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
              <div className="p-2">
                <Menu.Item>
                  {({ active }) => (
                    <button
                      onClick={handleLogout}
                      className="w-full bg-[#343838] text-white rounded-md px-4 py-2 text-sm hover:bg-opacity-90"
                    >
                      LogOut
                    </button>
                  )}
                </Menu.Item>
              </div>
            </>
          ) : (
            <div className="p-4 flex flex-col gap-3">
              <div className="flex flex-col items-center justify-center py-4">
                <p className="text-sm text-gray-500 text-center">
                  Sign in to <br /> view profile
                </p>
              </div>
              <div className="flex flex-col gap-2">
                <Menu.Item>
                  {({ active }) => (
                    <button
                      onClick={() => router.push('/auth/signin')}
                      className="w-full bg-[#343838] text-white rounded-md px-4 py-2 text-sm hover:bg-opacity-90"
                    >
                      Sign In
                    </button>
                  )}
                </Menu.Item>
                <div className="relative flex items-center py-1">
                  <div className="flex-grow border-t border-gray-300"></div>
                  <span className="flex-shrink-0 mx-4 text-gray-400 text-xs">or</span>
                  <div className="flex-grow border-t border-gray-300"></div>
                </div>
                <Menu.Item>
                  {({ active }) => (
                    <button
                      onClick={() => router.push('/auth/signup')}
                      className="w-full bg-[#3874ff] text-white rounded-md px-4 py-2 text-sm hover:bg-blue-600"
                    >
                      Sign Up for free
                    </button>
                  )}
                </Menu.Item>
              </div>
            </div>
          )}
        </Menu.Items>
      </Transition>
    </Menu>
  );
}
