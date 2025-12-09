'use client';

import React, { Fragment } from 'react';
import { Menu, Transition } from '@headlessui/react';
import { CiFilter } from 'react-icons/ci';

interface AdvertisementFilterProps {
  filterOption: string;
  setFilterOption: (option: string) => void;
  fromDate: string;
  setFromDate: (date: string) => void;
  toDate: string;
  setToDate: (date: string) => void;
  agencies: string[];
}

export default function AdvertisementFilter({
  filterOption,
  setFilterOption,
  fromDate,
  setFromDate,
  toDate,
  setToDate,
  agencies
}: AdvertisementFilterProps) {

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
        <Menu.Items className="absolute right-0 mt-2 w-72 origin-top-right divide-y divide-gray-100 rounded-md bg-white shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none z-10 max-h-[80vh] overflow-y-auto">
          <div className="p-4 space-y-4">
            {/* Agencies */}
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">Agencies</label>
              <select
                className="w-full text-sm border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                onChange={(e) => setFilterOption(e.target.value)}
                value={agencies.includes(filterOption) ? filterOption : ''}
              >
                <option value="">Select Agency...</option>
                {agencies.map((agency, index) => (
                  <option key={index} value={agency}>{agency}</option>
                ))}
              </select>
            </div>

            {/* Seasons */}
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">Seasons</label>
              <select
                className="w-full text-sm border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                onChange={(e) => setFilterOption(e.target.value)}
                value={['End of Year', 'New Year', 'Easter', 'Valentine', 'Eid', 'Christmas', 'otherseason'].includes(filterOption) ? filterOption : ''}
              >
                <option value="">Select Season...</option>
                <option value="End of Year">End of Year</option>
                <option value="New Year">New Year</option>
                <option value="Easter">Easter</option>
                <option value="Valentine">Valentine</option>
                <option value="Eid">Eid</option>
                <option value="Christmas">Christmas</option>
                <option value="otherseason">Other</option>
              </select>
            </div>

            {/* Category */}
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">Category</label>
              <select
                className="w-full text-sm border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                onChange={(e) => setFilterOption(e.target.value)}
                value={['education', 'finance', 'agriculture', 'government', 'technology', 'ecommerce', 'Beauty&cosmetics', 'business', 'beverages', 'othercategory'].includes(filterOption) ? filterOption : ''}
              >
                <option value="">Select Category...</option>
                <option value="education">Education</option>
                <option value="finance">Finance</option>
                <option value="agriculture">Agriculture</option>
                <option value="government">Government</option>
                <option value="technology">Technology</option>
                <option value="ecommerce">Ecommerce</option>
                <option value="Beauty&cosmetics">Beauty & cosmetics</option>
                <option value="business">Business</option>
                <option value="beverages">Beverages</option>
                <option value="othercategory">Other</option>
              </select>
            </div>

            <div className="border-t pt-4">
              <p className="text-xs font-medium text-gray-500 mb-2">Filter by Date</p>
              <div className="space-y-3">
                <div>
                  <label className="block text-xs text-gray-700">From</label>
                  <input
                    type="datetime-local"
                    className="w-full text-sm border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                    value={fromDate}
                    onChange={(e) => setFromDate(e.target.value)}
                  />
                </div>
                <div>
                  <label className="block text-xs text-gray-700">To</label>
                  <input
                    type="datetime-local"
                    className="w-full text-sm border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                    value={toDate}
                    onChange={(e) => setToDate(e.target.value)}
                  />
                </div>
              </div>
            </div>
          </div>
        </Menu.Items>
      </Transition>
    </Menu>
  );
}
