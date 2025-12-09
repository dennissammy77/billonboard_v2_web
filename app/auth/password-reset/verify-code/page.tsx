'use client';

import React, { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import AuthLayout from '@/components/auth/auth-layout';
import { Button, Input } from '@/components/ui';
import { sendOTPCodeToUser } from '@/api/auth';
import CardWrapper from '@/components/auth/card-wrapper';

export default function VerifyCodePage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const email = searchParams.get('email') || '';

  const [code, setCode] = useState(['', '', '', '', '', '']);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [timer, setTimer] = useState(90);
  const [canResend, setCanResend] = useState(false);

  // Countdown timer
  useEffect(() => {
    if (timer > 0) {
      const interval = setInterval(() => {
        setTimer((prev) => prev - 1);
      }, 1000);
      return () => clearInterval(interval);
    } else {
      setCanResend(true);
    }
  }, [timer]);

  const handleCodeChange = (index: number, value: string) => {
    if (value.length > 1) return; // Only allow single digit

    const newCode = [...code];
    newCode[index] = value;
    setCode(newCode);

    // Auto-focus next input
    if (value && index < 5) {
      const nextInput = document.getElementById(`code-${index + 1}`);
      nextInput?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === 'Backspace' && !code[index] && index > 0) {
      const prevInput = document.getElementById(`code-${index - 1}`);
      prevInput?.focus();
    }
  };

  const handleVerify = () => {
    const fullCode = code.join('');
    if (fullCode.length !== 6) {
      setError('Please enter all 6 digits');
      return;
    }

    // Verification happens on the new password page
    router.push(`/auth/password-reset/new?email=${email}&code=${fullCode}`);
  };

  const handleResend = async () => {
    setIsLoading(true);
    setError('');

    try {
      const result = await sendOTPCodeToUser(email);

      if (result.data?.error) {
        setError(result.data.message || 'Failed to resend code');
      } else {
        setTimer(90);
        setCanResend(false);
        setCode(['', '', '', '', '', '']);
      }
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to resend code');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <CardWrapper
      headerLabel="Verify your code"
      backButtonLabel="Log back in"
      backButtonHref="/auth/signin"
    >

      <div className="space-y-6">
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-md text-sm">
            {error}
          </div>
        )}

        <div className="flex gap-2">
          {code.map((digit, index) => (
            <input
              key={index}
              id={`code-${index}`}
              type="text"
              inputMode="numeric"
              maxLength={1}
              value={digit}
              onChange={(e) => handleCodeChange(index, e.target.value)}
              onKeyDown={(e) => handleKeyDown(index, e)}
              className="w-16 h-16 text-center text-2xl font-semibold border-2 border-gray-300 rounded-md focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary"
            />
          ))}
        </div>

        <div className="text-sm text-gray-600">
          {timer > 0 ? (
            <p>Code expires in {Math.floor(timer / 60)}:{(timer % 60).toString().padStart(2, '0')}</p>
          ) : (
            <p>Code expired</p>
          )}
        </div>
        <button
          type="submit"
          onClick={handleVerify}
          disabled={code.join('').length !== 6}
          className="w-full mt-4 py-2 px-4 bg-[#05232e] text-white rounded-md hover:bg-[#05232e]/90 disabled:opacity-50"
        >
          Verify code
        </button>

        <div className="text-center">
          {canResend ? (
            <button
              onClick={handleResend}
              disabled={isLoading}
              className="text-sm font-medium text-primary hover:text-primary/80 disabled:opacity-50 cursor-pointer"
            >
              Resend code
            </button>
          ) : (
            <p className="text-sm text-gray-500 cursor-not-allowed">
              Didn't receive the code? Wait {timer}s to resend
            </p>
          )}
        </div>
      </div>
    </CardWrapper>

  );
}
