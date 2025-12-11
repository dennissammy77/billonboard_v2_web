'use client';

import React from 'react';
import { ArrowLeftIcon } from '@heroicons/react/24/outline';
import Link from 'next/link';
import AddBoardForm from '@/components/billboards/add-board-form';

export default function NewBillboardPage() {
  return (
    <div className="w-full mx-auto space-y-6">
      <div className="flex items-center gap-4">
        <Link href="/dashboard/agency/boards" className="text-gray-500 hover:text-gray-700">
          <ArrowLeftIcon className="h-6 w-6" />
        </Link>
        <h1 className="text-2xl font-bold text-gray-900">Create a new Billboard</h1>
      </div>

      <AddBoardForm />
    </div>
  );
}
