'use client';

import React from 'react';
import Link from 'next/link';
import { FaFacebookF, FaInstagram, FaLinkedin } from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6';

export default function Footer() {
  return (
    <footer className="w-full flex flex-col sm:flex-row items-center justify-between px-6 py-4 bg-white">
      <Link href="/" className="text-xl font-bold text-gray-600">
        BillOnBoard
      </Link>

      <p className="py-2 sm:py-0 text-gray-800">
        All rights reserved
      </p>

      <div className="flex gap-3 mx-[-8px]">
        <Link
          href="https://www.linkedin.com/company/bill-on-board/"
          className="mx-2 text-gray-600 hover:text-gray-500 transition-colors"
          aria-label="LinkedIn"
        >
          <FaLinkedin className="w-6 h-6" />
        </Link>
        <Link
          href="https://twitter.com/Billonboardke"
          className="mx-2 text-gray-600 hover:text-gray-500 transition-colors"
          aria-label="Twitter"
        >
          <FaXTwitter className="w-6 h-6" />
        </Link>
        <Link
          href="https://www.facebook.com/Billonboards/"
          className="mx-2 text-gray-600 hover:text-gray-500 transition-colors"
          aria-label="Facebook"
        >
          <FaFacebookF className="w-6 h-6" />
        </Link>
        <Link
          href="https://www.instagram.com/bill.onboard/"
          className="mx-2 text-gray-600 hover:text-gray-500 transition-colors"
          aria-label="Instagram"
        >
          <FaInstagram className="w-6 h-6" />
        </Link>
      </div>
    </footer>
  );
}
