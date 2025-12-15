'use client';

import React, { useEffect, useState } from 'react';
import { useForm, useFieldArray } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { useRouter } from 'next/navigation';
import { Billboard } from '@/types/billboard';
import { updateBillboard } from '@/api/billboards';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

const billboardSchema = yup.object().shape({
  name_of_billboard: yup.string().required('Billboard name is required'),
  description: yup.string().required('Description is required'),
  location: yup.string().required('Location is required'),
  latitude: yup.string().notRequired(),
  longitude: yup.string().notRequired(),
  number_of_sides: yup.number().required('Number of sides is required').min(1),
  billboard_type: yup.string().required('Type is required'),
  bob_rating: yup.number().min(0).max(5).default(0),
  sides: yup.array().of(
    yup.object().shape({
      ref_id: yup.mixed().required(),
      orientation: yup.string().required('Orientation is required'),
    })
  ),
});

export type EditBoardFormValues = yup.InferType<typeof billboardSchema>;

interface EditBoardFormProps {
  billboard: Billboard;
}

export default function EditBoardForm({ billboard }: EditBoardFormProps) {
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const {
    register,
    control,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<EditBoardFormValues>({
    resolver: yupResolver(billboardSchema),
    defaultValues: {
      name_of_billboard: billboard.name_of_billboard,
      description: billboard.description || '',
      location: billboard.location,
      latitude: billboard.location_cord?.Latitude || '',
      longitude: billboard.location_cord?.Longitude || '',
      number_of_sides: billboard.number_of_sides || billboard.sides?.length || 1,
      billboard_type: billboard.billboard_type || 'Static',
      bob_rating: billboard.bob_rating || 0,
      sides: (billboard.sides && billboard.sides.length > 0
        ? billboard.sides
        : (billboard.number_of_sides
          ? Array.from({ length: billboard.number_of_sides }, (_, i) => ({ ref_id: i + 1, orientation: '' }))
          : [{ ref_id: 1, orientation: '' }]
        )) as any,
    },
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: 'sides',
  });

  const numberOfSides = watch('number_of_sides');

  useEffect(() => {
    const currentSides = fields.length;
    const targetSides = numberOfSides || 0;

    if (targetSides > currentSides) {
      for (let i = currentSides; i < targetSides; i++) {
        append({ ref_id: i + 1, orientation: '' });
      }
    } else if (targetSides < currentSides) {
      for (let i = currentSides; i > targetSides; i--) {
        remove(i - 1);
      }
    }
  }, [numberOfSides, append, remove, fields.length]);

  const onSubmit = async (data: EditBoardFormValues) => {
    setSubmitting(true);
    setError('');

    const payload = {
      ...data,
      location_cord: {
        Latitude: data.latitude || '',
        Longitude: data.longitude || '',
      },
      sides: data.sides.map((side, index) => ({
        ...side,
        ref_id: index + 1,
      })),
    };

    try {
      await updateBillboard(billboard._id, payload);
      router.push(`/dashboard/agency/boards/${billboard._id}`);
    } catch (err: any) {
      console.error(err);
      setError(err?.response?.data?.message || 'Failed to update billboard');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-sm p-6">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="col-span-2">
            <Input
              label="Billboard Name *"
              placeholder="e.g. Highway 101 Northbound"
              {...register('name_of_billboard')}
              error={errors.name_of_billboard?.message}
            />
          </div>

          <div className="col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-1">Description *</label>
            <textarea
              {...register('description')}
              rows={3}
              placeholder="Describe the billboard visibility, traffic, etc."
              className={`flex w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent disabled:cursor-not-allowed disabled:opacity-50 ${errors.description ? 'border-red-500 focus:ring-red-500' : ''}`}
            />
            {errors.description && (
              <p className="mt-1 text-sm text-red-600">{errors.description.message}</p>
            )}
          </div>

          <div className="col-span-2">
            <Input
              label="Location Name *"
              placeholder="e.g. San Francisco, CA"
              {...register('location')}
              error={errors.location?.message}
            />
          </div>

          <div className="col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-1">Type *</label>
            <select
              {...register('billboard_type')}
              className={`flex h-10 w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent disabled:cursor-not-allowed disabled:opacity-50 ${errors.billboard_type ? 'border-red-500 focus:ring-red-500' : ''}`}
            >
              <option value="Static">Static</option>
              <option value="Digital">Digital</option>
              <option value="2D">2D</option>
              <option value="3D">3D</option>
            </select>
            {errors.billboard_type && (
              <p className="mt-1 text-sm text-red-600">{errors.billboard_type.message}</p>
            )}
          </div>

          <div className="col-span-2">
            <div className="flex items-end gap-4">
              <Input
                label="Latitude"
                placeholder="e.g. 37.7749"
                {...register('latitude')}
                error={errors.latitude?.message}
              />
              <Input
                label="Longitude"
                placeholder="e.g. -122.4194"
                {...register('longitude')}
                error={errors.longitude?.message}
              />
            </div>
          </div>

          <div className="col-span-2">
            <Input
              label="Number of Sides *"
              type="number"
              placeholder="e.g. 1"
              {...register('number_of_sides')}
              error={errors.number_of_sides?.message}
            />
          </div>

          {/* Dynamic Side Fields */}
          <div className="col-span-2 space-y-4">
            <label className="block text-sm font-medium text-gray-700">Side Orientations *</label>
            {fields.map((field, index) => (
              <div key={field.id} className="flex gap-4 items-start">
                <div className="w-20">
                  <Input
                    label="Side"
                    value={index + 1}
                    readOnly
                    className="bg-gray-50"
                  />
                </div>
                <div className="flex-1">
                  <Input
                    label="Orientation *"
                    placeholder="e.g. Facing North"
                    {...register(`sides.${index}.orientation` as const)}
                    error={errors.sides?.[index]?.orientation?.message}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {error && (
          <div className="mb-4 p-4 bg-red-50 text-red-700 rounded-md">
            {error}
          </div>
        )}

        <div className="flex justify-end pt-4 gap-4">
          <Button
            type="button"
            variant="outline"
            onClick={() => router.back()}
            disabled={submitting}
            className="text-gray-600 hover:text-gray-800"
          >
            Cancel
          </Button>
          <Button
            type="submit"
            disabled={submitting}
            className="bg-[#3874ff] hover:bg-blue-600 text-white"
          >
            {submitting ? 'Saving...' : 'Save Changes'}
          </Button>
        </div>
      </form>
    </div>
  );
}
