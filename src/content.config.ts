// ─────────────────────────────────────────────────────────────
// Ratgeber-Artikel: je Artikel ein Ordner src/content/ratgeber/<adresse>/index.md
// Der Ordnername ist die Adresse: …/ratgeber/<adresse>.
// Geschrieben wird über die Schreib-Oberfläche unter /admin (Felder: src/lib/cms-config.ts).
// Die Regeln hier und dort müssen zusammenpassen, sonst bricht der Build ab.
// ─────────────────────────────────────────────────────────────
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { services } from './data/pages';

const serviceIds = services.map((s) => s.id) as [string, ...string[]];

const ratgeber = defineCollection({
  loader: glob({ pattern: '*/index.md', base: './src/content/ratgeber' }),
  schema: ({ image }) =>
    z.object({
      /** Überschrift (H1), am besten die Frage, die Kunden bei Google eingeben */
      title: z.string().min(10).max(90),
      /** Seitentitel für Google, nur nötig, wenn die Überschrift länger als 60 Zeichen ist */
      seoTitle: z.string().max(60).optional(),
      /** Kurzbeschreibung: unter der Überschrift und in den Google-Ergebnissen */
      description: z.string().min(50).max(155),
      pubDate: z.coerce.date(),
      updatedDate: z.coerce.date().optional(),
      /** Leistung aus src/data/pages.ts, auf die der Artikel verweist */
      service: z.enum(serviceIds),
      image: image().optional(),
      imageAlt: z.string().optional(),
      faq: z.array(z.object({ q: z.string(), a: z.string() })).optional(),
    })
    .refine((d) => !!d.seoTitle || d.title.length <= 60, {
      message: 'Die Überschrift ist länger als 60 Zeichen. Bitte einen kürzeren Seitentitel für Google (seoTitle) angeben.',
      path: ['seoTitle'],
    })
    .refine((d) => !d.image || !!d.imageAlt, {
      message: 'Zum Titelbild fehlt die Bildbeschreibung (imageAlt).',
      path: ['imageAlt'],
    }),
});

export const collections = { ratgeber };
