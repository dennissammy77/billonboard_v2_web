'use client';

import React from 'react';
import { Menu, Transition } from '@headlessui/react';
import { Fragment } from 'react';
import { CiFilter } from 'react-icons/ci';
import { useUser } from '@/components/providers';
import { cn } from '@/lib/utils';

interface BoardFilterProps {
  filterOption: string;
  setFilterOption: (option: string) => void;
}

export default function BoardFilter({ filterOption, setFilterOption }: BoardFilterProps) {
  const { user } = useUser();

  return (
    <Menu as="div" className="relative inline-block text-left">
      <div>
        <Menu.Button className="inline-flex w-full justify-center items-center gap-2 rounded-md bg-white px-4 py-2 text-sm font-medium text-gray-700 shadow-sm hover:bg-gray-50 border border-gray-300 focus:outline-none">
          Filter
          <CiFilter className="h-5 w-5" />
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
        <Menu.Items className="absolute right-0 mt-2 w-56 origin-top-right divide-y divide-gray-100 rounded-md bg-white shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none z-10">
          <div className="py-1">
            <Menu.Item>
              {({ active }) => (
                <button
                  onClick={() => setFilterOption('all')}
                  className={cn(
                    active ? 'bg-gray-100 text-gray-900' : 'text-gray-700',
                    'group flex w-full items-center px-4 py-2 text-sm'
                  )}
                >
                  All
                </button>
              )}
            </Menu.Item>
          </div>
          <div className="py-1">
            <Menu.Item>
              {({ active }) => (
                <button
                  onClick={() => setFilterOption('available')}
                  className={cn(
                    active ? 'bg-gray-100 text-gray-900' : 'text-gray-700',
                    'group flex w-full items-center px-4 py-2 text-sm'
                  )}
                >
                  Availability
                </button>
              )}
            </Menu.Item>
          </div>

          {(user?.account_type === 'agency' || user?.account_type === 'footsoldier' || user?.account_type === 'admin') && (
            <div className="py-1 px-4">
              <p className="text-xs text-gray-500 mb-1">Publish Status</p>
              <select
                className="w-full text-sm border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                onChange={(e) => setFilterOption(e.target.value)}
                value={['draft', 'published'].includes(filterOption) ? filterOption : ''}
              >
                <option value="">Select...</option>
                <option value="draft">Draft</option>
                <option value="published">Published</option>
              </select>
            </div>
          )}

          {user?.account_type === 'admin' && (
            <div className="py-1 px-4">
              <p className="text-xs text-gray-500 mb-1">Billboard Status</p>
              <select
                className="w-full text-sm border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                onChange={(e) => setFilterOption(e.target.value)}
                value={['suspended', 'verified', 'unverified'].includes(filterOption) ? filterOption : ''}
              >
                <option value="">Select...</option>
                <option value="suspended">Suspended</option>
                <option value="verified">Verified</option>
                <option value="unverified">UnVerified</option>
              </select>
            </div>
          )}
        </Menu.Items>
      </Transition>
    </Menu>
  );
}
