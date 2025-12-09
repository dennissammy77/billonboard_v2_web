import React from 'react';
import { Header, Footer } from '@/components/layout';

export default function PricingPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-6">Pricing</h1>
        <p className="text-gray-700">
          Our pricing plans are designed to fit your needs.
        </p>
        {/* Add pricing tables here */}
      </main>
      <Footer />
    </div>
  );
}
