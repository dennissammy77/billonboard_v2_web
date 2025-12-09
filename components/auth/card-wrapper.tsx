import React from 'react';
import Link from 'next/link';
import Image from 'next/image';

interface CardWrapperProps {
  children: React.ReactNode;
  headerLabel: string;
  backButtonLabel?: string;
  backButtonHref?: string;
}

export default function CardWrapper({
  children,
  headerLabel,
  backButtonLabel,
  backButtonHref,
}: CardWrapperProps) {
  return (
    <div className="w-full bg-white p-4 lg:p-16">
      {/* Header */}
      <div className="mb-6 flex flex-col items-start align-start">
        {/* logo */}
        <Image
          src="/assets/boblogo.png"
          alt="Logo"
          width={100}
          height={100}
        />
        <h2 className="text-4xl font-semibold text-center text-gray-900">
          {headerLabel}
        </h2>
      </div>

      {/* Body */}
      <div>{children}</div>

      {/* Footer */}
      {backButtonLabel && backButtonHref && (
        <div className="mt-6 text-center">
          <Link
            href={backButtonHref}
            className="text-sm text-gray-600 hover:text-gray-900"
          >
            {backButtonLabel}
          </Link>
        </div>
      )}
    </div>
  );
}
