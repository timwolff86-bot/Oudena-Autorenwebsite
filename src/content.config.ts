import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// Ein Textblock pro Datei, pro Sprache eine eigene Datei mit gleichem
// "key" (z.B. home-de.md / home-en.md). So kann Tim einzelne Bloecke
// austauschen, ohne Code zu beruehren, und Uebersetzungen liegen
// nebeneinander statt ineinander verschachtelt.
const pages = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/pages' }),
  // .catchall erlaubt zusaetzliche, pro Seite frei waehlbare Textbausteine
  // im Frontmatter (z.B. "tagline", "status", "authorTeaser"), damit Tim
  // kurze Textblöcke ergaenzen kann, ohne das Schema anpassen zu muessen.
  schema: z
    .object({
      lang: z.enum(['de', 'en']),
      title: z.string(),
      description: z.string(),
      draft: z.boolean().default(false),
    })
    .catchall(z.union([z.string(), z.array(z.string())])),
});

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    lang: z.enum(['de', 'en']),
    title: z.string(),
    date: z.coerce.date(),
    excerpt: z.string(),
    translationKey: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { pages, blog };
