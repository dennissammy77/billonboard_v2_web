'use client';

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { useUser } from '@/components/providers';
import { useRouter } from 'next/navigation';
import { createBillboard } from '@/api/billboards';
import { ArrowLeftIcon } from '@heroicons/react/24/outline';
import Link from 'next/link';

const billboardSchema = yup.object().shape({
  name_of_billboard: yup.string().required('Billboard name is required'),
  description: yup.string().required('Description is required'),
  location: yup.string().required('Location is required'),
  latitude: yup.string().required('Latitude is required'),
  longitude: yup.string().required('Longitude is required'),
  number_of_sides: yup.number().required('Number of sides is required').min(1),
  billboard_type: yup.string().required('Type is required'),
  bob_rating: yup.number().min(0).max(5).default(0),
  // Agency details will be auto-filled but editable? No, should be fixed or auto-filled.
  // We'll just send them from user context.
});

export default function NewBillboardPage() {
  const { user } = useUser();
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: yupResolver(billboardSchema),
    defaultValues: {
      number_of_sides: 1,
      bob_rating: 0,
      billboard_type: 'Static',
    }
  });

  const onSubmit = async (data: any) => {
    if (!user) return;
    setSubmitting(true);
    setError('');

    const payload = {
      ...data,
      location_cord: {
        Latitude: data.latitude,
        Longitude: data.longitude
      },
      ad_agency_name: user.company_name || user.first_name,
      ad_agency_email: user.company_email || user.email,
      ad_agency_mobile: user.company_mobile || user.mobile,
      ad_agency_address: user.company_address || user.address,
      listed_by: {
        Name: user.first_name + ' ' + user.last_name,
        lister_id: user._id,
        account_type: user.account_type
      },
      currently_owned_by: {
        Name: user.company_name || user.first_name,
        owner_id: user._id,
        account_type: user.account_type
      },
      publish_status: false, // Draft by default
      verification_status: false,
      suspension_status: false,
    };

    try {
      await createBillboard(payload);
      router.push('/dashboard/agency/boards');
    } catch (err: any) {
      console.error(err);
      setError(err.response?.data?.message || 'Failed to create billboard');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="flex items-center gap-4">
        <Link href="/dashboard/agency/boards" className="text-gray-500 hover:text-gray-700">
          <ArrowLeftIcon className="h-6 w-6" />
        </Link>
        <h1 className="text-2xl font-bold text-gray-900">Add New Billboard</h1>
      </div>

      <div className="bg-white rounded-lg shadow-sm p-6">
        {error && (
          <div className="mb-4 p-4 bg-red-50 text-red-700 rounded-md">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="col-span-2">
              <label className="block text-sm font-medium text-gray-700">Billboard Name</label>
              <input
                {...register('name_of_billboard')}
                type="text"
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-[#3874ff] focus:ring-[#3874ff]"
              />
              <p className="mt-1 text-sm text-red-600">{errors.name_of_billboard?.message}</p>
            </div>

            <div className="col-span-2">
              <label className="block text-sm font-medium text-gray-700">Description</label>
              <textarea
                {...register('description')}
                rows={3}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-[#3874ff] focus:ring-[#3874ff]"
              />
              <p className="mt-1 text-sm text-red-600">{errors.description?.message}</p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">Location Name</label>
              <input
                {...register('location')}
                type="text"
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-[#3874ff] focus:ring-[#3874ff]"
              />
              <p className="mt-1 text-sm text-red-600">{errors.location?.message}</p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">Type</label>
              <select
                {...register('billboard_type')}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-[#3874ff] focus:ring-[#3874ff]"
              >
                <option value="Static">Static</option>
                <option value="Digital">Digital</option>
              </select>
              <p className="mt-1 text-sm text-red-600">{errors.billboard_type?.message}</p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">Latitude</label>
              <input
                {...register('latitude')}
                type="text"
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-[#3874ff] focus:ring-[#3874ff]"
              />
              <p className="mt-1 text-sm text-red-600">{errors.latitude?.message}</p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">Longitude</label>
              <input
                {...register('longitude')}
                type="text"
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-[#3874ff] focus:ring-[#3874ff]"
              />
              <p className="mt-1 text-sm text-red-600">{errors.longitude?.message}</p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">Number of Sides</label>
              <input
                {...register('number_of_sides')}
                type="number"
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-[#3874ff] focus:ring-[#3874ff]"
              />
              <p className="mt-1 text-sm text-red-600">{errors.number_of_sides?.message}</p>
            </div>
          </div>

          <div className="flex justify-end pt-4">
            <button
              type="submit"
              disabled={submitting}
              className="bg-[#3874ff] text-white px-6 py-2 rounded-md font-semibold hover:bg-blue-600 transition-colors disabled:opacity-50"
            >
              {submitting ? 'Creating...' : 'Create Billboard'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
