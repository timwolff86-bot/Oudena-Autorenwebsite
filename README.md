# Oudena – Aus der Bahn

Zweisprachige Astro-Website für den Roman von Tim Falk. Die Startseiten unter
`/de/` und `/en/` führen zu Buch, Autor, Leseprobe und Kontakt. Newsbeiträge,
Impressum und Datenschutz haben eigene URLs.

## Lokal starten

`npm ci` installiert die im Lockfile festgelegten Versionen. Mit
`npm run dev` startet die Entwicklungsvorschau. `npm run build` erzeugt
die statischen Seiten unter `dist/`, `npm run preview` zeigt den Build an.

## Inhalte bearbeiten

- Buch, Biografie, Kontakt und Rechtstexte liegen in `src/content/pages/`.
- Die deutschen PDF- und EPUB-Leseproben liegen unter `public/downloads/`.
  Bei einer Umbenennung auch die Dateinamen in `SampleSection.astro` ändern.
- News liegen in `src/content/blog/`. Übersetzte Beiträge erhalten denselben
  `translationKey`. Fehlt ein Gegenstück, führt der Sprachwechsel zur Newsübersicht.
- Kontakt nutzt die E-Mail-Adresse im jeweiligen Kontakttext. Ein Newsletter
  oder Shop ist derzeit nicht angebunden.

## Vorschau und Veröffentlichung

- Vercel-Vorschauen benötigen `PREVIEW_USER` und `PREVIEW_PASSWORD`.
  In anderen Umgebungen aktiviert das Setzen der beiden Variablen den Schutz.
  Ein statischer Dateiserver führt die Vercel-Middleware nicht aus.
- Für die öffentliche Ausgabe `SITE_URL` beim Build auf die endgültige
  HTTPS-Adresse setzen. Daraus entstehen Canonical-, Sprach- und Bild-URLs.
- Optional aktiviert `PUBLIC_RELEASE_AT` beim Build den Countdown für einen
  bestätigten Termin (ISO-Zeitpunkt mit Zeitzonenoffset). Nach Ablauf
  verschwindet der Hinweis. Er löst keine Verfügbarkeitsmeldung aus.
- Vor der öffentlichen Freigabe die Entwürfe für Impressum und Datenschutz
  in beiden Sprachen vervollständigen und die tatsächlichen Dienste berücksichtigen.
