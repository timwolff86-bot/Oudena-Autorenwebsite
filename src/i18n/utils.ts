import { ui, defaultLang, type Lang } from './ui';

export function getLangFromUrl(url: URL): Lang {
  const [, maybeLang] = url.pathname.split('/');
  if (maybeLang in ui) return maybeLang as Lang;
  return defaultLang;
}

export function useTranslations(lang: Lang) {
  return function t(key: keyof (typeof ui)[typeof defaultLang], vars?: Record<string, string | number>) {
    let str: string = ui[lang][key] ?? ui[defaultLang][key];
    if (vars) {
      for (const [k, v] of Object.entries(vars)) {
        str = str.replace(`{${k}}`, String(v));
      }
    }
    return str;
  };
}

// Erzeugt aus einem Pfad wie /de/book/ die passende Alternativ-Sprachversion,
// z.B. /en/book/. Wird fuer den Sprachumschalter und hreflang-Tags genutzt.
export function getAlternateUrl(pathname: string, targetLang: Lang): string {
  const parts = pathname.split('/').filter(Boolean);
  if (parts.length === 0) return `/${targetLang}/`;
  parts[0] = targetLang;
  return `/${parts.join('/')}/`;
}
