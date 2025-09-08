// src/presentation/components/dashboard/WobbleCardDemo.tsx
'use client';

import React from 'react';
import { WobbleCard } from '../ui/wobble-card';

export function WobbleCardDemo() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 max-w-7xl mx-auto w-full">
      <WobbleCard
        containerClassName="col-span-1 lg:col-span-2 h-full bg-pink-800 min-h-[500px] lg:min-h-[300px]"
        className=""
      >
        <div className="max-w-xs">
          <h2 className="text-left text-balance text-base md:text-xl lg:text-3xl font-semibold tracking-[-0.015em] text-white">
            Sales Dashboard
          </h2>
          <p className="mt-4 text-left text-base/6 text-neutral-200">
            Track your sales performance with real-time analytics and insights to grow your business.
          </p>
        </div>
        <img
          src="/linear.webp"
          width={500}
          height={500}
          alt="sales demo image"
          className="absolute -right-4 lg:-right-[40%] grayscale filter -bottom-10 object-contain rounded-2xl"
        />
      </WobbleCard>
      
      <WobbleCard containerClassName="col-span-1 min-h-[300px] bg-blue-800">
        <h2 className="max-w-80 text-left text-balance text-base md:text-xl lg:text-3xl font-semibold tracking-[-0.015em] text-white">
          Inventory Overview
        </h2>
        <p className="mt-4 max-w-[26rem] text-left text-base/6 text-neutral-200">
          Monitor your stock levels and get alerts when items are running low.
        </p>
      </WobbleCard>
      
      <WobbleCard containerClassName="col-span-1 lg:col-span-3 bg-green-900 min-h-[500px] lg:min-h-[600px] xl:min-h-[300px]">
        <div className="max-w-sm">
          <h2 className="max-w-sm md:max-w-lg text-left text-balance text-base md:text-xl lg:text-3xl font-semibold tracking-[-0.015em] text-white">
            Customer Insights
          </h2>
          <p className="mt-4 max-w-[26rem] text-left text-base/6 text-neutral-200">
            Understand your customers better with detailed analytics and purchasing patterns.
          </p>
        </div>
        <img
          src="/linear.webp"
          width={500}
          height={500}
          alt="customer insights image"
          className="absolute -right-10 md:-right-[40%] lg:-right-[20%] -bottom-10 object-contain rounded-2xl"
        />
      </WobbleCard>
    </div>
  );
}