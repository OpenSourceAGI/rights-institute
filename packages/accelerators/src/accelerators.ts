/**
 * Accelerator directory sourced from the Investment / Equity / Url table.
 * URLs are normalized to https://. Near-duplicate program entries (500 Global
 * Alt, Afore Capital firm homepage) are omitted in favor of the primary row.
 */
import type { Accelerator } from './types';

interface AcceleratorSeed {
  name: string;
  investment: string;
  equity: string;
  url: string;
}

/** Ensure bare domains and paths become absolute https URLs. */
export function normalizeAcceleratorUrl(raw: string): string {
  const trimmed = raw.trim();
  if (!trimmed) return trimmed;
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  return `https://${trimmed.replace(/^\/+/, '')}`;
}

function toId(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

const SEEDS: AcceleratorSeed[] = [
  { name: 'OpenAI Converge', investment: '$1M', equity: '5%', url: 'openai.fund' },
  { name: 'Sequoia Arc', investment: '$1M', equity: '10%', url: 'sequoiacap.com' },
  { name: 'HF0 Residency', investment: '$1M', equity: '5%', url: 'hf0.com' },
  { name: 'a16z Speedrun', investment: '$750K–$1M', equity: '7–10%', url: 'speedrun.a16z.com' },
  { name: 'NEO Accelerator', investment: '$600K', equity: '1.50%', url: 'neo.com/accelerator' },
  {
    name: 'South Park Commons',
    investment: '$400K + $600K follow-on',
    equity: '7%',
    url: 'southparkcommons.com/apply',
  },
  { name: 'Y Combinator', investment: '$500K', equity: '~7%', url: 'ycombinator.com/apply' },
  { name: 'The Mint', investment: '$500K', equity: '10%', url: 'btv.vc/the-mint' },
  {
    name: 'Betaworks AI Camp',
    investment: '$500K',
    equity: 'N/A',
    url: 'betaworks.com/camp/application',
  },
  { name: 'Boost VC', investment: '$500K', equity: '15%', url: 'boost.vc' },
  { name: 'Accel Atoms', investment: '$500K–$1M', equity: '8%', url: 'accel.com/atoms' },
  { name: 'Antler', investment: '$200K–$250K', equity: '8–9%', url: 'antler.co/apply' },
  { name: 'Techstars', investment: '$220K', equity: '5–7%', url: 'techstars.com/application-preview' },
  { name: '500 Global', investment: '$150K', equity: '6%', url: '500.co/accelerators' },
  { name: 'Afore Alpha', investment: '$100K–$500K', equity: 'N/A', url: 'afore.vc/afore-alpha' },
  { name: 'SOSV', investment: 'Up to $500K', equity: 'N/A', url: 'sosv.com/apply' },
  { name: 'PearX', investment: '$250K–$2M', equity: 'N/A', url: 'pear.vc/pearx-application' },
  { name: 'AI Grant', investment: '$250K', equity: '0%', url: 'aigrant.org' },
  { name: 'MassChallenge', investment: 'Varies', equity: '0%', url: 'masschallenge.org/apply' },
  { name: 'DoD SBIR', investment: 'Varies', equity: '0%', url: 'sbir.gov' },
  { name: 'Entrepreneur First', investment: '$250K', equity: '9%', url: 'joinef.com' },
  { name: 'Founders Fellowship', investment: '$150K', equity: '5–10%', url: 'foundersfellowship.com' },
  { name: 'AngelPad', investment: '$120K', equity: '7%', url: 'angelpad.org' },
  { name: 'LAUNCH', investment: '$125K', equity: '6–7%', url: 'launch.co' },
  { name: 'Forum Ventures', investment: '$100K', equity: '7.50%', url: 'forumvc.com' },
  { name: 'gener8tor', investment: '$100K', equity: '7.50%', url: 'gener8tor.com' },
  { name: 'Google for Startups', investment: 'Up to $100K', equity: '0%', url: 'startup.google.com' },
  {
    name: 'Plug and Play Tech Center',
    investment: '$25K–$500K',
    equity: 'Varies',
    url: 'pnptc.com',
  },
  { name: 'Berkeley SkyDeck', investment: '$200K', equity: 'N/A', url: 'skydeck.berkeley.edu' },
  { name: 'Soma Capital', investment: '$100K', equity: 'N/A', url: 'somacap.com' },
  {
    name: 'Conviction Embed',
    investment: '$150K',
    equity: 'Uncapped SAFE (MFN)',
    url: 'conviction.vc',
  },
  { name: 'Greylock Edge', investment: '$500K+ in credits', equity: 'SAFE note', url: 'greylock.com' },
  { name: 'Pioneer', investment: '$20K', equity: '1%', url: 'pioneer.app' },
  {
    name: 'Startupbootcamp',
    investment: '€15K–€20K',
    equity: '6–8%',
    url: 'startupbootcamp.org',
  },
  { name: 'APX', investment: 'Up to €500K (avg €50K)', equity: '5%', url: 'apx.berlin' },
  {
    name: 'HSG START Accelerator',
    investment: 'CHF 200K',
    equity: '4–10%',
    url: 'startupticker.ch',
  },
  {
    name: 'Bethnal Green Ventures',
    investment: '£60K',
    equity: '7%',
    url: 'bethnalgreenventures.com',
  },
  {
    name: 'Startup Wise Guys',
    investment: 'Up to €65K',
    equity: 'Varies',
    url: 'startupwiseguys.com',
  },
];

export const accelerators: Accelerator[] = SEEDS.map((seed) => ({
  id: toId(seed.name),
  name: seed.name,
  investment: seed.investment,
  equity: seed.equity,
  url: normalizeAcceleratorUrl(seed.url),
}));
