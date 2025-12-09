'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import CardWrapper from '@/components/auth/card-wrapper';
import { FormStatus } from '@/components/auth/form-status';
import { signIn } from '@/api/auth';
import { useUser } from '@/components/providers';

export default function SignInPage() {
  const router = useRouter();
  const { refreshUser } = useUser();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [inputError, setInputError] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formStatusMessage, setFormStatusMessage] = useState('');
  const [formStatusStatus, setFormStatusStatus] = useState<'success' | 'error' | 'warning'>('warning');

  const validateInputs = () => {
    setIsSubmitting(true);
    const validRegex = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*$/;

    if (password && email) {
      if (!email.match(validRegex)) {
        setFormStatusMessage('Use a valid email format e.g example@company.com');
        setFormStatusStatus('warning');
        setIsSubmitting(false);
        return;
      } else {
        handleSignIn();
      }
    } else {
      setInputError(true);
      setFormStatusMessage('Required fields need to be filled');
      setFormStatusStatus('warning');
      setIsSubmitting(false);
      return;
    }
  };

  const handleSignIn = async () => {
    try {
      const response = await signIn({ email, password });
      setFormStatusMessage('SignIn successful');
      setFormStatusStatus('success');
      await refreshUser();
      router.push('/');
    } catch (err: any) {
      setFormStatusMessage(`Error while signing into your account: ${err?.response?.data}`);
      setFormStatusStatus('error');
    } finally {
      setInputError(false);
      setIsSubmitting(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    validateInputs();
  };

  return (
    <CardWrapper
      headerLabel="Welcome back"
      backButtonLabel="Don't have an account?"
      backButtonHref="/auth/signup"
    >
      <form onSubmit={handleSubmit}>
        {/* Email */}
        <div className="mt-1">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Email <span className="text-red-500">*</span>
          </label>
          <input
            type="email"
            placeholder="johndoe@email.com"
            disabled={isSubmitting}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-3 py-2 bg-gray-100 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:bg-white"
            required
          />
          {inputError && email === '' && (
            <p className="text-sm text-red-600 mt-1">Email is required.</p>
          )}
        </div>

        {/* Password */}
        <div className="mt-4">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Password <span className="text-red-500">*</span>
          </label>
          <div className="relative">
            <input
              type={showPassword ? 'text' : 'password'}
              placeholder="Enter password"
              disabled={isSubmitting}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-3 py-2 pr-16 bg-gray-100 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:bg-white"
              required
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-2 top-1/2 -translate-y-1/2 px-2 py-1 text-sm bg-white rounded"
            >
              {showPassword ? '👁️' : '👁️‍🗨️'}
            </button>
          </div>
          {inputError && password === '' && (
            <p className="text-sm text-red-600 mt-1">Password is required.</p>
          )}
        </div>

        <FormStatus message={formStatusMessage} status={formStatusStatus} />

        {isSubmitting ? (
          <button
            type="button"
            disabled
            className="w-full mt-4 py-2 px-4 bg-gray-200 text-gray-500 rounded-md"
          >
            Signing you in...
          </button>
        ) : (
          <button
            type="submit"
            disabled={formStatusStatus === 'success'}
            className="w-full mt-4 py-2 px-4 bg-[#05232e] text-white rounded-md hover:bg-[#05232e]/90 disabled:opacity-50"
          >
            Login
          </button>
        )}

        <p
          className="text-sm text-red-600 mt-4 cursor-pointer hover:underline"
          onClick={() => router.push('/auth/password-reset')}
        >
          Forgot password?
        </p>
      </form>
    </CardWrapper>
  );
}
