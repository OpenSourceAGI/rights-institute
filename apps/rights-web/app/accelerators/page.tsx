import React from 'react';
import { AcceleratorsPage } from '@rights/accelerators';
import { source } from '@/lib/source';
import { acceleratorsNewsPosts } from '@/lib/accelerators-news';

const NEWS_POST_COUNT = 3;

export default function AcceleratorsRoutePage() {
  const newsPosts = acceleratorsNewsPosts(source.getPages()).slice(0, NEWS_POST_COUNT);

  return <AcceleratorsPage newsPosts={newsPosts} />;
}

export const metadata = {
  title: 'Accelerators | Rights Institute',
  description:
    'Startup grants, funding resources, and accelerator programs with investment and equity terms.',
  alternates: {
    canonical: '/accelerators',
  },
};
