'use client';

import React, { useMemo, useState } from 'react';
import { ExternalLink, Search } from 'lucide-react';
import type { Accelerator } from './types';

export interface AcceleratorTableProps {
  accelerators: Accelerator[];
}

export const AcceleratorTable: React.FC<AcceleratorTableProps> = ({ accelerators }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const filtered = useMemo(() => {
    const term = searchTerm.trim().toLowerCase();
    if (!term) return accelerators;
    return accelerators.filter((row) => {
      return (
        row.name.toLowerCase().includes(term) ||
        row.investment.toLowerCase().includes(term) ||
        row.equity.toLowerCase().includes(term) ||
        row.url.toLowerCase().includes(term)
      );
    });
  }, [accelerators, searchTerm]);

  return (
    <section aria-labelledby="accelerator-directory-heading">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-6">
        <div>
          <h2 id="accelerator-directory-heading" className="text-2xl font-bold text-gray-900">
            Accelerator directory
          </h2>
          <p className="mt-1 text-gray-600">
            Investment, equity, and apply links for {accelerators.length} programs
          </p>
        </div>
        <label className="relative w-full sm:w-72">
          <span className="sr-only">Search accelerators</span>
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
          <input
            type="search"
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
            placeholder="Search by name or terms…"
            className="w-full rounded-lg border border-gray-200 bg-white py-2.5 pl-10 pr-3 text-sm text-gray-900 shadow-sm outline-none focus:border-teal-400 focus:ring-2 focus:ring-teal-100"
          />
        </label>
      </div>

      <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white shadow-md">
        <table className="min-w-full text-left text-sm">
          <thead className="bg-gradient-to-r from-blue-50 to-teal-50 text-gray-700">
            <tr>
              <th scope="col" className="px-4 py-3 font-semibold">
                Accelerator
              </th>
              <th scope="col" className="px-4 py-3 font-semibold whitespace-nowrap">
                Investment
              </th>
              <th scope="col" className="px-4 py-3 font-semibold whitespace-nowrap">
                Equity
              </th>
              <th scope="col" className="px-4 py-3 font-semibold">
                Apply
              </th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((row) => (
              <tr key={row.id} className="border-t border-gray-100 hover:bg-blue-50/40">
                <td className="px-4 py-3 font-medium text-gray-900">{row.name}</td>
                <td className="px-4 py-3 text-gray-700 whitespace-nowrap">{row.investment}</td>
                <td className="px-4 py-3 text-gray-700 whitespace-nowrap">{row.equity}</td>
                <td className="px-4 py-3">
                  <a
                    href={row.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-medium text-blue-600 hover:text-blue-800"
                  >
                    Visit
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td colSpan={4} className="px-4 py-10 text-center text-gray-500">
                  No accelerators match “{searchTerm}”.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
};
