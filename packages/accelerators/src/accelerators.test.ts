import { describe, expect, it } from 'vitest';

import { accelerators, normalizeAcceleratorUrl } from './accelerators';

describe('normalizeAcceleratorUrl', () => {
  it('prefixes https:// when the host has no scheme', () => {
    expect(normalizeAcceleratorUrl('openai.fund')).toBe('https://openai.fund');
    expect(normalizeAcceleratorUrl('500.co/accelerators')).toBe('https://500.co/accelerators');
  });

  it('leaves absolute http(s) urls alone', () => {
    expect(normalizeAcceleratorUrl('https://ycombinator.com/apply')).toBe(
      'https://ycombinator.com/apply',
    );
  });
});

describe('accelerators catalog', () => {
  it('is not empty', () => {
    expect(accelerators.length).toBeGreaterThan(0);
  });

  it('gives every row the fields the table renders', () => {
    for (const row of accelerators) {
      expect(row.id, row.name).toBeTruthy();
      expect(row.name, row.name).toBeTruthy();
      expect(row.investment, row.name).toBeTruthy();
      expect(row.equity, row.name).toBeTruthy();
      expect(row.url, row.name).toMatch(/^https:\/\//);
    }
  });

  it('uses unique ids and names', () => {
    const ids = accelerators.map((row) => row.id);
    const names = accelerators.map((row) => row.name);
    expect(new Set(ids).size).toBe(ids.length);
    expect(new Set(names).size).toBe(names.length);
  });

  it('drops near-duplicate 500 Global and Afore Capital rows', () => {
    const names = accelerators.map((row) => row.name);
    expect(names).toContain('500 Global');
    expect(names).not.toContain('500 Global (Alt)');
    expect(names).toContain('Afore Alpha');
    expect(names).not.toContain('Afore Capital');
  });
});
