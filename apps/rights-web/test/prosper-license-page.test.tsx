import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import PROSPERLicense from '@rights/prosper-license/PROSPER';

vi.mock('next/navigation', () => ({
  useRouter: () => ({ push: vi.fn(), replace: vi.fn(), prefetch: vi.fn() }),
}));

describe('/prosper license page content', () => {
  it('renders how-to-use guidance for HTML and React plus the full license terms', () => {
    render(<PROSPERLicense sampleSlug="codecraft-studio" />);

    expect(screen.getByRole('heading', { name: 'How to Use' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'HTML' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'React' })).toBeInTheDocument();
    expect(screen.getAllByText(/templates\/prosper\.html/).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/@rights\/prosper-license/).length).toBeGreaterThan(0);
    expect(screen.getByRole('heading', { name: 'License Terms' })).toBeInTheDocument();
    expect(
      screen.getByText(/Permission is hereby granted, free of charge/i)
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: 'Preamble: Open Source for a Creative Commons' })
    ).toBeInTheDocument();
  });
});

