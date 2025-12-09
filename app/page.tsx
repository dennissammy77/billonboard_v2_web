'use client';

import React, { useEffect } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useUser } from '@/components/providers';
import { Header, Footer } from '@/components/layout';

const partners = [
  { id: '1', imagepath: '/companies/AllianceMediaLogo_02-1.png' },
  { id: '2', imagepath: '/companies/consumerlink.png' },
  { id: '3', imagepath: '/companies/download.jfif' },
  { id: '4', imagepath: '/companies/firmbridge.webp' },
  { id: '5', imagepath: '/companies/Logo-300x193.jpg' },
  { id: '6', imagepath: '/companies/logoadsite.png' },
  { id: '7', imagepath: '/companies/Magnate.png' },
  { id: '8', imagepath: '/companies/Tangerine.png' },
];

export default function Home() {
  const router = useRouter();
  const { user } = useUser();

  useEffect(() => {
    router.prefetch('/auth/signup');
  }, [router]);

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-grow">
        <div className="relative">
          {/* Hero Background */}
          <div className="hidden lg:block relative w-full h-[600px]">
            <Image
              src="/bg/bg-1-2.png"
              alt="hero-header"
              fill
              className="object-cover"
              priority
            />
            <div className="absolute top-[100px] right-[100px] w-[500px] h-[500px] rounded-xl overflow-hidden shadow-xl">
              <Image
                src="/bg/IMG_0873.JPG"
                alt="hero-header-overlay"
                fill
                className="object-cover"
              />
            </div>
          </div>

          {/* Hero Content */}
          <div className="relative lg:absolute lg:top-[100px] lg:left-[100px] text-center lg:text-left p-8 lg:p-0 z-10">
            <h2 className="text-5xl lg:text-[60px] font-bold leading-tight mb-4">
              <span className="text-[#3874FF]">Discover </span><br />Billboards <br />Online
            </h2>
            <p className="w-full lg:w-[400px] text-gray-700 text-lg mb-6 mx-auto lg:mx-0">
              Discover and explore billboards from around the world. Get access to a collection of billboards and filter their search based on location, type of billboard, and category. Whether you are a marketer looking for inspiration, an artist seeking to showcase your work, or simply curious about the latest trends in outdoor advertising, BillonBoard offers a unique way to discover and appreciate the art of the billboard.
            </p>
            {!user && (
              <button
                className="bg-[#3874FF] text-white text-lg font-medium px-8 py-3 rounded-full hover:shadow-lg transition-shadow"
                onClick={() => router.push('/auth/signup')}
              >
                Register
              </button>
            )}
          </div>
        </div>

        {/* Partners Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 mt-6 px-6">
          {partners.map((item) => (
            <div key={item.id} className="relative w-full h-32 border-2 border-dotted border-gray-200 p-2 rounded-lg hover:border-gray-300 transition-colors">
              <Image
                src={item.imagepath}
                alt="partners image"
                fill
                className="object-contain p-2"
              />
            </div>
          ))}
        </div>

        {/* Features Section */}
        <div className="bg-[#eee] mt-6 py-12">
          {/* Interactive Map Feature */}
          <div className="flex flex-col lg:flex-row items-center justify-around gap-8 px-8 mb-12">
            <div className="relative w-[300px] h-[300px] lg:w-[400px] lg:h-[400px]">
              <Image
                src="/landingpage/interactivemap.png"
                alt="interactive map"
                fill
                className="object-contain"
              />
            </div>
            <div className="max-w-lg text-center lg:text-left">
              <p className="text-[#2874FF] text-lg font-medium mb-2">Interactive Map view</p>
              <h3 className="text-2xl font-bold mb-4">Get Access to Realtime Billboard locations</h3>
              <p className="text-gray-700">
                Explore billboards from various locations around the world. The map view provides an intuitive and personalized experience for users to search for billboards based on their desired location. Users can zoom in or out, pan the map, and click on markers to view billboards in the selected area.
              </p>
            </div>
          </div>

          {/* Collection Feature */}
          <div className="flex flex-col-reverse lg:flex-row items-center justify-around gap-8 px-8">
            <div className="max-w-lg text-center lg:text-left">
              <p className="text-[#2874FF] text-lg font-medium mb-2">COLLECTION OF BILLBOARDS</p>
              <h3 className="text-2xl font-bold mb-4">See various billboards</h3>
              <p className="text-gray-700">
                Diverse collection of billboards from various locations, industries, and categories. Browse, search, and discover billboards based on interests.
              </p>
            </div>
            <div className="relative w-[300px] h-[300px] lg:w-[600px] lg:h-[400px]">
              <Image
                src="/landingpage/collection.jpg"
                alt="collection"
                fill
                className="object-contain"
              />
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
