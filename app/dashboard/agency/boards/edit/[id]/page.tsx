'use client';

import React, { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeftIcon } from '@heroicons/react/24/outline';
import { Billboard } from '@/types/billboard';
import { getBillboardById } from '@/api/billboards';
import EditBoardForm from '@/components/billboards/edit-board-form';

export default function AgencyEditBoardPage() {
  const params = useParams();
  const boardId = params?.id as string;

  const [billboard, setBillboard] = useState<Billboard | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      if (!boardId) return;
      setLoading(true);
      try {
        const data = await getBillboardById(boardId, 'agency');
        if (data) {
          setBillboard(data);
        }
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [boardId]);

  if (!boardId) {
    return <div className="p-6">Invalid billboard</div>;
  }

  if (loading) {
    return <div className="p-6">Loading billboard...</div>;
  }

  if (!billboard) {
    return <div className="p-6">Billboard not found</div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Link
          href={`/dashboard/agency/boards/${boardId}`}
          className="p-2 hover:bg-gray-100 rounded-full transition-colors"
        >
          <ArrowLeftIcon className="h-5 w-5 text-gray-500" />
        </Link>
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Edit Billboard</h1>
          <p className="text-sm text-gray-500">{billboard.name_of_billboard}</p>
        </div>
      </div>

      <EditBoardForm billboard={billboard} />
    </div>
  );
}
