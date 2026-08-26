# Oudena – Autorenwebsite (Entwurf)

Statische, zweisprachige (DE/EN) Astro-Website für Tim Falks Roman
**"Oudena – Aus der Bahn"**. Erster Entwurf laut
`Briefing_Autorenwebsite_TimFalk_Oudena_1.md`, mit klar markierten
Platzhaltern für Text und Bilder.

## Bilder

Cover und Autorenfoto sind eingebunden (`public/images/cover.jpg`,
`public/images/author.jpg`). Das Autorenfoto wurde wie im Briefing
gefordert in Schwarz-Weiß konvertiert. Details und Austausch-Hinweise:
siehe `public/images/README.md`.

## Setup & Befehle

```bash
npm install
npm run dev       # lokaler Dev-Server (http://localhost:4321)
npm run build     # statischer Build nach dist/
npm run preview   # Vorschau des Builds
```

Kein Zugriff auf `npx create-astro`-Templates in dieser Umgebung nötig –
das Projekt ist bereits vollständig aufgesetzt.

## Struktur

Die Startseite (`/de/`, `/en/`) ist ein **Onepager**: Start, Buch, Autor,
Leseprobe und Kontakt sind Abschnitte auf einer Seite, per Sprungmarke
(`#book`, `#author`, `#sample`, `#contact`) erreichbar, mit sanftem
Scrollen und einer Navigation, die beim Scrollen automatisch den
passenden Punkt hervorhebt (Scrollspy). News/Blog und Impressum/
Datenschutz bleiben eigene Unterseiten, weil einzelne Blogbeiträge
eigene, teilbare Links brauchen und Rechtstexte klassischerweise
separat stehen.

```
src/
  components/          Header (Nav + Scrollspy), Footer, Layout, Sprachumschalter, Blueprint-Motiv
  components/sections/ Ein Abschnitt pro Themenblock (Hero, Book, Author, Sample, Contact) für den Onepager
  components/pages/    LandingPage (reiht die Abschnitte aneinander), BlogIndex/BlogPost, Legal
  content/
    pages/            Editierbare Textbausteine, EIN File pro Sprache+Seite (z.B. book-de.md / book-en.md)
    blog/             Blogbeiträge, EIN File pro Sprache+Beitrag
  content.config.ts   Schema der Content Collections
  i18n/
    ui.ts             Kurze UI-Textbausteine (Buttons, Nav, Footer) pro Sprache
    utils.ts          Hilfsfunktionen für Übersetzung & Sprachumschalter
  pages/
    de/, en/          Dünne Routen-Dateien: index.astro (Onepager), blog/, imprint/, privacy/
    index.astro       Wurzel-URL, leitet auf /de/ bzw. Browsersprache um
public/
  images/             cover.jpg, author.jpg, og-cover.jpg (siehe README dort)
```

## Texte selbst ändern (ohne Code-Kenntnisse)

Alle längeren Textblöcke liegen als einfache Markdown-Dateien unter
`src/content/pages/` bzw. `src/content/blog/`. Jede Datei hat oben einen
kurzen "Frontmatter"-Block (zwischen den `---`-Linien) mit einzelnen
Textfeldern, darunter der Fließtext. Beispiel: um den Klappentext zu
ändern, `src/content/pages/book-de.md` (und für Englisch `book-en.md`)
öffnen und den Text ersetzen. Platzhaltertexte sind durchgängig mit
`[Platzhaltertext – von Tim final zu ersetzen]` bzw.
`[Placeholder text – to be finalized by Tim]` markiert.

Kurze UI-Texte (Button-Beschriftungen, Navigation, Footer) liegen
zentral in `src/i18n/ui.ts`.

## Getroffene Annahmen (Briefing Abschnitt 8, "Offene Fragen")

Da die Umsetzung nicht blockiert werden sollte, wurden folgende
Annahmen getroffen – bitte gegenlesen und bei Bedarf ändern:

1. **Veröffentlichungstermin/Verlagsstatus:** Platzhalter "In Arbeit"
   auf der Buch-Seite (`src/content/pages/book-de.md`, Feld `status`).
2. **Leseprobe-Kapitel:** Wie empfohlen Kapitel 1 verwendet (aktuell nur
   als Platzhaltertext, da das finale Kapitel noch nicht vorlag).
3. **Sprachumschalter:** Text-Kürzel "DE"/"EN" (keine Flaggen), wie im
   Briefing empfohlen.
4. **Englische Übersetzung:** Erster Übersetzungsentwurf von Claude
   Code geliefert (Home, Buch, Autor, Kontakt, Blog-Beispielpost,
   Impressum, Datenschutz) – bitte von Tim gegenlesen. Die Leseprobe
   selbst bleibt wie im Briefing vorgesehen vorerst nur auf Deutsch.
5. **Seitenstruktur:** Start/Buch/Autor/Leseprobe/Kontakt sind Abschnitte
   einer Onepager-Startseite statt eigener Unterseiten (siehe Struktur
   oben) – auf Wunsch von Tim so umgesetzt. Blog und Rechtstexte bleiben
   eigene Seiten mit eigenen, englischen Pfadsegmenten (z.B. `/de/blog/`),
   damit die Zuordnung zwischen Sprachversionen (hreflang,
   Sprachumschalter) technisch einfach bleibt.
6. **Domain:** In `astro.config.mjs` steht aktuell eine Platzhalter-Domain
   (`https://oudena-aus-der-bahn.example`). Vor dem echten Deploy bitte
   durch eine der registrierten Domains ersetzen (wichtig für korrekte
   `hreflang`- und Open-Graph-URLs).

## Newsletter

Das Formular im Kontakt-Abschnitt ist reine UI ohne Versanddienst
(siehe `src/components/sections/ContactSection.astro`, Funktion
`handleNewsletterSubmit`). Aktuell wird nur eine Browser-Meldung
angezeigt, es wird nichts gespeichert oder verschickt. Ein Dienst wie
Mailchimp oder Buttondown kann später durch Ersetzen dieser einen
Funktion angebunden werden, ohne Markup/Styles anzufassen.

## Leseprobe als PDF/EPUB

Noch nicht umgesetzt. Laut Briefing empfohlen: Ausgangstext in Markdown
pflegen (liegt bereits als `src/content/pages/sample-de.md` vor) und
daraus per Build-Skript (z.B. mit `pandoc`, in dieser Sandbox nicht
verfügbar) PDF und EPUB generieren. Das ist ein guter nächster Schritt,
sobald der finale Kapiteltext vorliegt.

## Deployment

Noch nicht eingerichtet – laut Absprache zunächst nur private
Vorschau. Für später: jeder Static-Host (Netlify, Vercel, Cloudflare
Pages, GitHub Pages) kann `npm run build` ausführen und den Inhalt von
`dist/` ausliefern.
