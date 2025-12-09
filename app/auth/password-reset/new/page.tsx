'use client';

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { useRouter, useSearchParams } from 'next/navigation';
import AuthLayout from '@/components/auth/auth-layout';
import { Button, Input } from '@/components/ui';
import { userPasswordResetToNew } from '@/api/auth';
import CardWrapper from '@/components/auth/card-wrapper';

const schema = yup.object({
  password: yup
    .string()
    .min(8, 'Password must be at least 8 characters')
    .required('Password is required'),
  confirmPassword: yup
    .string()
    .oneOf([yup.ref('password')], 'Passwords must match')
    .required('Confirm password is required'),
});

type FormData = yup.InferType<typeof schema>;

export default function NewPasswordPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const email = searchParams.get('email') || '';
  const code = searchParams.get('code') || '';

  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({
    resolver: yupResolver(schema),
  });

  const onSubmit = async (data: FormData) => {
    setError('');
    setIsLoading(true);

    try {
      const result = await userPasswordResetToNew({ password: data.password }, email);

      if (result.data?.error) {
        setError(result.data.message || 'Failed to reset password');
      } else {
        // Password reset successful, redirect to login
        router.push('/auth/signin?reset=success');
      }
    } catch (err: any) {
      setError(err.response?.data?.message || 'An unexpected error occurred');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <CardWrapper
      headerLabel="Enter your new password"
      backButtonLabel="Log back in"
      backButtonHref="/auth/signin"
    >
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-md text-sm">
            {error}
          </div>
        )}

        <Input
          label="New password"
          type="password"
          autoComplete="new-password"
          helperText="Must be at least 8 characters"
          error={errors.password?.message}
          {...register('password')}
        />

        <Input
          label="Confirm new password"
          type="password"
          autoComplete="new-password"
          error={errors.confirmPassword?.message}
          {...register('confirmPassword')}
        />
        <button
          type="submit"
          onClick={handleSubmit(onSubmit)}
          disabled={isLoading}
          className="w-full mt-4 py-2 px-4 bg-[#05232e] text-white rounded-md hover:bg-[#05232e]/90 disabled:opacity-50"
        >
          Reset password
        </button>
      </form>
    </CardWrapper>
  );
}
