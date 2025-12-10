'use client';

import React, { useState } from 'react';
import { useUser } from '@/components/providers';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import apiClient from '@/api/client';
import Image from 'next/image';
import { TbCameraPlus } from 'react-icons/tb';

const profileSchema = yup.object().shape({
  first_name: yup.string().required('First name is required'),
  last_name: yup.string().required('Last name is required'),
  user_name: yup.string().required('Username is required'),
  email: yup.string().email('Invalid email').required('Email is required'),
  mobile: yup.string().required('Mobile is required'),
  address: yup.string().optional(),
  gender: yup.string().optional(),
  position: yup.string().optional(),
  company_name: yup.string().optional(),
  company_email: yup.string().email('Invalid email').optional(),
  company_mobile: yup.string().optional(),
  company_address: yup.string().optional(),
});

export default function ProfilePage() {
  const { user, refreshUser } = useUser();
  const [isEditing, setIsEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null);

  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: yupResolver(profileSchema),
    defaultValues: {
      first_name: user?.first_name || '',
      last_name: user?.last_name || '',
      user_name: user?.user_name || '',
      email: user?.email || '',
      mobile: user?.mobile || '',
      address: user?.address || '',
      gender: user?.gender || '',
      position: user?.position || '',
      company_name: user?.company_name || '',
      company_email: user?.company_email || '',
      company_mobile: user?.company_mobile || '',
      company_address: user?.company_address || '',
    }
  });

  const onSubmit = async (data: any) => {
    setSaving(true);
    setMessage(null);
    try {
      await apiClient.put('/api/clients/client/update', {
        _id: user?._id,
        ...data
      });
      await refreshUser();
      setMessage({ type: 'success', text: 'Profile updated successfully' });
      setIsEditing(false);
    } catch (error) {
      console.error(error);
      setMessage({ type: 'error', text: 'Failed to update profile' });
    } finally {
      setSaving(false);
    }
  };

  const imgPlaceholder = 'https://firebasestorage.googleapis.com/v0/b/billonoard.appspot.com/o/profile_photo%2Fandroid-chrome-192x192.pngf512460f-12f4-4579-970a-8afb032bb687?alt=media&token=dcc45251-1db7-4a53-b0e3-feb5b43c30c5';

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">Profile Settings</h1>

      {/* Profile Header Card */}
      <div className="bg-white rounded-lg shadow-sm p-6 mb-6 flex items-center gap-6">
        <div className="relative w-24 h-24 rounded-full overflow-hidden bg-gray-100 border-2 border-gray-200">
          <Image
            src={user?.profile_photo_url || imgPlaceholder}
            alt="Profile"
            fill
            className="object-cover"
          />
          {isEditing && (
            <div className="absolute inset-0 bg-black/50 flex items-center justify-center cursor-pointer hover:bg-black/60 transition-colors">
              <TbCameraPlus className="text-white w-8 h-8" />
            </div>
          )}
        </div>
        <div>
          <h2 className="text-xl font-bold">{user?.first_name} {user?.last_name}</h2>
          <p className="text-gray-500">{user?.email}</p>
          <p className="text-sm text-gray-400 mt-1 capitalize">{user?.account_type}</p>
        </div>
        <div className="ml-auto">
          <button
            onClick={() => setIsEditing(!isEditing)}
            className={`px-4 py-2 rounded-md font-medium transition-colors ${isEditing
              ? 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              : 'bg-[#3874ff] text-white hover:bg-blue-600'
              }`}
          >
            {isEditing ? 'Cancel' : 'Edit Profile'}
          </button>
        </div>
      </div>

      {/* Edit Form */}
      {isEditing ? (
        <form onSubmit={handleSubmit(onSubmit)} className="bg-white rounded-lg shadow-sm p-6 space-y-6">
          {message && (
            <div className={`p-4 rounded-md ${message.type === 'success' ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'}`}>
              {message.text}
            </div>
          )}

          <div>
            <h3 className="text-lg font-semibold mb-4 border-b pb-2">Personal Details</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">First Name</label>
                <input {...register('first_name')} className="w-full rounded-md border-gray-300 shadow-sm focus:border-[#3874ff] focus:ring-[#3874ff]" />
                <p className="text-red-500 text-xs mt-1">{errors.first_name?.message as string}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Last Name</label>
                <input {...register('last_name')} className="w-full rounded-md border-gray-300 shadow-sm focus:border-[#3874ff] focus:ring-[#3874ff]" />
                <p className="text-red-500 text-xs mt-1">{errors.last_name?.message as string}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Username</label>
                <input {...register('user_name')} className="w-full rounded-md border-gray-300 shadow-sm focus:border-[#3874ff] focus:ring-[#3874ff]" />
                <p className="text-red-500 text-xs mt-1">{errors.user_name?.message as string}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                <input {...register('email')} disabled className="w-full rounded-md border-gray-300 bg-gray-50 shadow-sm focus:border-[#3874ff] focus:ring-[#3874ff]" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Mobile</label>
                <input {...register('mobile')} className="w-full rounded-md border-gray-300 shadow-sm focus:border-[#3874ff] focus:ring-[#3874ff]" />
                <p className="text-red-500 text-xs mt-1">{errors.mobile?.message as string}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Gender</label>
                <select {...register('gender')} className="w-full rounded-md border-gray-300 shadow-sm focus:border-[#3874ff] focus:ring-[#3874ff]">
                  <option value="">Select Gender</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="I would rather not say">I would rather not say</option>
                </select>
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">Address</label>
                <input {...register('address')} className="w-full rounded-md border-gray-300 shadow-sm focus:border-[#3874ff] focus:ring-[#3874ff]" />
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4 border-b pb-2">Company Details</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Company Name</label>
                <input {...register('company_name')} className="w-full rounded-md border-gray-300 shadow-sm focus:border-[#3874ff] focus:ring-[#3874ff]" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Company Email</label>
                <input {...register('company_email')} className="w-full rounded-md border-gray-300 shadow-sm focus:border-[#3874ff] focus:ring-[#3874ff]" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Company Mobile</label>
                <input {...register('company_mobile')} className="w-full rounded-md border-gray-300 shadow-sm focus:border-[#3874ff] focus:ring-[#3874ff]" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Position in Company</label>
                <input {...register('position')} className="w-full rounded-md border-gray-300 shadow-sm focus:border-[#3874ff] focus:ring-[#3874ff]" />
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">Company Address</label>
                <input {...register('company_address')} className="w-full rounded-md border-gray-300 shadow-sm focus:border-[#3874ff] focus:ring-[#3874ff]" />
              </div>
            </div>
          </div>

          <div className="flex justify-end pt-4">
            <button
              type="submit"
              disabled={saving}
              className="bg-[#3874ff] text-white px-6 py-2 rounded-md font-semibold hover:bg-blue-600 transition-colors disabled:opacity-50"
            >
              {saving ? 'Saving...' : 'Save Changes'}
            </button>
          </div>
        </form>
      ) : (
        <div className="space-y-6">
          {/* Read-only View */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h3 className="text-lg font-semibold mb-4 border-b pb-2">Personal Details</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-y-4 gap-x-8">
              <div>
                <span className="block text-sm text-gray-500">Full Name</span>
                <span className="font-medium">{user?.first_name} {user?.last_name}</span>
              </div>
              <div>
                <span className="block text-sm text-gray-500">Username</span>
                <span className="font-medium">{user?.user_name || '-'}</span>
              </div>
              <div>
                <span className="block text-sm text-gray-500">Email</span>
                <span className="font-medium">{user?.email}</span>
              </div>
              <div>
                <span className="block text-sm text-gray-500">Mobile</span>
                <span className="font-medium">{user?.mobile || '-'}</span>
              </div>
              <div>
                <span className="block text-sm text-gray-500">Gender</span>
                <span className="font-medium">{user?.gender || '-'}</span>
              </div>
              <div>
                <span className="block text-sm text-gray-500">Address</span>
                <span className="font-medium">{user?.address || '-'}</span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-6">
            <h3 className="text-lg font-semibold mb-4 border-b pb-2">Company Details</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-y-4 gap-x-8">
              <div>
                <span className="block text-sm text-gray-500">Company Name</span>
                <span className="font-medium">{user?.company_name || '-'}</span>
              </div>
              <div>
                <span className="block text-sm text-gray-500">Company Email</span>
                <span className="font-medium">{user?.company_email || '-'}</span>
              </div>
              <div>
                <span className="block text-sm text-gray-500">Company Mobile</span>
                <span className="font-medium">{user?.company_mobile || '-'}</span>
              </div>
              <div>
                <span className="block text-sm text-gray-500">Position</span>
                <span className="font-medium">{user?.position || '-'}</span>
              </div>
              <div className="md:col-span-2">
                <span className="block text-sm text-gray-500">Company Address</span>
                <span className="font-medium">{user?.company_address || '-'}</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
