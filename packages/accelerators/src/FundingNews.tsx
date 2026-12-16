/**
 * Blog-style funding news for the accelerators page. Light theme to match
 * Investor Rank; structure mirrors site-shell NewsSection.
 */
import React from 'react';
import { Newspaper } from 'lucide-react';
import type { FundingNewsPost } from './types';

export interface FundingNewsProps {
  posts: FundingNewsPost[];
  allPostsHref?: string;
  title?: string;
}

function formatDate(date: string): string {
  const parsed = new Date(`${date}T00:00:00Z`);
  if (Number.isNaN(parsed.getTime())) return date;
  return parsed.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  });
}

export const FundingNews: React.FC<FundingNewsProps> = ({
  posts,
  allPostsHref = '/docs/accelerators',
  title = 'Grants, resources & funding',
}) => {
  if (posts.length === 0) return null;

  return (
    <section aria-labelledby="funding-news-heading" className="mb-12">
      <div className="flex items-center gap-3 mb-5 pb-3 border-b border-teal-200">
        <Newspaper className="w-5 h-5 text-teal-600 shrink-0" />
        <h2 id="funding-news-heading" className="text-xl font-semibold text-gray-800">
          {title}
        </h2>
        <a
          href={allPostsHref}
          className="ml-auto text-sm font-medium text-blue-600 hover:text-blue-800 transition-colors"
        >
          All posts →
        </a>
      </div>
      <ul className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {posts.map((post) => (
          <li key={post.href}>
            <a
              href={post.href}
              className="group flex h-full flex-col rounded-xl border border-blue-100 bg-white p-4 sm:p-5 shadow-md transition-all duration-300 hover:border-teal-300 hover:shadow-lg"
            >
              {post.date && (
                <time dateTime={post.date} className="text-xs uppercase tracking-wide text-teal-700">
                  {formatDate(post.date)}
                </time>
              )}
              <h3 className="mt-1 text-base font-bold text-gray-900 leading-tight group-hover:text-blue-600 transition-colors">
                {post.title}
              </h3>
              {post.description && (
                <p className="mt-2 text-sm text-gray-600 leading-relaxed">{post.description}</p>
              )}
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
};
