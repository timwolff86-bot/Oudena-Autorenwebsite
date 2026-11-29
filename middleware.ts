// Vercel previews require credentials. Other environments opt in by setting them.
export const config = { matcher: '/:path*' };

export default function middleware(request: Request) {
  const user = process.env.PREVIEW_USER;
  const pass = process.env.PREVIEW_PASSWORD;
  if (!user || !pass) {
    if (process.env.VERCEL_ENV === 'preview' || user || pass) {
      return new Response('Preview unavailable.', {
        status: 503, headers: { 'Cache-Control': 'no-store' },
      });
    }
    return;
  }

  const auth = request.headers.get('authorization');
  if (auth?.startsWith('Basic ')) {
    try {
      const bytes = Uint8Array.from(atob(auth.slice(6)), c => c.charCodeAt(0));
      if (new TextDecoder('utf-8', { fatal: true }).decode(bytes) === `${user}:${pass}`) return;
    } catch {
      // Invalid credentials receive the same challenge as an absent header.
    }
  }
  return new Response('Authentication required.', {
    status: 401,
    headers: {
      'Cache-Control': 'no-store',
      'WWW-Authenticate': 'Basic realm="Oudena Vorschau", charset="UTF-8"',
    },
  });
}
