'use client';

import React from 'react';
import { Rocket } from 'lucide-react';
import { accelerators } from './accelerators';
import { AcceleratorTable } from './AcceleratorTable';
import { FundingNews } from './FundingNews';
import type { FundingNewsPost } from './types';

export interface AcceleratorsPageProps {
  newsPosts?: FundingNewsPost[];
}

export const AcceleratorsPage: React.FC<AcceleratorsPageProps> = ({ newsPosts = [] }) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-teal-50 relative">
      <div className="container mx-auto px-4 py-8 max-w-7xl relative z-10">
        <div className="text-center mb-10 relative">
          <div className="absolute left-0 top-0">
            <a
              href="/investor-rank"
              className="flex items-center gap-2 text-gray-600 hover:text-gray-800 transition-colors duration-200 text-sm font-medium"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              Investors
            </a>
          </div>

          <div className="inline-flex items-center justify-center gap-2 mb-4 text-teal-700">
            <Rocket className="h-6 w-6" />
            <span className="text-sm font-semibold uppercase tracking-wide">Startup funding</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-blue-600 via-teal-600 to-blue-800 bg-clip-text text-transparent mb-6">
            Accelerators
          </h1>
          <p className="text-xl md:text-2xl text-gray-700 max-w-3xl mx-auto leading-relaxed">
            Latest grants and funding resources, plus a directory of accelerator programs with
            investment and equity terms
          </p>
        </div>

        <FundingNews posts={newsPosts} />
        <AcceleratorTable accelerators={accelerators} />
      </div>
    </div>
  );
};
