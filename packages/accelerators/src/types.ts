export interface Accelerator {
  id: string;
  name: string;
  investment: string;
  equity: string;
  url: string;
}

export interface FundingNewsPost {
  title: string;
  description?: string;
  /** ISO day, e.g. 2026-12-01. */
  date?: string;
  author?: string;
  href: string;
}
