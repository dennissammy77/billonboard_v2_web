'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import CardWrapper from '@/components/auth/card-wrapper';
import { FormStatus } from '@/components/auth/form-status';
import { sendOTPCodeToUser } from '@/api/auth';

export default function PasswordResetPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [inputError, setInputError] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formStatusMessage, setFormStatusMessage] = useState('');
  const [formStatusStatus, setFormStatusStatus] = useState<'success' | 'error' | 'warning'>('warning');

  const validateInputs = () => {
    setIsSubmitting(true);
    const validRegex = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*$/;

    if (email) {
      if (!email.match(validRegex)) {
        setFormStatusMessage('Use a valid email format e.g example@company.com');
        setFormStatusStatus('warning');
        setIsSubmitting(false);
        return;
      } else {
        handleSendCode();
      }
    } else {
      setInputError(true);
      setFormStatusMessage('Email is required');
      setFormStatusStatus('warning');
      setIsSubmitting(false);
      return;
    }
  };

  const handleSendCode = async () => {
    try {
      const result = await sendOTPCodeToUser(email);

      if (result.data?.error) {
        setFormStatusMessage(`Error!: ${result.data.message}`);
        setFormStatusStatus('warning');
      } else {
        setFormStatusMessage('Success!: Code sent successfully');
        setFormStatusStatus('success');
        setTimeout(() => {
          router.push(`/auth/password-reset/verify-code?email=${email}`);
        }, 2000);
      }
    } catch (err: any) {
      setFormStatusMessage('Error occurred!');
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
      headerLabel="Forgot your password?"
      backButtonLabel="Log back in"
      backButtonHref="/auth/signin"
    >
      <form onSubmit={handleSubmit} className="w-full">
        <div className="my-4">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Email <span className="text-red-500">*</span>
          </label>
          <input
            type="email"
            placeholder="johndoe@gmail.com"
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

        <FormStatus message={formStatusMessage} status={formStatusStatus} />

        {isSubmitting ? (
          <button
            type="button"
            disabled
            className="w-full mt-2 py-2 px-4 bg-gray-200 text-gray-500 rounded-md"
          >
            Sending code to this email...
          </button>
        ) : (
          <button
            type="submit"
            className="w-full mt-2 py-2 px-4 bg-[#05232e] text-white rounded-md hover:bg-[#05232e]/90"
          >
            Receive Code
          </button>
        )}
      </form>
    </CardWrapper>
  );
}
