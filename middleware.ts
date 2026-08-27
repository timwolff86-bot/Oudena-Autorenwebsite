// Passwortschutz fuer die Vorab-Vorschau auf Vercel (HTTP Basic Auth).
// Greift nur, wenn PREVIEW_USER/PREVIEW_PASSWORD als Environment Variables
// im Vercel-Projekt gesetzt sind - lokal (npm run dev) bleibt die Seite
// offen, da diese Variablen dort nicht existieren.
export const config = {
  matcher: '/:path*',
};

export default function middleware(request: Request) {
  const user = process.env.PREVIEW_USER;
  const pass = process.env.PREVIEW_PASSWORD;

  if (!user || !pass) {
    return;
  }

  const auth = request.headers.get('authorization');
  if (auth?.startsWith('Basic ')) {
    const decoded = atob(auth.slice(6));
    const separatorIndex = decoded.indexOf(':');
    const providedUser = decoded.slice(0, separatorIndex);
    const providedPass = decoded.slice(separatorIndex + 1);
    if (providedUser === user && providedPass === pass) {
      return;
    }
  }

  return new Response('Authentication required.', {
    status: 401,
    headers: {
      'WWW-Authenticate': 'Basic realm="Oudena Vorschau", charset="UTF-8"',
    },
  });
}
