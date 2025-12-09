'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import CardWrapper from '@/components/auth/card-wrapper';
import { FormStatus } from '@/components/auth/form-status';
import { signUp } from '@/api/auth';
import { useUser } from '@/components/providers';

export default function SignUpPage() {
  const router = useRouter();
  const { refreshUser } = useUser();

  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [accountType, setAccountType] = useState('client');
  const [showPassword, setShowPassword] = useState(false);
  const [inputError, setInputError] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formStatusMessage, setFormStatusMessage] = useState('');
  const [formStatusStatus, setFormStatusStatus] = useState<'success' | 'error' | 'warning'>('warning');

  const validateInputs = () => {
    setIsSubmitting(true);
    const EmailRegex = /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;

    if (password && firstName && lastName && email && confirmPassword) {
      if (!email.match(EmailRegex)) {
        setFormStatusMessage('Use a valid email format e.g example@company.com');
        setFormStatusStatus('warning');
        setIsSubmitting(false);
        return;
      } else if (password !== confirmPassword) {
        setFormStatusMessage('You need to provide passwords that match.');
        setFormStatusStatus('warning');
        setIsSubmitting(false);
        return;
      } else {
        handleSignUp();
      }
    } else {
      setInputError(true);
      setFormStatusMessage('Required fields need to be filled');
      setFormStatusStatus('warning');
      setIsSubmitting(false);
      return;
    }
  };

  const handleSignUp = async () => {
    try {
      const payload = {
        first_name: firstName,
        last_name: lastName,
        email,
        password,
        account_type: accountType,
      };
      const response = await signUp(payload);
      setFormStatusMessage('Account created successfully');
      setFormStatusStatus('success');
      await refreshUser();
      router.push('/');
    } catch (err: any) {
      setFormStatusMessage(`Error in creating your account: ${err?.response?.data}`);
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
      headerLabel="Create an Account today"
      backButtonLabel="Already have an account?"
      backButtonHref="/auth/signin"
    >
      <form onSubmit={handleSubmit}>
        {/* First and Last Name */}
        <div className="flex gap-2">
          <div className="mt-1 flex-1">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              First name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              placeholder="john"
              disabled={isSubmitting}
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              className="w-full px-3 py-2 bg-gray-100 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:bg-white"
              required
            />
            {inputError && firstName === '' && (
              <p className="text-sm text-red-600 mt-1">Name is required.</p>
            )}
          </div>

          <div className="mt-1 flex-1">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Last name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              placeholder="doe"
              disabled={isSubmitting}
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
              className="w-full px-3 py-2 bg-gray-100 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:bg-white"
              required
            />
            {inputError && lastName === '' && (
              <p className="text-sm text-red-600 mt-1">Name is required.</p>
            )}
          </div>
        </div>

        {/* Email */}
        <div className="mt-4">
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

        {/* Account Type */}
        <div className="my-3">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            How will you use our platform? <span className="text-red-500">*</span>
          </label>
          <select
            value={accountType}
            onChange={(e) => setAccountType(e.target.value)}
            className="w-full px-3 py-2 bg-gray-100 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary my-4"
          >
            <option value="client">I am looking for billboards</option>
            <option value="agency">I have a billboard agency</option>
            <option value="footsoldier">I can list billboards</option>
          </select>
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

        {/* Confirm Password */}
        <div className="mt-4">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Confirm Password <span className="text-red-500">*</span>
          </label>
          <div className="relative">
            <input
              type={showPassword ? 'text' : 'password'}
              placeholder="Confirm password"
              disabled={isSubmitting}
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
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
          {inputError && confirmPassword === '' && (
            <p className="text-sm text-red-600 mt-1">You need to confirm your password.</p>
          )}
        </div>

        <FormStatus message={formStatusMessage} status={formStatusStatus} />

        {isSubmitting ? (
          <button
            type="button"
            disabled
            className="w-full mt-4 py-2 px-4 bg-gray-200 text-gray-500 rounded-md"
          >
            Creating your account...
          </button>
        ) : (
          <button
            type="submit"
            disabled={formStatusStatus === 'success'}
            className="w-full mt-4 py-2 px-4 bg-[#05232e] text-white rounded-md hover:bg-[#05232e]/90 disabled:opacity-50"
          >
            SignUp
          </button>
        )}

        <p className="text-sm my-4">
          By signing up you agree to our{' '}
          <Link href="/terms" className="text-blue-600 underline">
            terms and conditions
          </Link>
        </p>
      </form>
    </CardWrapper>
  );
}
