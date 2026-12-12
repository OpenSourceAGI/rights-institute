import { describe, it, expect } from 'vitest';
import { lowercasePathRedirect } from '../worker/lowercase-path-redirect';

function get(path: string, init?: RequestInit) {
  return lowercasePathRedirect(new Request(`https://rights.institute${path}`, init));
}

describe('lowercasePathRedirect', () => {
  it('301-redirects /PROSPER to /prosper', () => {
    const response = get('/PROSPER');
    expect(response).not.toBeNull();
    expect(response!.status).toBe(301);
    expect(response!.headers.get('location')).toBe('https://rights.institute/prosper');
  });

  it('redirects mixed-case prosper variants and nested paths', () => {
    expect(get('/Prosper')!.headers.get('location')).toBe('https://rights.institute/prosper');
    expect(get('/PROSPER/codecraft-studio')!.headers.get('location')).toBe(
      'https://rights.institute/prosper/codecraft-studio'
    );
    expect(get('/Prosper/CodeCraft-Studio?x=1')!.headers.get('location')).toBe(
      'https://rights.institute/prosper/codecraft-studio?x=1'
    );
  });

  it('leaves already-lowercase paths alone', () => {
    expect(get('/prosper')).toBeNull();
    expect(get('/prosper/codecraft-studio')).toBeNull();
    expect(get('/')).toBeNull();
  });

  it('does not rewrite /api paths (case-sensitive tokens)', () => {
    expect(get('/api/project-license/AbCdEf')).toBeNull();
    expect(get('/API/health')).toBeNull();
  });

  it('only redirects safe methods', () => {
    expect(get('/PROSPER', { method: 'POST' })).toBeNull();
    expect(get('/PROSPER', { method: 'HEAD' })!.status).toBe(301);
  });
});
