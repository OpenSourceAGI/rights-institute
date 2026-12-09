import type { Metadata } from 'next';
import PROSPERLicense from '@rights/prosper-license/PROSPER';

export const metadata: Metadata = {
  title: 'PROSPER License',
  description:
    'Publishing Rights of Open Source for Public & Enterprise Review — full PROSPER license text, plus HTML and React embed guidance.',
  keywords: [
    'PROSPER',
    'license',
    'open source',
    'blockchain',
    'attribution',
    'dual licensing',
    'React',
    'HTML',
  ],
  alternates: {
    canonical: '/prosper',
  },
};

/**
 * Canonical PROSPER license page: full license text (via PROSPERLicense) and
 * HTML / React how-to-use guidance built into that component.
 * Customize samples live at /prosper/customize; filled samples at /prosper/<slug>.
 */
export default function ProsperLicensePage() {
  return <PROSPERLicense sampleSlug="codecraft-studio" />;
}
