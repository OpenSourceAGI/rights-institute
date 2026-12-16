/**
 * Funding news posts live under content/docs/accelerators (same MDX pipeline
 * as the site blog). This picks them out for the /accelerators page news
 * section without mixing them into the homepage blog feed.
 */
import type { FundingNewsPost } from '@rights/accelerators/types';

export const ACCELERATORS_NEWS_BASE_URL = '/docs/accelerators';

interface PageLike {
  url: string;
  data: { title: string; description?: string; date?: string | Date; author?: string };
}

function isoDate(value: string | Date | undefined): string | undefined {
  if (!value) return undefined;
  return value instanceof Date ? value.toISOString().slice(0, 10) : String(value);
}

/** Accelerator funding posts, newest first. The section index itself is left out. */
export function acceleratorsNewsPosts(pages: PageLike[]): FundingNewsPost[] {
  return pages
    .filter((page) => page.url.startsWith(`${ACCELERATORS_NEWS_BASE_URL}/`))
    .map((page) => ({
      title: page.data.title,
      description: page.data.description,
      date: isoDate(page.data.date),
      author: page.data.author,
      href: page.url,
    }))
    .sort((a, b) => (b.date ?? '').localeCompare(a.date ?? ''));
}
