/**
 * Permanent redirect when a non-API path uses non-lowercase characters.
 *
 * App routes on rights.institute are lowercase (`/prosper`, `/docs`, …).
 * `/PROSPER` (and any other case variant) should land on `/prosper`.
 * `/api/*` is left alone so path tokens/ids keep their original casing.
 */
export function lowercasePathRedirect(request: Request): Response | null {
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    return null;
  }

  const url = new URL(request.url);
  const { pathname } = url;
  const lower = pathname.toLowerCase();

  // Leave /api alone (any casing) so path tokens/ids keep their original case.
  if (lower === '/api' || lower.startsWith('/api/')) {
    return null;
  }

  if (pathname === lower) {
    return null;
  }

  url.pathname = lower;
  return Response.redirect(url.toString(), 301);
}
