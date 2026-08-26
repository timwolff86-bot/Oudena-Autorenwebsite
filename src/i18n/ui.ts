export const defaultLang = 'de' as const;
export const languages = { de: 'Deutsch', en: 'English' } as const;
export type Lang = keyof typeof languages;

export const ui = {
  de: {
    'nav.home': 'Start',
    'nav.book': 'Das Buch',
    'nav.author': 'Über den Autor',
    'nav.sample': 'Leseprobe',
    'nav.blog': 'News',
    'nav.contact': 'Kontakt',
    'nav.langSwitchLabel': 'Sprache wechseln',
    'footer.imprint': 'Impressum',
    'footer.privacy': 'Datenschutz',
    'footer.rights': 'Alle Rechte vorbehalten.',
    'cta.newsletter': 'Für Updates anmelden',
    'cta.sample': 'Leseprobe lesen',
    'cta.readOnline': 'Online lesen',
    'cta.downloadPdf': 'Als PDF herunterladen',
    'cta.downloadEpub': 'Als EPUB herunterladen',
    'cta.backToBlog': 'Zurück zur Übersicht',
    'cta.readMore': 'Weiterlesen',
    'status.label': 'Status',
    'home.authorTeaserLink': 'Mehr über den Autor',
    'sample.langNoteTitle': 'Hinweis zur Sprache',
    'sample.langNoteBody':
      'Die Leseprobe liegt aktuell nur auf Deutsch vor (Originalsprache des Manuskripts). Eine englische Übersetzung ist noch nicht verfügbar.',
    'sample.copyright':
      '© {year} Tim Falk. Alle Rechte vorbehalten. Diese Leseprobe darf nicht ohne Genehmigung vervielfältigt oder weiterverbreitet werden.',
    'blog.empty': 'Hier stehen bald die ersten Updates zum Schreibprozess.',
    'newsletter.formTitle': 'Für Updates anmelden',
    'newsletter.emailLabel': 'E-Mail-Adresse',
    'newsletter.submit': 'Anmelden',
    'newsletter.disclaimer':
      '[Platzhaltertext – von Tim final zu ersetzen] Das Formular ist aktuell noch nicht mit einem Versanddienst verbunden. Eingaben werden derzeit nicht gespeichert.',
    'contact.pressTitle': 'Presse & Verlage',
    'placeholder.imageCaptionPrefix': 'Platzhalter',
  },
  en: {
    'nav.home': 'Home',
    'nav.book': 'The Book',
    'nav.author': 'About the Author',
    'nav.sample': 'Sample',
    'nav.blog': 'News',
    'nav.contact': 'Contact',
    'nav.langSwitchLabel': 'Switch language',
    'footer.imprint': 'Imprint',
    'footer.privacy': 'Privacy Policy',
    'footer.rights': 'All rights reserved.',
    'cta.newsletter': 'Sign up for updates',
    'cta.sample': 'Read the sample',
    'cta.readOnline': 'Read online',
    'cta.downloadPdf': 'Download as PDF',
    'cta.downloadEpub': 'Download as EPUB',
    'cta.backToBlog': 'Back to overview',
    'cta.readMore': 'Read more',
    'status.label': 'Status',
    'home.authorTeaserLink': 'More about the author',
    'sample.langNoteTitle': 'A note on language',
    'sample.langNoteBody':
      'The reading sample is currently only available in German (the manuscript’s original language). An English translation is not yet available.',
    'sample.copyright':
      '© {year} Tim Falk. All rights reserved. This sample may not be reproduced or redistributed without permission.',
    'blog.empty': 'The first updates on the writing process will appear here soon.',
    'newsletter.formTitle': 'Sign up for updates',
    'newsletter.emailLabel': 'Email address',
    'newsletter.submit': 'Sign up',
    'newsletter.disclaimer':
      '[Placeholder text – to be finalized by Tim] This form is not yet connected to an email service provider. Submissions are currently not stored.',
    'contact.pressTitle': 'Press & Publishers',
    'placeholder.imageCaptionPrefix': 'Placeholder',
  },
} as const;
