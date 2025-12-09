'use client';

import React, { Fragment } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useUser } from '@/components/providers';
import { Menu, Transition } from '@headlessui/react';
import { MdExplore } from 'react-icons/md';
import { FaChevronDown } from 'react-icons/fa';
import { FaChalkboardUser } from 'react-icons/fa6';
import ProfileTag from './profile-tag';
import MobileMenu from './mobile-menu';
import { cn } from '@/lib/utils';

export default function Header() {
  const router = useRouter();
  const { user } = useUser();

  const navLinks = [
    { name: 'Sign In', link: '/auth/signin' },
  ];

  const NavItem = ({ icon: Icon, text, onClick, href }: any) => {
    const content = (
      <div
        className="flex items-center gap-2 px-2 py-1 rounded-sm cursor-pointer text-gray-700 hover:bg-[#343838] hover:text-white hover:shadow-sm transition-all duration-500"
        onClick={onClick}
      >
        <Icon className="h-4 w-4" />
        <span>{text}</span>
      </div>
    );

    if (href) {
      return <Link href={href}>{content}</Link>;
    }
    return content;
  };

  return (
    <header className="sticky top-0 left-0 z-[2000] bg-white px-4 md:px-8 py-4 shadow-sm w-full">
      <div className="flex items-center justify-between max-w-7xl mx-auto">
        {/* Logo */}
        <div
          className="flex items-center gap-4 cursor-pointer"
          onClick={() => router.push('/')}
        >
          <Image
            src="/boblogo.png"
            alt="BillonBoard Logo"
            width={24}
            height={24}
            className="w-6 h-6 object-contain"
          />
          <span className="text-xl font-bold text-[#6e7891]">BillonBoard</span>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-3 text-sm font-medium">
          {user ? (
            <div className="flex items-center gap-2">
              <NavItem
                icon={MdExplore}
                text="Explore boards"
                onClick={() => router.push('/billboards/all')}
              />
              <NavItem
                icon={FaChalkboardUser}
                text="Explore Agencies"
                onClick={() => router.push('/agencies/all')}
              />
              <ProfileTag />
            </div>
          ) : (
            <div className="flex items-center gap-4">
              <Link href="/billboards/all">
                <NavItem
                  icon={MdExplore}
                  text="Explore boards"
                />
              </Link>
              <Link href="/agencies/all">
                <NavItem
                  icon={FaChalkboardUser}
                  text="Explore Agencies"
                />
              </Link>

              {navLinks.map((link, index) => (
                <Link key={index} href={link.link}>
                  <span className="px-2 py-1 rounded-sm cursor-pointer text-gray-700 hover:bg-[#343838] hover:text-white hover:shadow-sm transition-all duration-500">
                    {link.name}
                  </span>
                </Link>
              ))}

              <Link href="/auth/signup">
                <button className="bg-[#3874ff] text-white px-4 py-2 rounded-md text-sm font-bold hover:shadow-lg transition-shadow">
                  Free Sign Up
                </button>
              </Link>
            </div>
          )}
        </div>

        {/* Mobile Navigation */}
        <div className="flex md:hidden items-center gap-2">
          <Menu as="div" className="relative inline-block text-left">
            <Menu.Button className="inline-flex items-center gap-2 px-4 py-2 bg-gray-100 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-200 focus:outline-none">
              Explore
              <FaChevronDown className="h-3 w-3" />
            </Menu.Button>
            <Transition
              as={Fragment}
              enter="transition ease-out duration-100"
              enterFrom="transform opacity-0 scale-95"
              enterTo="transform opacity-100 scale-100"
              leave="transition ease-in duration-75"
              leaveFrom="transform opacity-100 scale-100"
              leaveTo="transform opacity-0 scale-95"
            >
              <Menu.Items className="absolute right-0 mt-2 w-56 origin-top-right divide-y divide-gray-100 rounded-md bg-white shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none z-50">
                <div className="py-1">
                  <Menu.Item>
                    {({ active }) => (
                      <button
                        onClick={() => router.push('/billboards/all')}
                        className={cn(
                          active ? 'bg-gray-100 text-gray-900' : 'text-gray-700',
                          'group flex w-full items-center px-4 py-2 text-sm gap-2'
                        )}
                      >
                        <MdExplore className="h-6 w-6" />
                        Explore Billboards
                      </button>
                    )}
                  </Menu.Item>
                  <Menu.Item>
                    {({ active }) => (
                      <button
                        onClick={() => router.push('/agencies/all')}
                        className={cn(
                          active ? 'bg-gray-100 text-gray-900' : 'text-gray-700',
                          'group flex w-full items-center px-4 py-2 text-sm gap-2'
                        )}
                      >
                        <FaChalkboardUser className="h-6 w-6" />
                        Explore Agencies
                      </button>
                    )}
                  </Menu.Item>
                </div>
              </Menu.Items>
            </Transition>
          </Menu>
          <MobileMenu />
        </div>
      </div>
    </header>
  );
}
