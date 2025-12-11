import React, { useState, useEffect } from 'react';
import { useForm, useFieldArray } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { useUser } from '@/components/providers';
import { useRouter } from 'next/navigation';
import { createBillboard } from '@/api/billboards';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { MapPinIcon } from '@heroicons/react/24/outline';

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

export default function AddBoardForm() {
  const { user } = useUser();
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);
  const [gettingLocation, setGettingLocation] = useState(false);
  const [error, setError] = useState('');

  const { register, control, handleSubmit, watch, setValue, reset, formState: { errors } } = useForm({
    resolver: yupResolver(billboardSchema),
    defaultValues: {
      number_of_sides: 1,
      bob_rating: 0,
      billboard_type: 'Static',
      sides: [{ ref_id: 1, orientation: '' }]
    }
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: "sides"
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

  const handleGetLocation = () => {
    if (!navigator.geolocation) {
      setError('Geolocation is not supported by your browser');
      return;
    }

    setGettingLocation(true);
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setValue('latitude', position.coords.latitude.toString());
        setValue('longitude', position.coords.longitude.toString());
        setGettingLocation(false);
      },
      (err) => {
        console.error(err);
        setError('Unable to retrieve your location');
        setGettingLocation(false);
      }
    );
  };

  const onSubmit = async (data: any) => {
    if (!user) return;
    setSubmitting(true);
    setError('');

    const payload = {
      ...data,
      location_cord: {
        Latitude: data.latitude || '',
        Longitude: data.longitude || ''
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
            <div className="relative flex justify-center text-xs uppercase my-6">
              <span className="bg-white px-2 text-gray-500">Or</span>
            </div>
            <button
              type="button"
              onClick={handleGetLocation}
              disabled={gettingLocation}
              className="flex items-center justify-center gap-1 text-sm text-blue-600 hover:underline disabled:cursor-not-allowed disabled:text-gray-400 mb-[2px]"
              title="Get Current Location"
            >
              <p className="mt-1 text-xs text-center text-gray-500 underline">select your current location.</p>
            </button>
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
                    {...register(`sides.${index}.orientation`)}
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
            onClick={() => reset()}
            disabled={submitting}
            className="text-gray-600 hover:text-gray-800"
          >
            Clear
          </Button>
          <Button
            type="submit"
            disabled={submitting}
            className="bg-[#3874ff] hover:bg-blue-600 text-white"
          >
            {submitting ? 'Creating...' : 'Create Billboard'}
          </Button>
        </div>
      </form>
    </div>
  );
}
