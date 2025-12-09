import React from "react";
import Image from "next/image";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen">
      <div className="hidden lg:block lg:w-1/2 relative min-h-screen rounded-md shadow-md">
        <Image
          src="https://i.pinimg.com/736x/91/a7/62/91a762bd9cd98ee602e2faff2492b880.jpg"
          alt="Authentication background image"
          fill
          className="object-cover w-full h-full rounded-tr-lg rounded-br-lg"
          priority
        />
      </div>
      <div className="w-full lg:w-1/2 flex bg-white">
        {children}
      </div>
    </div>
  );
}
